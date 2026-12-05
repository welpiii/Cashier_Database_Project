import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { ReceiptsService } from './receipts.service';
import { PrismaService } from '../prisma/prisma.service';

// Minimal in-memory stand-in for the parts of PrismaService the service uses.
function makePrismaMock(products: { productId: number; price: number }[]) {
  const created: { receipts: unknown[]; items: unknown[] } = {
    receipts: [],
    items: [],
  };
  return {
    created,
    product: {
      findMany: jest.fn(({ where }: { where: { productId: { in: number[] } } }) =>
        Promise.resolve(
          products.filter((p) => where.productId.in.includes(p.productId)),
        ),
      ),
    },
    receipt: {
      create: jest.fn((args: unknown) => {
        created.receipts.push(args);
        return args;
      }),
    },
    receiptItem: {
      createMany: jest.fn((args: unknown) => {
        created.items.push(args);
        return args;
      }),
    },
    // $transaction just runs the already-built operation array.
    $transaction: jest.fn((ops: unknown[]) => Promise.resolve(ops)),
  };
}

async function buildService(prismaMock: object) {
  const module: TestingModule = await Test.createTestingModule({
    providers: [
      ReceiptsService,
      { provide: PrismaService, useValue: prismaMock },
    ],
  }).compile();
  return module.get<ReceiptsService>(ReceiptsService);
}

describe('ReceiptsService.create', () => {
  it('computes 10% tax and total from DB prices, ignoring client amounts', async () => {
    const prisma = makePrismaMock([
      { productId: 4, price: 20000 },
      { productId: 93, price: 28000 },
    ]);
    const service = await buildService(prisma);

    const result = await service.create({
      outlet: 'WEB',
      paymentMethod: 'CASH',
      useLoyaltyCard: false,
      items: [
        { productId: 4, quantity: 2 },
        { productId: 93, quantity: 1 },
      ],
    });

    // 20000*2 = 40000 net, +4000 tax = 44000 ; 28000 net, +2800 = 30800
    expect(result.items).toEqual([
      { productId: 4, price: 20000, netSales: 40000, tax: 4000, totalAmount: 44000 },
      { productId: 93, price: 28000, netSales: 28000, tax: 2800, totalAmount: 30800 },
    ]);
    expect(result.total).toBe(74800);
    expect(result.receiptNumber).toMatch(/^R-\d{8}-\d{6}-\d{3}$/);
  });

  it('merges duplicate line items for the same product', async () => {
    const prisma = makePrismaMock([{ productId: 4, price: 20000 }]);
    const service = await buildService(prisma);

    const result = await service.create({
      outlet: 'WEB',
      paymentMethod: 'CASH',
      useLoyaltyCard: false,
      items: [
        { productId: 4, quantity: 1 },
        { productId: 4, quantity: 2 },
      ],
    });

    expect(result.items).toHaveLength(1);
    expect(result.items[0]).toEqual({
      productId: 4,
      price: 20000,
      netSales: 60000,
      tax: 6000,
      totalAmount: 66000,
    });
  });

  it('rejects unknown product ids', async () => {
    const prisma = makePrismaMock([{ productId: 4, price: 20000 }]);
    const service = await buildService(prisma);

    await expect(
      service.create({
        outlet: 'WEB',
        paymentMethod: 'CASH',
        useLoyaltyCard: false,
        items: [{ productId: 999, quantity: 1 }],
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});

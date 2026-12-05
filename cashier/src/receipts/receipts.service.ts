import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateReceiptInput } from './receipt.schema';

const TAX_RATE = 0.1; // 10%, matches the frontend

@Injectable()
export class ReceiptsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateReceiptInput) {
    // Collapse duplicate line items (ReceiptItems is keyed by product).
    const quantityByProduct = new Map<number, number>();
    for (const item of input.items) {
      quantityByProduct.set(
        item.productId,
        (quantityByProduct.get(item.productId) ?? 0) + item.quantity,
      );
    }
    const productIds = [...quantityByProduct.keys()];

    // Load prices server-side; never trust amounts from the client.
    const products = await this.prisma.product.findMany({
      where: { productId: { in: productIds } },
    });
    if (products.length !== productIds.length) {
      const found = new Set(products.map((p) => p.productId));
      const missing = productIds.filter((id) => !found.has(id));
      throw new BadRequestException(
        `Unknown product id(s): ${missing.join(', ')}`,
      );
    }

    const now = new Date();
    const receiptNumber = this.generateReceiptNumber(now);

    let grandTotal = new Prisma.Decimal(0);
    const receiptItems = products.map((product) => {
      const qty = quantityByProduct.get(product.productId)!;
      const price = new Prisma.Decimal(product.price);
      const netSales = price.mul(qty);
      const tax = netSales.mul(TAX_RATE).toDecimalPlaces(2);
      const totalAmount = netSales.add(tax);
      grandTotal = grandTotal.add(totalAmount);
      return {
        productId: product.productId,
        price,
        netSales,
        tax,
        totalAmount,
      };
    });

    // One transaction: the receipt and all its items succeed or fail together.
    await this.prisma.$transaction([
      this.prisma.receipt.create({
        data: {
          receiptNumber,
          outlet: input.outlet,
          transDate: now,
          transTime: now,
          paymentMethod: input.paymentMethod,
          useLoyaltyCard: input.useLoyaltyCard ? 1 : 0,
        },
      }),
      this.prisma.receiptItem.createMany({
        data: receiptItems.map((item) => ({ receiptNumber, ...item })),
      }),
    ]);

    return {
      receiptNumber,
      outlet: input.outlet,
      paymentMethod: input.paymentMethod,
      useLoyaltyCard: input.useLoyaltyCard,
      total: Number(grandTotal),
      items: receiptItems.map((item) => ({
        productId: item.productId,
        price: Number(item.price),
        netSales: Number(item.netSales),
        tax: Number(item.tax),
        totalAmount: Number(item.totalAmount),
      })),
    };
  }

  /** Lists receipts (newest first), with a line-item count and grand total. */
  async findAll() {
    const receipts = await this.prisma.receipt.findMany({
      include: { receiptItems: true },
      orderBy: [{ transDate: 'desc' }, { transTime: 'desc' }],
    });

    return receipts.map((r) => ({
      receiptNumber: r.receiptNumber,
      outlet: r.outlet,
      transDate: r.transDate,
      transTime: r.transTime,
      paymentMethod: r.paymentMethod,
      useLoyaltyCard: r.useLoyaltyCard === 1,
      itemCount: r.receiptItems.length,
      total: r.receiptItems.reduce(
        (sum, item) => sum + Number(item.totalAmount),
        0,
      ),
    }));
  }

  /** Returns one receipt with its items, or 404 if it does not exist. */
  async findOne(receiptNumber: string) {
    const receipt = await this.prisma.receipt.findUnique({
      where: { receiptNumber },
      include: {
        receiptItems: {
          include: {
            product: { include: { menuItem: true } },
          },
        },
      },
    });

    if (!receipt) {
      throw new NotFoundException(`Receipt ${receiptNumber} not found`);
    }

    return {
      receiptNumber: receipt.receiptNumber,
      outlet: receipt.outlet,
      transDate: receipt.transDate,
      transTime: receipt.transTime,
      paymentMethod: receipt.paymentMethod,
      useLoyaltyCard: receipt.useLoyaltyCard === 1,
      total: receipt.receiptItems.reduce(
        (sum, item) => sum + Number(item.totalAmount),
        0,
      ),
      items: receipt.receiptItems.map((item) => ({
        productId: item.productId,
        productName: item.product.menuItem.productName,
        variant: item.product.variant ?? '-',
        price: Number(item.price),
        netSales: Number(item.netSales),
        tax: Number(item.tax),
        totalAmount: Number(item.totalAmount),
      })),
    };
  }

  /** Builds a receipt number like R-20261204-143501-482. */
  private generateReceiptNumber(now: Date): string {
    const pad = (n: number, len = 2) => String(n).padStart(len, '0');
    const date =
      now.getFullYear().toString() +
      pad(now.getMonth() + 1) +
      pad(now.getDate());
    const time =
      pad(now.getHours()) + pad(now.getMinutes()) + pad(now.getSeconds());
    const rand = pad(Math.floor(Math.random() * 1000), 3);
    return `R-${date}-${time}-${rand}`;
  }
}

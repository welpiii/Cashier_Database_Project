import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from './prisma.service';

describe('PrismaService', () => {
  let service: PrismaService;
  const originalUrl = process.env.DATABASE_URL;

  beforeEach(async () => {
    // The adapter only parses this string at construction; it does not open a
    // connection until $connect() runs, so a dummy URL is enough for this test.
    process.env.DATABASE_URL =
      'mysql://user:password@localhost:3306/cashier_test';

    const module: TestingModule = await Test.createTestingModule({
      providers: [PrismaService],
    }).compile();

    service = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    process.env.DATABASE_URL = originalUrl;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

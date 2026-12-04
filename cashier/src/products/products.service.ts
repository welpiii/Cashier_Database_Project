import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Returns every product flattened into the shape the frontend expects:
   * id, name, variant, category, price (number), desc.
   */
  async findAll() {
    const products = await this.prisma.product.findMany({
      include: { menuItem: { include: { category: true } } },
      orderBy: { productId: 'asc' },
    });

    return products.map((p) => ({
      id: p.productId,
      name: p.menuItem.productName,
      variant: p.variant ?? '-',
      category: p.menuItem.category.categoryName,
      price: Number(p.price),
      desc: p.description ?? '',
    }));
  }
}

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const categories = await this.prisma.category.findMany({
      orderBy: { categoryName: 'asc' },
    });

    return categories.map((c) => ({
      id: c.categoryId,
      name: c.categoryName,
    }));
  }
}

import 'dotenv/config';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

type FrontendProduct = {
  id: number;
  name: string;
  variant: string;
  category: string;
  price: number;
  desc: string;
};

/**
 * Reads the PRODUCTS array straight out of the frontend source so the seed
 * stays in sync with a single source of truth (frontend/products.js).
 */
function loadFrontendProducts(): FrontendProduct[] {
  // Scripts are run from the `cashier/` directory (via npm/prisma scripts),
  // so resolve the frontend data relative to the current working directory.
  // Avoids import.meta, which breaks when the file is treated as CommonJS.
  const productsPath = resolve(process.cwd(), '../frontend/products.js');
  const src = readFileSync(productsPath, 'utf8');
  const match = src.match(/const PRODUCTS = (\[[\s\S]*?\]);/);
  if (!match) {
    throw new Error(`Could not find PRODUCTS array in ${productsPath}`);
  }
  // The matched text is a plain JS array literal of object literals.
  return JSON.parse(match[1]) as FrontendProduct[];
}

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });

  const products = loadFrontendProducts();

  // 1. Categories (unique by name) -> stable ids by first appearance.
  const categoryNames = [...new Set(products.map((p) => p.category))];
  const categoryId = new Map<string, number>();
  categoryNames.forEach((name, i) => categoryId.set(name, i + 1));

  // 2. Menu items (unique by product name).
  const menuNames = [...new Set(products.map((p) => p.name))];
  const menuId = new Map<string, number>();
  menuNames.forEach((name, i) => menuId.set(name, i + 1));
  // Category of a menu item is taken from its first product row.
  const menuCategory = new Map<string, string>();
  for (const p of products) {
    if (!menuCategory.has(p.name)) menuCategory.set(p.name, p.category);
  }

  await prisma.$transaction([
    prisma.category.createMany({
      data: categoryNames.map((name) => ({
        categoryId: categoryId.get(name)!,
        categoryName: name,
      })),
    }),
    prisma.menuItem.createMany({
      data: menuNames.map((name) => ({
        menuId: menuId.get(name)!,
        productName: name,
        categoryId: categoryId.get(menuCategory.get(name)!)!,
      })),
    }),
    prisma.product.createMany({
      data: products.map((p) => ({
        productId: p.id,
        menuId: menuId.get(p.name)!,
        variant: p.variant === '-' ? null : p.variant,
        description: p.desc,
        price: p.price,
      })),
    }),
  ]);

  console.log(
    `Seeded ${categoryNames.length} categories, ${menuNames.length} menu items, ${products.length} products.`,
  );

  await prisma.$disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

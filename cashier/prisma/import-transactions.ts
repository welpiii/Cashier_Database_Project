import 'dotenv/config';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import * as XLSX from 'xlsx';
import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

/**
 * Imports the unnormalized transaction sheet (Transaction-UNF.xlsx) into the
 * normalized tables: Categories, MenuItems, Products, Receipts, ReceiptItems.
 *
 * Each sheet row is ONE line item. Rows are grouped by ReceiptNumber into one
 * Receipt with many ReceiptItems. Monetary values (NetSales, Tax, TotalAmount)
 * are taken verbatim from the file because this is historical data that already
 * happened -- unlike POST /receipts, which recomputes them for new orders.
 *
 * Usage:
 *   node --experimental-strip-types prisma/import-transactions.ts [path-to-xlsx]
 * Default path: ../Transaction-UNF.xlsx (repo root, next to frontend/).
 */

// Columns as they appear in the sheet header (see screenshot).
type UnfRow = {
  ReceiptNumber: string | number;
  Outlet: string;
  Date: string | number;
  Time: string | number;
  NetSales: number | string;
  Tax: number | string;
  TotalAmount: number | string;
  PaymentMethod: string;
  UseLoyaltyCard: number | string;
  ProductId: number | string;
  ProductName: string;
  Variant: string;
  Category: string;
  Description: string;
};

const NULL_VARIANTS = new Set(['', '-', 'none']);

function cleanVariant(v: unknown): string | null {
  if (v === null || v === undefined) return null;
  const s = String(v).trim();
  return NULL_VARIANTS.has(s.toLowerCase()) ? null : s;
}

function toNumber(v: unknown): number {
  if (typeof v === 'number') return v;
  const s = String(v ?? '').replace(/[^0-9.-]/g, '');
  const n = Number(s);
  if (Number.isNaN(n)) throw new Error(`Not a number: ${JSON.stringify(v)}`);
  return n;
}

function toInt(v: unknown): number {
  return Math.trunc(toNumber(v));
}

/** Parses the Date column (Excel serial or "DD/MM/YYYY") to a JS Date. */
function parseDate(v: unknown): Date {
  if (typeof v === 'number') {
    const d = XLSX.SSF.parse_date_code(v);
    return new Date(Date.UTC(d.y, d.m - 1, d.d));
  }
  const s = String(v).trim();
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) {
    return new Date(Date.UTC(Number(m[3]), Number(m[2]) - 1, Number(m[1])));
  }
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) throw new Error(`Bad date: ${s}`);
  return d;
}

/** Parses the Time column (Excel fraction or "HH:MM:SS") to a Date on epoch. */
function parseTime(v: unknown): Date {
  if (typeof v === 'number') {
    const secs = Math.round(v * 24 * 60 * 60);
    return new Date(Date.UTC(1970, 0, 1, 0, 0, secs));
  }
  const s = String(v).trim();
  const m = s.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (m) {
    return new Date(
      Date.UTC(1970, 0, 1, Number(m[1]), Number(m[2]), Number(m[3] ?? 0)),
    );
  }
  throw new Error(`Bad time: ${s}`);
}

function truthyLoyalty(v: unknown): number {
  const s = String(v ?? '').trim().toLowerCase();
  return s === '1' || s === 'true' || s === 'yes' || s === 'y' ? 1 : 0;
}

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');

  // Scripts run from the `cashier/` directory, so the repo root is one level up.
  // Avoids import.meta, which breaks when the file is treated as CommonJS.
  const filePath = resolve(
    process.argv[2] ?? resolve(process.cwd(), '../Transaction-UNF.xlsx'),
  );
  if (!existsSync(filePath)) {
    throw new Error(
      `Excel file not found: ${filePath}\n` +
        `Pass the path as an argument, e.g.\n` +
        `  node --experimental-strip-types prisma/import-transactions.ts /path/to/Transaction-UNF.xlsx`,
    );
  }

  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<UnfRow>(sheet, { defval: '' });
  if (rows.length === 0) throw new Error('Sheet has no data rows');

  const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });

  // --- 1. Upsert reference data (categories, menu items, products) ---
  const categoryId = new Map<string, number>();
  const menuId = new Map<string, number>();

  for (const row of rows) {
    const category = String(row.Category).trim();
    const productName = String(row.ProductName).trim();
    if (!categoryId.has(category)) {
      categoryId.set(category, categoryId.size + 1);
    }
    if (!menuId.has(productName)) {
      menuId.set(productName, menuId.size + 1);
    }
  }

  for (const [name, id] of categoryId) {
    await prisma.category.upsert({
      where: { categoryName: name },
      update: {},
      create: { categoryId: id, categoryName: name },
    });
  }

  // Resolve real category ids (in case rows reused existing categories).
  const dbCategories = await prisma.category.findMany();
  const catIdByName = new Map(
    dbCategories.map((c) => [c.categoryName, c.categoryId]),
  );

  const menuCategory = new Map<string, string>();
  for (const row of rows) {
    const productName = String(row.ProductName).trim();
    if (!menuCategory.has(productName)) {
      menuCategory.set(productName, String(row.Category).trim());
    }
  }
  for (const [name, id] of menuId) {
    await prisma.menuItem.upsert({
      where: { productName: name },
      update: {},
      create: {
        menuId: id,
        productName: name,
        categoryId: catIdByName.get(menuCategory.get(name)!)!,
      },
    });
  }

  const dbMenus = await prisma.menuItem.findMany();
  const menuIdByName = new Map(dbMenus.map((m) => [m.productName, m.menuId]));

  // Products keyed by their explicit ProductId from the file.
  const seenProduct = new Set<number>();
  for (const row of rows) {
    const productId = toInt(row.ProductId);
    if (seenProduct.has(productId)) continue;
    seenProduct.add(productId);
    const productName = String(row.ProductName).trim();
    await prisma.product.upsert({
      where: { productId },
      update: {},
      create: {
        productId,
        menuId: menuIdByName.get(productName)!,
        variant: cleanVariant(row.Variant),
        description: String(row.Description ?? '').trim() || null,
        // NetSales is per-line; without quantity we can't derive unit price
        // reliably, so leave the catalog price at its default/seeded value.
        price: 0,
      },
    });
  }

  // --- 2. Group rows by receipt and insert receipts + items ---
  type Group = { header: UnfRow; items: UnfRow[] };
  const groups = new Map<string, Group>();
  for (const row of rows) {
    const key = String(row.ReceiptNumber).trim();
    if (!groups.has(key)) groups.set(key, { header: row, items: [] });
    groups.get(key)!.items.push(row);
  }

  let receiptsCreated = 0;
  let itemsCreated = 0;
  let receiptsSkipped = 0;

  for (const [receiptNumber, group] of groups) {
    const existing = await prisma.receipt.findUnique({
      where: { receiptNumber },
    });
    if (existing) {
      receiptsSkipped++;
      continue;
    }

    const h = group.header;
    // Collapse duplicate products within one receipt (composite PK constraint).
    const byProduct = new Map<
      number,
      { price: number; netSales: number; tax: number; totalAmount: number }
    >();
    for (const item of group.items) {
      const pid = toInt(item.ProductId);
      const prev =
        byProduct.get(pid) ?? { price: 0, netSales: 0, tax: 0, totalAmount: 0 };
      byProduct.set(pid, {
        // Unit price = per-line TotalAmount (quantity is 1 per source row).
        // Using the last non-zero value keeps the real price even on
        // loyalty rows where NetSales/Tax/TotalAmount are 0.
        price: toNumber(item.TotalAmount) || prev.price,
        netSales: prev.netSales + toNumber(item.NetSales),
        tax: prev.tax + toNumber(item.Tax),
        totalAmount: prev.totalAmount + toNumber(item.TotalAmount),
      });
    }

    await prisma.$transaction([
      prisma.receipt.create({
        data: {
          receiptNumber,
          outlet: String(h.Outlet).trim().slice(0, 10),
          transDate: parseDate(h.Date),
          transTime: parseTime(h.Time),
          paymentMethod: String(h.PaymentMethod).trim().slice(0, 20),
          useLoyaltyCard: truthyLoyalty(h.UseLoyaltyCard),
        },
      }),
      prisma.receiptItem.createMany({
        data: [...byProduct.entries()].map(([productId, v]) => ({
          receiptNumber,
          productId,
          price: v.price,
          netSales: v.netSales,
          tax: v.tax,
          totalAmount: v.totalAmount,
        })),
      }),
    ]);

    receiptsCreated++;
    itemsCreated += byProduct.size;
  }

  console.log(
    `Imported from ${filePath}\n` +
      `  rows read:          ${rows.length}\n` +
      `  categories:         ${categoryId.size}\n` +
      `  menu items:         ${menuId.size}\n` +
      `  products:           ${seenProduct.size}\n` +
      `  receipts created:   ${receiptsCreated}\n` +
      `  receipts skipped:   ${receiptsSkipped} (already present)\n` +
      `  receipt items:      ${itemsCreated}`,
  );

  await prisma.$disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

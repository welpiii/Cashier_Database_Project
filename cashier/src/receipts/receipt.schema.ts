import { z } from 'zod';

/**
 * Payload the frontend sends when the cashier confirms an order.
 * Monetary amounts (tax, totals) are intentionally NOT accepted from the
 * client; the server recomputes them from product prices.
 */
export const createReceiptSchema = z.object({
  outlet: z.string().trim().min(1).max(10),
  paymentMethod: z.string().trim().min(1).max(20),
  useLoyaltyCard: z.boolean().default(false),
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        quantity: z.number().int().positive(),
      }),
    )
    .min(1),
});

export type CreateReceiptInput = z.infer<typeof createReceiptSchema>;

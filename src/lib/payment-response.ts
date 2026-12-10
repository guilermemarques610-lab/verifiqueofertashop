import { z } from 'zod';
const value = z.union([z.string(), z.number()]).nullish().catch(undefined);
// Providers sometimes send numbers or nested values where text is documented; never reject the whole response for that.
const text = z.union([z.string(), z.number().transform(String), z.boolean().transform(String)]).nullish().catch(undefined);
const pix = z.looseObject({ code: text, qrcode: text, qr_code: text, qrCode: text, copy_paste: text, copyPaste: text, emv: text, brcode: text, payload: text, qr_code_text: text, expiresAt: text, expires_at: text, expiration_date: text, expirationDate: text, pix_qr_code: text });
export const paymentTransactionSchema = z.looseObject({ id: value, hash: text, transactionId: text, transaction_id: value, status: text, amount: value, amount_cents: value, value, total: value, currency: text, pix: pix.nullish().catch(undefined), pix_code: text, pix_qr_code: text, expires_at: text, expiresAt: text, expiration_date: text, webhookToken: text, paid_at: text, payment_method: text, qr_code: text, qrcode: text, code: text, success: z.boolean().nullish().catch(undefined), payment_status: text });
const responseSchema = paymentTransactionSchema.extend({ data: paymentTransactionSchema.nullish().catch(undefined) });
export function readPaymentResponse(value: unknown) { return responseSchema.parse(value); }
export function readRecord(value: unknown): Record<string, unknown> { return value !== null && typeof value === 'object' && !Array.isArray(value) ? z.record(z.string(), z.unknown()).parse(value) : {}; }
export function readText(value: unknown): string { if (value instanceof URL) return value.href; if (typeof Request !== 'undefined' && value instanceof Request) return value.url; return typeof value === 'string' ? value : typeof value === 'number' || typeof value === 'boolean' ? String(value) : ''; }

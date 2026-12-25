// src/kit/sumsWords.ts
// The words under a cart, a booking and an order.
export type SumsWords = { subtotal: string; discount: string; shipping: string; tax: string; total: string };

export const SUMS_WORDS: { en: SumsWords; he: SumsWords; es: SumsWords } = {
  en: { subtotal: "Subtotal", discount: "Discount", shipping: "Shipping", tax: "Tax", total: "Total" },
  he: { subtotal: "סכום ביניים", discount: "הנחה", shipping: "משלוח", tax: "מס", total: "סך הכול" },
  es: { subtotal: "Subtotal", discount: "Descuento", shipping: "Envío", tax: "Impuestos", total: "Total" },
};

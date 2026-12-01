/**
 * AC Shop of Flowers linked steps (case study). Each step restates src/data/cases.ts; the chat is SAMPLE DATA
 * for an illustration, labelled on the page. `plain` is for a shop owner, `tech` for an engineer.
 */
export interface Step { title: string; plain: string; tech: string }
export interface ChatMoment { s: number; from: 'c' | 's' | 'sys'; t: string; qr?: boolean; rc?: boolean }

export const steps: Step[] = [
  { title: 'A customer messages the shop', plain: "A question arrives on the shop's Facebook page.", tech: "Messenger webhook into a Supabase Edge Function. Meta's HMAC signature is checked; unsigned requests are rejected." },
  { title: 'The agent checks what the shop has', plain: "The assistant searches the shop's own bouquet catalog before it answers.", tech: 'Claude agent (Anthropic API) with a catalog search tool.' },
  { title: 'The order is drafted in the chat', plain: 'Pickup or delivery, the date and the card message are collected while the customer talks.', tech: 'Order draft with fulfilment type, date, location and card message.' },
  { title: 'The right payment QR goes out', plain: "The customer gets the shop's payment QR for this order.", tech: 'Payment-QR routing from the shop accounts managed in the desk.' },
  { title: 'Staff approve the payment', plain: 'On the desk, staff check the proof and approve or reject it.', tech: 'Staff point-of-sale desk; owner and staff roles in Supabase Auth metadata.' },
  { title: 'The customer gets a receipt', plain: 'A receipt image, with the card message on it, arrives in Messenger.', tech: 'Receipt rendered as an image and sent through Messenger.' }
];

export const chat: ChatMoment[] = [
  { s: 1, from: 'c', t: 'Roses for Saturday pickup?' },
  { s: 2, from: 'sys', t: 'checking the catalog' },
  { s: 2, from: 's', t: 'Yes. These two are available for Saturday.' },
  { s: 3, from: 'c', t: 'The red one, please. Pickup Saturday, card says “Happy birthday, Ma”.' },
  { s: 4, from: 's', t: 'Here is the payment QR for your order.', qr: true },
  { s: 5, from: 'c', t: 'Paid. Sending the proof now.' },
  { s: 5, from: 'sys', t: 'staff reviewing payment' },
  { s: 6, from: 's', t: 'Payment confirmed. Here is your receipt.', rc: true }
];

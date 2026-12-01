/**
 * Receipt scripts for the home hero. Each line is a real step of the live AC Shop of Flowers
 * system as described in src/data/cases.ts (Messenger webhook that checks Meta's HMAC signature,
 * Claude agent catalog search, payment QR, payment-proof review, receipts in Messenger).
 * Messages are samples written for the illustration, not customer data.
 */
export interface Receipt { key: string; message: string; lines: [string, string][] }

export const receipts: Receipt[] = [
  {
    key: 'roses',
    message: 'Roses for Saturday pickup?',
    lines: [
      ['Message received', 'Messenger'],
      ['Signature checked', 'verified'],
      ['Catalog searched', 'roses'],
      ['Agent replied', 'Claude'],
      ['Order drafted', 'Saturday pickup'],
      ['Payment QR sent', 'shop account'],
      ['Staff review', 'on the desk']
    ]
  },
  {
    key: 'pay',
    message: 'How do I pay?',
    lines: [
      ['Message received', 'Messenger'],
      ['Signature checked', 'verified'],
      ['Agent replied', 'Claude'],
      ['Payment QR sent', 'shop account'],
      ['Payment proof in', 'from customer'],
      ['Staff review', 'approve or reject'],
      ['Receipt sent', 'Messenger']
    ]
  },
  {
    key: 'card',
    message: 'Can I add a card message?',
    lines: [
      ['Message received', 'Messenger'],
      ['Signature checked', 'verified'],
      ['Agent replied', 'Claude'],
      ['Card message saved', 'on the order'],
      ['Order drafted', 'pickup or delivery'],
      ['Staff review', 'on the desk'],
      ['Receipt sent', 'Messenger']
    ]
  }
];

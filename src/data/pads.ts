/**
 * Carbon Copy pads for the homepage. Every system line ("carbon") restates src/data/cases.ts
 * (AC Shop of Flowers, Machica Firm) or the DeskFlow build facts in cases.ts.
 * The top sheet is SAMPLE DATA for an illustration, labelled as such on the page; it is not a screenshot.
 */
export interface ChatLine { from: 'c' | 's'; t: string; chips?: string[]; qr?: boolean }
export interface Pad {
  key: string;
  tab: string;
  blurb: string;
  topLabel: string;
  chat?: ChatLine[];
  form?: [string, string][];
  save?: string;
  saved?: string;
  carbon: [string, string][];
  proof: string;
  link: [string, string];
  stamp?: string;
}

export const pads: Pad[] = [
  {
    key: 'agent',
    tab: 'Messenger agent',
    blurb: "Customers order in a chat; the shop's desk gets the order.",
    topLabel: 'What the customer sees',
    chat: [
      { from: 'c', t: 'Roses for Saturday pickup?' },
      { from: 's', t: 'Yes. These two are available for Saturday.', chips: ['Red roses', 'Mixed roses'] },
      { from: 'c', t: 'The red one, please. How do I pay?' },
      { from: 's', t: 'Here is the payment QR for your order.', qr: true }
    ],
    carbon: [
      ['Webhook', 'signature checked'],
      ['Claude agent', 'searched the catalog: roses'],
      ['Order', 'drafted, Saturday pickup'],
      ['Payment QR', 'shop account, sent'],
      ['Staff desk', 'payment proof approved'],
      ['Receipt', 'image sent in Messenger']
    ],
    proof: 'The same order as the receipt above, in the live system I built for AC Shop of Flowers.',
    link: ['Follow it step by step', '/work/ac-shop/#steps'],
    stamp: 'Live'
  },
  {
    key: 'follow',
    tab: 'Follow-ups',
    blurb: 'A record changes; the email, SMS and report go out on their own.',
    topLabel: 'What staff see',
    form: [['Record', 'Sample policy record'], ['Client', 'Sample client'], ['Status', 'Updated']],
    save: 'Save record',
    saved: 'Saved. Email and SMS sent.',
    carbon: [
      ['Record', 'saved in Supabase'],
      ['Edge Function', 'ran on the change'],
      ['Email', 'sent through Gmail SMTP'],
      ['SMS', 'sent through Semaphore'],
      ['Report', 'Excel report updated']
    ],
    proof: 'Built at Machica Firm during my 2026 internship.',
    link: ['Read the case', '/work/machica/'],
    stamp: 'Used by staff'
  },
  {
    key: 'desk',
    tab: 'Request desk',
    blurb: 'Clients see their own requests; staff see the whole queue.',
    topLabel: 'What the client sees',
    form: [['Subject', 'Printer on 2F is offline'], ['Details', 'Sample request text'], ['My requests', '1 open, status New']],
    save: 'Send request',
    saved: 'Sent. Status: New.',
    carbon: [
      ['Request', 'saved in SQLite'],
      ['Visibility', 'client sees only their own'],
      ['Staff queue', 'every request, every client'],
      ['Status', 'New, In progress, Done'],
      ['Export', 'staff download CSV']
    ],
    proof: 'DeskFlow, a public build with a live demo and source on GitHub.',
    link: ['See the build', '/work/public-builds/']
  }
];

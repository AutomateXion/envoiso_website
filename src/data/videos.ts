/* XionERP YouTube channel (@XionERP). Titles match the live channel.
   Add a video here and it appears in the home page gallery; add its id to
   a rule below to show it on matching solution pages. */
export type Video = { id: string; title: string; blurb: string; uploaded: string; group: 'start' | 'trading' | 'manufacturing' };

export const CHANNEL_URL = 'https://www.youtube.com/@XionERP';

export const VIDEOS: Video[] = [
  { id: 'VhifVEo7804', title: 'AutomateXion & XionERP | Cloud ERP for Qatar, UAE, Oman, Sri Lanka', blurb: 'Who we are and what XionERP does.', uploaded: '2026-11-20', group: 'start' },
  { id: 'bSnSdI67i4g', title: 'CEO Dashboard on Mobile | Live Business Numbers Anywhere', blurb: 'Live business numbers on your phone.', uploaded: '2026-12-13', group: 'start' },
  { id: 'DZDtFqTpas4', title: 'WhatsApp Order to Invoice: Sales Order Journey in Cloud ERP', blurb: 'From a WhatsApp message to a posted invoice.', uploaded: '2026-11-28', group: 'start' },
  { id: 'xSrpj3wqrmI', title: 'ERP Software for Trading & Distribution Companies', blurb: 'Imports, warehouse, vans and distributors in one system.', uploaded: '2026-12-01', group: 'trading' },
  { id: '2HSc_4S1cWs', title: 'ERP for Hardware & Building Material Shops | WhatsApp Bill to Delivery Note', blurb: 'Photograph a bill and the delivery note is made for you.', uploaded: '2026-12-03', group: 'trading' },
  { id: 'nj4KQvsGuzU', title: 'POS Software with Multi-Branch Stock & Accounting', blurb: 'Counter checkout, live stock and accounts together.', uploaded: '2026-11-20', group: 'trading' },
  { id: 'JfGAM6YWpac', title: 'Petty Cash Software with AI Receipt Scanning', blurb: 'Snap the receipt and AI fills in the bill.', uploaded: '2026-12-08', group: 'trading' },
  { id: 'hPXlFCPZWnw', title: 'Garment Manufacturing ERP: Planning, Cutting, Sewing Floor, DHU', blurb: 'The whole factory, from first sketch to final carton.', uploaded: '2026-11-30', group: 'manufacturing' },
  { id: 'qI1ZgyJW_l4', title: 'Manufacturing ERP Module: Production Planning & Workflows', blurb: 'Production planning and workflows at a glance.', uploaded: '2026-10-10', group: 'manufacturing' },
];

/* Which videos to show on which solution pages (first match wins). */
const RULES: { test: (slug: string) => boolean; ids: string[] }[] = [
  { test: (s) => s.startsWith('pos-'), ids: ['nj4KQvsGuzU', 'JfGAM6YWpac'] },
  { test: (s) => s.startsWith('manufacturing-') || s === 'erp-for-fmcg-manufacturing', ids: ['hPXlFCPZWnw', 'qI1ZgyJW_l4'] },
  { test: (s) => s.startsWith('inventory-'), ids: ['2HSc_4S1cWs', 'xSrpj3wqrmI'] },
  { test: (s) => s.startsWith('distribution-') || s === 'erp-for-trading-and-distribution' || s === 'van-sales-software', ids: ['xSrpj3wqrmI', 'DZDtFqTpas4'] },
  { test: (s) => s.startsWith('accounting-'), ids: ['JfGAM6YWpac', 'DZDtFqTpas4'] },
  { test: (s) => s.startsWith('cloud-erp') || s.startsWith('erp-software') || s.startsWith('best-erp'), ids: ['VhifVEo7804', 'DZDtFqTpas4'] },
];

export function videosForSlug(slug: string): Video[] {
  const rule = RULES.find((r) => r.test(slug));
  return rule ? rule.ids.map((id) => VIDEOS.find((v) => v.id === id)!).filter(Boolean) : [];
}

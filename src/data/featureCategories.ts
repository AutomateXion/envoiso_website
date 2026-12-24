import { MODULE_ICONS } from './moduleIcons';

export interface FeatureCategory {
  title: string;
  icon: string;
  blurb: string;
  features: string[];
  href?: string;
  hrefLabel?: string;
  highlight?: boolean;
  highlightNote?: string;
}

export const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    title: 'Dashboard',
    icon: MODULE_ICONS['Dashboard'],
    blurb: 'One command centre for the whole business, with the owner\u2019s view first.',
    features: ['CEO Dashboard for each entity \u2014 cash, profit, receivables and aging', 'CEO Dashboard tabs for Field Sales, Manufacturing, Fashion and Maintenance', 'Command Deck home screen for each entity \u2014 Sales, Purchase, Finance, Profitability and Inventory tabs', 'Live KPIs at a glance', 'Role-based landing view'],
  },
  {
    title: 'Accounting & Finance',
    icon: MODULE_ICONS['Accounting'],
    blurb: 'The financial core every other module posts back to.',
    features: ['Chart of Accounts', 'General Ledger', 'Journal Vouchers', 'Trial Balance', 'Multi-currency & exchange rates', 'Bank & cash accounts', 'Received cheques (PDC tracking)'],
  },
  {
    title: 'Invoicing & Billing',
    icon: MODULE_ICONS['Invoicing'],
    blurb: 'From quote to cash, fully connected to the ledger.',
    features: ['Quotations', 'Sales invoices', 'Receipts', 'Sales returns', 'GCC e-invoicing (UBL 2.1)'],
  },
  {
    title: 'Financial Reporting',
    icon: MODULE_ICONS['Reports'],
    blurb: 'Board-ready reports, generated live — not exported and patched up.',
    features: ['Profit & Loss', 'Balance Sheet', 'Cash Flow', 'VAT Return', 'AR / AP Aging', 'Bank Reconciliation', 'Budget vs. Actual', 'Credit Risk', 'Day Book', 'Daily Closing & Daily Sales Reports', 'Liquidation Projection'],
  },
  {
    title: 'Sales & CRM',
    icon: MODULE_ICONS['Sales'],
    blurb: 'Pipeline, contacts and activity in one thread.',
    features: ['CRM dashboard', 'Leads', 'Contacts', 'Activities & tasks', 'Sales pipeline'],
  },
  {
    title: 'Field Sales',
    icon: MODULE_ICONS['Field Sales'],
    blurb: 'A mobile-first toolkit for reps working outside the office.',
    features: ['Rep dashboard', 'Quick order entry', 'My orders', 'Collections & collection vouchers', 'Customer snapshot', 'Live product availability', 'Van sales \u2014 load the van, bill the shop on the spot, settle at day end', 'Distributor Network \u2014 each distributor\u2019s stock and sales of your items', 'Distributor price claims worked out and paid'],
    highlight: true,
    highlightNote: 'A dedicated rep-in-the-field app — usually a separate mobile SKU elsewhere.',
  },
  {
    title: 'Purchase & Procurement',
    icon: MODULE_ICONS['Purchase'],
    blurb: 'RFQ through to supplier payment, matched at every step.',
    features: ['RFQs', 'Vendor quotes', 'Purchase orders', 'Goods receipt (GRN)', 'Purchase invoices & returns', 'Payment vouchers', 'Supplier management'],
  },
  {
    title: 'Inventory & Warehouse',
    icon: MODULE_ICONS['Inventory'],
    blurb: 'Multi-location stock that stays accurate without a recount.',
    features: ['Products', 'Delivery notes', 'Multiple warehouses & locations', 'Stock transfers', 'Stock adjustments', 'Reorder management'],
  },
  {
    title: 'Stock & Sales Analytics',
    icon: MODULE_ICONS['Analytics Center'],
    blurb: 'See what\u2019s moving, what isn\u2019t, and who sold it.',
    features: ['Stock valuation', 'Stock movement & summary', 'Stock by location', 'Sales report', 'Sales vs. target', 'Salesman performance', 'Item profile report'],
  },
  {
    title: 'Analytics Center',
    icon: MODULE_ICONS['Analytics Center'],
    blurb: 'Cross-department BI — trends, funnels and risk, not just static reports.',
    features: ['KPI dashboards across finance, sales, inventory & HR', 'Risk scoring (low / medium / high)', 'Funnel & trend analysis', 'Department-level drill-down'],
  },
  {
    title: 'Fixed Assets',
    icon: MODULE_ICONS['Assets'],
    blurb: 'Assets tracked from purchase to depreciation to disposal.',
    features: ['Fixed asset register with GPS tracking', 'Automated depreciation journals', 'Maintenance scheduling', 'Consumables tracking'],
    highlight: true,
    highlightNote: 'GPS-tracked assets with auto-depreciation journals — most ERPs stop at a static asset list.',
  },
  {
    title: 'Maintenance',
    icon: MODULE_ICONS['Maintenance'],
    blurb: 'Service calls, contracts and technicians — run like a field-service business, not bolted onto inventory.',
    features: ['Service calls & service board', 'Machine registry', 'Preventive maintenance (PM) visits', 'AMC contracts with billing & packages', 'Rental tracking', 'Technician productivity & job assignment', 'Spare parts'],
    highlight: true,
    highlightNote: 'A full maintenance / field-service management system — most ERPs don\u2019t offer this at all, let alone bundle it in.',
  },
  {
    title: 'Manufacturing',
    icon: MODULE_ICONS['Manufacturing'],
    blurb: 'From fabric and raw material to finished goods \u2014 recipes, cutting, production and costing on the same stock and ledger.',
    features: ['Multi-level bill of materials (BOM)', 'Work / production orders', 'Production planning & scheduling', 'Work centres, routing & operations', 'WIP tracking', 'Production costing — material, labour & overhead', 'Quality control inspections', 'Shop-floor job tracking, scrap & rework', 'Style recipes by size and colour, with a measurement chart', 'Operation bulletin \u2014 SMV, machine, piece rate and line planning', 'Fabric rolls with 4-point inspection and a Fabrics photo wall', 'Plan garments from a fabric', 'Cutting room on every cut order \u2014 lays, rolls per lay and re-cuts', 'Production orders made from a customer\u2019s sales order'],
    highlight: true,
    href: '/manufacturing/',
    hrefLabel: 'See the manufacturing page',
    highlightNote: 'A real manufacturing module — BOM to finished goods with WIP costing — included in every plan, not sold as an add-on.',
  },
  {
    title: 'Project Management',
    icon: MODULE_ICONS['Project Management'],
    blurb: 'Tasks, milestones and costing tied back to the job.',
    features: ['Project detail & milestones', 'Feasibility analysis', 'Project costing', 'PM dashboard'],
  },
  {
    title: 'HR & Payroll',
    icon: MODULE_ICONS['Human Resources'],
    blurb: 'A full HR system, not a bolt-on employee list.',
    features: ['Employee records', 'Attendance & shifts', 'Leave types, requests & approvals', 'Payroll & payroll components', 'Organization structure', 'Performance goals, cycles & reviews'],
    highlight: true,
    highlightNote: 'A complete HRMS included standard — competitors typically charge for this as a separate product.',
  },
  {
    title: 'Recruitment',
    icon: MODULE_ICONS['Recruitment'],
    blurb: 'From job description to signed offer, tracked end to end.',
    features: ['Candidate pipeline', 'Interview scheduling', 'Job descriptions & JD library', 'Offer management', 'Onboarding', 'Public careers / apply page', 'Manpower requisitions'],
    highlight: true,
    highlightNote: 'A full applicant-tracking system, not just an HR module — rarely bundled with an ERP at this price.',
  },
  {
    title: 'Approvals & Governance',
    icon: MODULE_ICONS['Governance'],
    blurb: 'Control who can do what, and see who did what.',
    features: ['Configurable approval workflows', 'Approval inbox', 'Full audit trail', 'Granular permission matrix', 'User groups & roles'],
    highlight: true,
    highlightNote: 'Enterprise-grade access control and audit history, standard on every plan.',
  },
  {
    title: 'Compliance & E-Invoicing',
    icon: MODULE_ICONS['Compliance'],
    blurb: 'Built for Oman\u2019s e-invoicing mandate, not retrofitted.',
    features: ['UBL 2.1 / PINT-OM structured invoices', 'Peppol-ready architecture', 'VAT reporting'],
  },
  {
    title: 'Social Media',
    icon: MODULE_ICONS['WhatsApp'],
    blurb: 'WhatsApp, Facebook, Instagram, ads and SEO in one module \u2014 customer chats answered, promotions run and results tracked inside XionERP.',
    features: ['Send invoices, quotations & statements on WhatsApp', 'Payment reminders & account statements', 'E-signature & approval links delivered on WhatsApp', 'WhatsApp inbox — every chat, answered from XionERP', 'Photos, voice notes & documents in chat', 'Meta-approved message templates', 'Keep your WhatsApp Business app working on the same number', 'A number per salesman, with a shared company number', 'Campaigns, flows and templates, with reports', 'Facebook and Instagram messages and post comments in the same inbox', 'A chat box for your own website, answered from the same inbox', 'AI assistant answers chats and comments under your posts', 'Facebook, Instagram, Google search and YouTube ads, started from XionERP', 'Promotion results: what each ad cost and what it brought', 'SEO tools \u2014 website check, Google Search Console, keywords, weekly positions and a monthly report', 'Web presence check: your website, Facebook, Instagram and WhatsApp against your company details', 'Google review requests on WhatsApp after a paid invoice', 'Automatic WhatsApp messages carry the PDF'],
    highlight: true,
    highlightNote: 'Built on the official WhatsApp Business Platform (Meta Cloud API) — not a wa.me shortcut. Your number, your templates, your inbox.',
  },
  {
    title: 'Claude AI Connector',
    icon: MODULE_ICONS['Claude'],
    blurb: 'Add XionERP to your own Claude as a connector and talk to your business data in plain language.',
    features: ['Ask Claude: overdue receivables, sales summary, stock on hand', 'Customer statements, open invoices & recent receipts', 'Find customers & products by asking', 'Draft quotations, invoices, delivery notes & receipts', 'Every write is previewed, then confirmed — nothing posts by accident', 'Your own permissions apply, exactly as on screen', 'Uses your own Claude subscription — no extra AI fee', 'Writing is a per-company switch, off by default'],
    highlight: true,
    highlightNote: 'Your ERP as a Claude connector: sign in once, then ask questions or draft documents in chat. Reads are instant; writes need your confirmation.',
  },
  {
    title: 'Admin & Configuration',
    icon: MODULE_ICONS['Admin'],
    blurb: 'The settings that let you run this your way.',
    features: ['Company, accounting, document & email configuration', 'Feature flags', 'Import / export tools', 'Recurring expenses automation', 'Multi-tenant Super Admin portal'],
  },
  {
    title: 'Documents & Support',
    icon: MODULE_ICONS['Documents'],
    blurb: 'Everything filed and everyone helped, in-platform.',
    features: ['Central document storage across every module', 'Built-in support / ticketing'],
  },
];

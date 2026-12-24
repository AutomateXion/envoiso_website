export type Group = { id: string; title: string; blurb: string; items: string[]; image?: { src: string; alt: string } };

export const PRODUCTION_TYPES: [string, string][] = [
  ['Make to stock', 'Set a minimum, days of sales, or min and max for each product. The production plan suggests what to make and what to buy.'],
  ['Make to order', 'Customer orders and quotations feed the plan, and a production order is raised against what customers are waiting for.'],
  ['Recipe and batch production', 'Bills of materials with wastage allowances, batch sizes, and batch and expiry on the stock that comes out.'],
  ['Cut, sew and finish', 'Cut orders, fabric rolls, bundles, sewing lines, hourly output and finished-goods delivery for apparel and similar products.'],
  ['Subcontract and job work', 'Send material to an outside firm, receive the goods back, and bill and account for the work.'],
  ['Piece-rate and home work', 'Issue work to outside workers, check what comes back and pay by the piece, with a statement for each worker.'],
];

export const GROUPS: Group[] = [
  { id: 'engineer', title: 'Engineer', blurb: 'Define how each product is made.',
    items: ['Bill of materials templates', 'Recipe versions', 'Size and colour recipes from one style', 'Style bill of materials and style board', 'Measurements by style', 'Wastage allowance for each material', 'Where-used and recipe cost'] },
  { id: 'plan', title: 'Plan', blurb: 'Know what to make next and what to buy.',
    items: ['Production plan from customer orders, stock and what is already being made', 'Planned demand by week or month, with season change', 'Minimum stock, days of sales, min and max, or orders only', 'Material needs and shortages', 'Draft production orders raised in one click', 'Draft purchase order for the materials you are short of', 'Made-to-order, in-between orders, stock requests and request-to-purchase'],
    image: { src: '/manufacturing/plan.jpg', alt: 'XionERP Production Plan showing products to make, orders waiting, orders being made and materials needed' } },
  { id: 'make', title: 'Make', blurb: 'Run production on the floor.',
    items: ['Production orders: release, issue materials, return, receive', 'Production stages and work centres', 'Operations and stage-by-stage progress from a phone', 'Cutting room, cut orders, fabric rolls, bundles and packs', 'Sewing floor, hourly output and work hours', 'Finished-goods delivery and shipments', 'Subcontract orders, receipts and bills; send-outs; outside firms and workers'],
    image: { src: '/manufacturing/orders.jpg', alt: 'XionERP Production Orders list' } },
  { id: 'control', title: 'Control quality and traceability', blurb: 'Catch problems early and trace what went where.',
    items: ['Quality checks, line quality and final quality check', 'Quality inspections and a daily quality sheet', 'Reject reasons, scrap and rework', 'Goods held on Quality Check until they pass', 'Batch numbers and expiry on stock, supplier batch on goods received', 'Batch tracing in manufacturing reports', 'Stock holds and serial-numbered items'],
    image: { src: '/manufacturing/wastage.jpg', alt: 'XionERP manufacturing wastage report' } },
  { id: 'cost', title: 'Cost and account', blurb: 'See what each unit really cost.',
    items: ['Cost types for material, labour and overhead', 'Finished goods enter stock at their real cost', 'Cost per unit and cost bridge from recipe to actual', 'Material consumption against the recipe', 'Yield and wastage by reason, material, product, work centre and operator', 'Work in progress on the same ledger', 'On-time and first-pass rates, bottlenecks and reject rates'],
    image: { src: '/manufacturing/analysis.jpg', alt: 'XionERP Manufacturing Analysis cockpit with value made, yield, material efficiency and first-pass quality' } },
];

export const INDUSTRIES: [string, string][] = [
  ['Garments and apparel', '/solutions/garment-manufacturing-erp-sri-lanka/'],
  ['Fashion', '/solutions/fashion-erp-software/'],
  ['Food, FMCG and consumer goods', '/solutions/erp-for-fmcg-manufacturing/'],
  ['Furniture and woodwork', ''],
  ['Printing and packaging', ''],
  ['Plastics and moulding', ''],
  ['Metal fabrication and workshops', ''],
  ['Building and construction materials', ''],
  ['Paints, chemicals and cosmetics', ''],
  ['Incense, crafts and handmade goods', ''],
];

export const CONNECTED = [
  'Raw materials bought with landed cost: freight, duty and clearing',
  'Finished goods in the same stock as sales, with the same warehouses',
  'Accounts, invoices and e-invoicing on the same ledger',
  'Payroll and attendance for factory staff and piece-rate pay',
  'Fixed assets with depreciation, and maintenance scheduling',
  'Customer orders and quotations that feed the production plan',
  'Per-entity reporting where a company keeps separate books',
  'Roles and permissions, approvals and an audit trail',
];

export const ROADMAP: [string, string][] = [
  ['Finite-capacity scheduling', 'A schedule board that shows each work centre\u2019s capacity and lets planners drag orders to reschedule.'],
  ['Engineering change control', 'Change requests with approval for a bill of materials, effective dates, and the open orders a change affects.'],
  ['Multi-level bill of materials explosion', 'Sub-assemblies and phantom items that explode through every level into material needs and costing.'],
  ['Process and formula manufacturing', 'Recipes by percentage, batch scaling, grade adjustment, and co-products with shared cost.'],
  ['Standard costing', 'A standard cost for each product, roll-up through the bill of materials, and variances posted to the ledger.'],
  ['Backflush', 'Materials issued automatically when a stage or order is reported complete.'],
  ['Serial and lot genealogy', 'Serial numbers on finished goods tied to the batches and serials of every component, forward and backward, with a recall report.'],
  ['Machine data, MES and IoT', 'Machine status, downtime reasons, OEE and a shop-floor tablet mode.'],
  ['Barcode and QR on the shop floor', 'Scan to issue materials, report output and move stock.'],
  ['Maintenance of your own plant', 'Preventive schedules, breakdown logs and spare parts for the machines you run.'],
  ['Demand forecasting', 'Statistical forecasts, seasonality and a sales and operations planning view.'],
  ['Multi-plant and multi-company', 'Several plants with transfers, intercompany sales and consolidation.'],
  ['Engineer-to-order and project manufacturing', 'Job cost sheets with work breakdown, a product configurator and quote-to-order for custom products.'],
  ['Incoming inspection and supplier quality', 'Inspect goods received against a plan, with supplier scorecards and corrective action records.'],
  ['Open API and webhooks', 'A documented public interface to connect XionERP with your other systems.'],
  ['Regulated-industry records', 'Shelf-life rules, mandatory lot recall, electronic signatures and controlled documents for food and pharma.'],
];

export const FLOW: [string, string][] = [
  ['Write the recipe', 'Bill of materials with stages, materials, labour, overheads and wastage allowance. Saving one moves no stock.'],
  ['Plan what to make', 'The production plan sets customer orders and planned demand against stock and open orders.'],
  ['Buy what is short', 'A draft purchase order is raised for the materials you are short of.'],
  ['Raise the production order', 'Materials needed are worked out from the recipe, wastage included.'],
  ['Issue and run the stages', 'Materials go to the floor. Supervisors start and finish each stage from a phone and record good pieces.'],
  ['Check quality', 'Inspections and rejects are recorded. Goods wait on Quality Check until they pass.'],
  ['Receive at real cost', 'Finished goods enter stock at what the materials, labour and overhead really cost.'],
  ['Read the wastage', 'Each material shows what the recipe allows, what was used and what was lost beyond the allowance.'],
];

export const STEPS_IMPLEMENT: [string, string][] = [
  ['Discover', 'We map your products, recipes, stages and work centres with your production team.'],
  ['Import', 'Products, materials, suppliers, customers and opening stock are loaded from your spreadsheets.'],
  ['Configure', 'Manufacturing settings, cost types, quality checks, reject reasons and permissions are set for your factory.'],
  ['Train', 'Your team learns in the XionERP Academy. The Manufacturing Expert course ends in a certificate.'],
  ['Go live', 'Run your first production orders alongside us, then run the factory on XionERP.'],
];

export const FAQS: [string, string][] = [
  ['What kinds of manufacturing does XionERP support?', 'XionERP supports make-to-stock and make-to-order production from a bill of materials, with production stages, work centres, subcontract and piece-rate work. It runs apparel and similar cut-and-sew production in depth. Process and formula manufacturing, finite scheduling and machine data capture are in development and listed on this page.'],
  ['Can XionERP handle a large manufacturer?', 'XionERP is built as a multi-tenant cloud ERP with roles and permissions, approvals, an audit trail and per-entity reporting. Features that large manufacturers often ask for, such as multi-plant consolidation, finite scheduling and an open API, are in development. Talk to us about your requirements and we will tell you what is live today.'],
  ['Does production post to the accounts?', 'Yes. Production runs on the same stock and ledger as sales, purchasing and payroll. Finished goods come into stock at what their materials, labour and overhead really cost, and work in progress is on the same ledger.'],
  ['How does XionERP track wastage?', 'Each bill of materials carries an expected wastage. When an order completes, a line is written for each material showing what the recipe needs, what it allows, what was used and what was lost beyond the allowance, with a reason.'],
  ['Can I track batches and expiry?', 'Yes. Batch numbers and expiry dates are recorded on stock, supplier batch is recorded on goods received, and manufacturing reports include batch tracing. Full forward and backward genealogy from finished goods to components is in development.'],
  ['Can I send work to outside firms or home workers?', 'Yes. Subcontract orders send material to an outside firm and receive goods back with a bill. Piece-rate work is issued to outside workers, checked on return and paid by the piece with a statement for each worker.'],
  ['Is there a production plan or MRP?', 'Yes. The production plan sets customer orders and planned demand against stock and what is being made, suggests what to make, adds up the materials needed and raises draft production orders and a draft purchase order for what you are short of.'],
  ['How much does it cost?', 'Every plan includes every module, including manufacturing. Plans differ only by the number of users. See the pricing page for your currency. There is a 30-day free trial with no credit card.'],
  ['How do we learn it?', 'The XionERP Academy has a Manufacturing Expert course covering bills of materials, production orders, receiving and costing, the production plan, wastage and manufacturing settings, with a certificate.'],
];

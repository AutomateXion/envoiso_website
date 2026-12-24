// Workflow diagrams for the manufacturing page. Pure SVG, no libraries.
type N = { id: string; col: number; lane: number; t: string; s: string; tone?: 'a' | 'b' | 'c' | 'd' | 'e' };
const W = 132, H = 54, GAP = 158, X0 = 150;
const cx = (c: number) => X0 + c * GAP;

function Defs() {
  return (
    <defs>
      <marker id="mfg-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="#5090F1" />
      </marker>
    </defs>
  );
}

function Node({ x, y, t, s, tone = 'a' }: { x: number; y: number; t: string; s: string; tone?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={W} height={H} rx={11} className={'mfg-node mfg-tone-' + tone} />
      <text x={x + W / 2} y={y + 23} textAnchor="middle" className="mfg-nt">{t}</text>
      <text x={x + W / 2} y={y + 40} textAnchor="middle" className="mfg-ns">{s}</text>
    </g>
  );
}

/* ---------- 1. Order to ledger, in swim lanes ---------- */
const LANES = ['Sales', 'Planning', 'Factory', 'Quality', 'Stock and accounts'];
const LH = 88;
const ly = (l: number) => 18 + l * LH + (LH - H) / 2;
const F1: N[] = [
  { id: '1', col: 0, lane: 0, t: 'Customer order', s: 'or quotation', tone: 'a' },
  { id: '2', col: 1, lane: 1, t: 'Production plan', s: 'what to make next', tone: 'b' },
  { id: '3', col: 2, lane: 1, t: 'Purchase order', s: 'for what is short', tone: 'b' },
  { id: '4', col: 3, lane: 4, t: 'Goods received', s: 'landed cost, batch', tone: 'e' },
  { id: '5', col: 3, lane: 2, t: 'Production order', s: 'recipe and wastage', tone: 'c' },
  { id: '6', col: 4, lane: 2, t: 'Run the stages', s: 'scan or from a phone', tone: 'c' },
  { id: '7', col: 5, lane: 3, t: 'Quality check', s: 'inspect, rework', tone: 'd' },
  { id: '8', col: 6, lane: 4, t: 'Finished goods', s: 'in at real cost', tone: 'e' },
  { id: '9', col: 6, lane: 0, t: 'Deliver and invoice', s: 'e-invoice ready', tone: 'a' },
];
const byId = (a: N[]) => Object.fromEntries(a.map((n) => [n.id, n]));

export function OrderToLedger() {
  const m = byId(F1);
  const pos = (n: N) => ({ x: cx(n.col), y: ly(n.lane) });
  const side = (a: N, b: N) => {
    const A = pos(a), B = pos(b);
    const ax = A.x + W, ay = A.y + H / 2, bx = B.x, by = B.y + H / 2;
    if (ay === by) return `M${ax} ${ay}H${bx}`;
    const mx = ax + 14;
    return `M${ax} ${ay}H${mx}V${by}H${bx}`;
  };
  const vert = (a: N, b: N) => {
    const A = pos(a), B = pos(b);
    const up = B.y < A.y;
    return `M${A.x + W / 2} ${up ? A.y : A.y + H}V${up ? B.y + H : B.y}`;
  };
  const E: [string, string, boolean][] = [['1', '2', false], ['2', '3', false], ['2', '5', false], ['3', '4', false], ['4', '5', true], ['5', '6', false], ['6', '7', false], ['7', '8', false], ['8', '9', true]];
  const height = 18 + LANES.length * LH + 8;
  return (
    <svg viewBox={`0 0 1330 ${height}`} className="mfg-svg" role="img" aria-label="From customer order to production plan, purchase, production order, shop floor, quality check, finished goods and invoice, across five lanes">
      <Defs />
      {LANES.map((l, i) => (
        <g key={l}>
          <rect x={0} y={18 + i * LH} width={1330} height={LH} className={i % 2 ? 'mfg-lane b' : 'mfg-lane'} />
          <text x={16} y={18 + i * LH + LH / 2 + 4} className="mfg-lane-t">{l}</text>
        </g>
      ))}
      {E.map(([a, b, v]) => (<path key={a + b} d={v ? vert(m[a], m[b]) : side(m[a], m[b])} className="mfg-edge" markerEnd="url(#mfg-arr)" />))}
      {F1.map((n) => (<Node key={n.id} x={cx(n.col)} y={ly(n.lane)} t={n.t} s={n.s} tone={n.tone} />))}
    </svg>
  );
}

/* ---------- 2. Cut, sew and finish with outside work ---------- */
export function CutSewFinish() {
  const row1: [string, string, string][] = [
    ['Fabric rolls', '4-point inspection', 'a'], ['Cutting room', 'cut orders, bundles', 'b'], ['Sewing lines', 'scan coupon, record', 'c'],
    ['Line quality', 'DHU, rework', 'd'], ['Final quality', 'AQL audit', 'd'], ['Packs', 'cartons, packing', 'e'], ['Shipment', 'finished goods out', 'e'],
  ];
  const row2: [string, string, number][] = [['Send out', 'work to outside firm', 1], ['Outside firm', 'or home worker', 2], ['Receive and check', 'pay by piece or bill', 3]];
  const y1 = 28, y2 = 170;
  return (
    <svg viewBox="0 0 1330 260" className="mfg-svg" role="img" aria-label="Fabric rolls, cutting room, sewing lines, line quality, final quality, packs and shipment, with a branch for outside firms and home workers">
      <Defs />
      {row1.slice(0, -1).map((_, i) => (<path key={i} d={`M${cx(i) + W} ${y1 + H / 2}H${cx(i + 1)}`} className="mfg-edge" markerEnd="url(#mfg-arr)" />))}
      <path d={`M${cx(1) + W / 2} ${y1 + H}V${y2}`} className="mfg-edge dash" markerEnd="url(#mfg-arr)" />
      {row2.slice(0, -1).map(([, , c], i) => (<path key={'b' + i} d={`M${cx(c) + W} ${y2 + H / 2}H${cx(c + 1)}`} className="mfg-edge dash" markerEnd="url(#mfg-arr)" />))}
      <path d={`M${cx(3) + W} ${y2 + H / 2}H${cx(4) + W / 2}V${y1 + H}`} className="mfg-edge dash" markerEnd="url(#mfg-arr)" />
      {row1.map(([t, s, tone], i) => (<Node key={t} x={cx(i)} y={y1} t={t} s={s} tone={tone} />))}
      {row2.map(([t, s, c]) => (<Node key={t} x={cx(c)} y={y2} t={t} s={s} tone="f" />))}
      <text x={16} y={y1 + H / 2 + 4} className="mfg-lane-t dark">In the factory</text>
      <text x={16} y={y2 + H / 2 + 4} className="mfg-lane-t dark">Outside work</text>
    </svg>
  );
}

/* ---------- 3. One system: the hub ---------- */
export function OneSystem() {
  const sat = ['Sales and orders', 'Purchasing, landed cost', 'Stock and warehouses', 'Accounts and ledger', 'E-invoicing', 'Payroll and piece pay', 'Assets and maintenance', 'Reports and dashboards'];
  const c = { x: 450, y: 200 };
  return (
    <svg viewBox="0 0 900 400" className="mfg-svg" role="img" aria-label="Manufacturing connected to sales, purchasing, stock, accounts, e-invoicing, payroll, assets and reports">
      <Defs />
      {sat.map((t, i) => {
        const a = (-90 + i * 45) * Math.PI / 180;
        const x = c.x + 340 * Math.cos(a), y = c.y + 150 * Math.sin(a);
        return (
          <g key={t}>
            <line x1={c.x} y1={c.y} x2={x} y2={y} className="mfg-edge hub" />
            <rect x={x - 82} y={y - 21} width={164} height={42} rx={21} className="mfg-pill" />
            <text x={x} y={y + 5} textAnchor="middle" className="mfg-pt">{t}</text>
          </g>
        );
      })}
      <circle cx={c.x} cy={c.y} r={68} className="mfg-core" />
      <text x={c.x} y={c.y - 2} textAnchor="middle" className="mfg-core-t">Manufacturing</text>
      <text x={c.x} y={c.y + 18} textAnchor="middle" className="mfg-core-s">one ledger</text>
    </svg>
  );
}

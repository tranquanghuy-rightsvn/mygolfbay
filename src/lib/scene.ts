// Static side view of a golf bay. Every position is in feet, so all drawings are to scale.
export type SceneSpec = {
  depth?: number; ceiling?: number; flight?: number; gap?: number; setup?: 'net' | 'screen';
  monitor?: { place: 'behind' | 'beside'; ft: number; label?: string };
  projector?: { from: number; to?: number; label: string }; lines?: { ft: number; label: string }[]; total?: string; gapLabel?: string; flightLabel?: string; font?: number;
};
export function scene(o: SceneSpec) {
  const { depth = 18, ceiling = 9, flight = 10, gap = 1, setup = 'screen', monitor: m, projector: p, lines = [], font = 24 } = o;
  const W = 760, l = 14, t = 14, s = (W - 28) / depth, floor = t + ceiling * s, row = font * 1.75;
  const n = (v: number) => Math.round(v * 10) / 10, x = (f: number) => n(l + f * s), y = (f: number) => n(t + (ceiling - f) * s);
  const ball = gap + flight, g = ball + 1.1, sh = Math.min(ceiling - 0.4, 8.4);
  let rows = 0; const out: string[] = [];
  const text = (tx: number, ty: number, v: string, a = 'middle') => `<text x="${n(tx)}" y="${n(ty)}" text-anchor="${a}" fill="#e3efe8">${v}</text>`;
  const dim = (a: number, b: number, v: string, r: number) => { rows = Math.max(rows, r + 1); const yy = n(floor + 16 + r * row); return `<path d="M${x(a)} ${yy - 6}v12M${x(b)} ${yy - 6}v12M${x(a)} ${yy}H${x(b)}" stroke="#a9c9b8" stroke-width="2" fill="none"/>${text((x(a) + x(b)) / 2, yy + font * 0.98, v)}`; };
  out.push(`<rect x="${x(0)}" y="${t}" width="${n(depth * s)}" height="${n(ceiling * s)}" fill="#24493a"/>`);
  out.push(setup === 'screen' ? `<path d="M${x(gap + 0.3)} ${y(sh)}L${x(ball + 4)} ${n(floor)}H${x(gap + 0.3)}Z" fill="#8fd3ff" opacity=".1"/><rect x="${x(gap)}" y="${y(sh)}" width="${n(0.3 * s)}" height="${n(sh * 0.63 * s)}" fill="#9bd7ff"/><rect x="${x(gap)}" y="${y(sh * 0.37)}" width="${n(0.3 * s)}" height="${n(sh * 0.37 * s)}" fill="#46ad64"/>`
    : `<path d="M${x(gap + 0.3)} ${n(floor)}V${y(7)}Q${x(gap - 0.5)} ${y(4)} ${x(gap + 0.3)} ${n(floor)}" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>`);
  lines.forEach((q) => out.push(`<path d="M${x(0)} ${y(q.ft)}H${x(depth)}" stroke="#ffd2c6" stroke-width="2" stroke-dasharray="7 7"/>${text(x(depth) - 10, y(q.ft) + font * 1.02, q.label, 'end')}`));
  if (p) { const a = gap + p.from, b = gap + (p.to ?? p.from); if (b > a) out.push(`<rect x="${x(a)}" y="${n(t)}" width="${n((b - a) * s)}" height="7" fill="#ffb84d"/>`);
    out.push(`<path d="M${x((a + b) / 2)} ${t}v${n(0.5 * s)}" stroke="#fff" stroke-width="3"/><rect x="${n(x((a + b) / 2) - 0.6 * s)}" y="${n(t + 0.5 * s)}" width="${n(1.2 * s)}" height="${n(0.5 * s)}" rx="4" fill="#ffb84d"/><path d="M${x((a + b) / 2 - 0.6)} ${n(t + 0.75 * s)}L${x(gap + 0.3)} ${y(sh)}V${y(1)}Z" fill="#ffe7b8" opacity=".2"/>`); }
  out.push(`<rect x="${x(ball - 1.2)}" y="${n(floor - 6)}" width="${n(4.2 * s)}" height="6" fill="#46ad64"/>`);
  out.push(`<path d="M${x(g + 1.5)} ${y(3.6)}A${n(3.6 * s)} ${n(3.6 * s)} 0 0 0 ${x(g - 0.4)} ${y(8.6)}" fill="none" stroke="#a9c9b8" stroke-width="2" stroke-dasharray="6 6"/>`);
  out.push(`<g stroke="#fff" stroke-width="${n(0.42 * s)}" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M${x(g + 0.1)} ${y(0.25)}L${x(g + 0.25)} ${y(1.6)}L${x(g + 0.35)} ${y(2.9)}L${x(g + 0.6)} ${y(1.6)}L${x(g + 0.75)} ${y(0.25)}"/><path stroke-width="${n(0.6 * s)}" d="M${x(g + 0.35)} ${y(2.95)}L${x(g + 0.05)} ${y(4.4)}"/><path stroke-width="${n(0.26 * s)}" d="M${x(g)} ${y(4.4)}L${x(g - 0.45)} ${y(2.95)}"/></g><circle cx="${x(g - 0.12)}" cy="${y(5.35)}" r="${n(0.44 * s)}" fill="#fff"/><path d="M${x(g - 0.45)} ${y(2.95)}L${x(ball + 0.16)} ${y(0.15)}" stroke="#cfe0d6" stroke-width="3"/>`);
  out.push(`<path d="M${x(ball)} ${y(0.25)}Q${x((ball + gap) / 2)} ${y(2.6)} ${x(gap + 0.3)} ${y(4.6)}" fill="none" stroke="#ff5a36" stroke-width="4"/><circle cx="${x(ball)}" cy="${y(0.22)}" r="${n(Math.max(5, 0.16 * s))}" fill="#fff"/>`);
  if (m) out.push(m.place === 'behind' ? `<rect x="${n(x(ball + m.ft) - 8)}" y="${n(floor - 26)}" width="16" height="26" rx="3" fill="#ff5a36"/>` : `<rect x="${n(x(ball) - 32)}" y="${n(floor - 34)}" width="18" height="28" rx="3" fill="#ff5a36"/>`);
  out.push(`<path d="M${x(0)} ${t}V${n(floor)}H${x(depth)}V${t}Z" fill="none" stroke="#fff" stroke-width="3"/>`);
  if (o.gapLabel) out.push(dim(0, gap, '', 0), text(x(0), floor + 16 + font * 0.98, o.gapLabel, 'start'));
  if (p) out.push(dim(gap, gap + (p.to ?? p.from), p.label, 1));
  out.push(dim(gap, ball, o.flightLabel ?? `${flight} ft to the ${setup}`, 0));
  if (m?.place === 'behind') out.push(dim(ball, ball + m.ft, m.label ?? `${m.ft} ft behind`, 0));
  if (o.total) { const end = m?.place === 'behind' ? ball + m.ft : depth; out.push(dim(0, end, o.total, p ? 2 : 1)); }
  const H = n(floor + 16 + rows * row + 4);
  return { viewBox: `0 0 ${W} ${H}`, body: `<g font-size="${font}" font-family="inherit">${out.join('')}</g>` };
}

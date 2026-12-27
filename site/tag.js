// The name tag: every coin is one. The strip on top says what its launch wallet holds.
import { age, esc, icon, num, usd } from '/ui.js';
export const scribble = (c = '') => `<svg class="scrib ${c}" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M8 46C30 8 44 12 36 48S62 70 76 26 92 22 88 54s30 14 42-26 18-8 12 24 26 22 40-18 20-10 14 20 28 18 40-20 18-8 14 18 22 14 34-14"/><path pathLength="1" d="M14 30c70 16 190-14 276 10M10 60c90-18 180 12 280-12"/></svg>`;
const p1 = n => n >= 10 ? Math.round(n) + '%' : n >= .1 ? n.toFixed(1) + '%' : n > 0 ? 'under 0.1%' : '0%';
/** One line about the bag of the launch wallet. tone: hold, out, none */
export function bag(t) {
  if (t.here) { if (t.bag == null) return ['Checking the dev bag', 'none']; if (t.first > 0 && t.bag < .005) return [`Dev bag is empty, had ${p1(t.first)}`, 'out']; if (t.first > 0 && t.bag < t.first * .98) return [`Dev holds ${p1(t.bag)} of ${p1(t.first)}`, 'out']; return t.bag > 0 ? [`Dev holds ${p1(t.bag)}`, 'hold'] : ['Dev holds nothing', 'none']; }
  return t.devPct > 0 ? [`Dev holds ${p1(t.devPct)}`, 'hold'] : ['No dev bag seen', 'none'];
}
export const share = p1;
/** A small label that says the same in two words. */
const chip = t => { const [say, tone] = bag(t), n = t.here ? t.bag : t.devPct; return tone === 'none' && !t.here ? '' : `<em class="dev ${tone}" title="${say}">${tone === 'out' ? (n < .005 ? 'Dev bag empty' : 'Dev down to ' + p1(n).replace('under ', '&lt;')) : n == null ? 'Dev …' : 'Dev ' + p1(n).replace('under ', '&lt;')}</em>`; };
/** One coin in the list on the left. */
export function row(t, w, buy = '') { const ch = t.s?.[w]?.ch; return `<a class="hit" href="#/t/${t.id}" aria-label="${esc(t.sym)}, ${bag(t)[0]}"></a>${icon(t)}<span class="rn"><b>${esc(t.sym)}</b><small>${age(t.born)}${chip(t)}</small></span><span class="rv"><b data-n="${t.mcap || 0}">${usd(t.mcap)}</b><small>${ch != null ? move(ch) : 'new'}</small></span>${buy}`; }
export const move = n => n == null ? '<span class="dim">–</span>' : `<span class="mv ${n >= 0 ? 'up' : 'down'}">${Math.abs(n) >= 1000 ? num(Math.abs(n)) : Math.abs(n).toFixed(1)}%</span>`;
/** One coin on the wall of the first page. */
export const card = t => { const [say, tone] = bag(t); return `<a class="hit" href="#/t/${t.id}" aria-label="${esc(t.sym)}, ${say}"></a>${icon(t, 'xl')}<b class="cs">${esc(t.sym)}</b><span class="dim cn">${esc(t.name)}</span><span class="cv"><b data-n="${t.mcap || 0}">${usd(t.mcap)}</b>${move(t.s?.['1h']?.ch)}</span><span class="cd ${tone}">${say}</span>`; };
/** The big sticker: on the first page and while a launch is typed. */
export const sticker = (inner, small = 'my name is') => `<div class="sticker"><div class="hello"><b>HELLO</b><span>${small}</span></div><div class="blank">${inner}</div></div>`;

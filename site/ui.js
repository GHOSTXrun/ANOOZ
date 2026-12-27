// Small helpers shared by all pages.
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const still = matchMedia('(prefers-reduced-motion:reduce)');
export const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('whooz-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('whooz-' + k, JSON.stringify(v)); return true; } catch { return false; } }, del(k) { try { localStorage.removeItem('whooz-' + k); } catch { } } };
export async function api(p, b) { let r, j; try { r = await fetch('/api/' + p, b && { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }); j = await r.json(); } catch { throw Object.assign(new Error('Whooz is not reachable right now'), { lost: true }); } if (!r.ok) throw Object.assign(new Error(j.error), { code: r.status }); return j; }
const fix = (n, d) => n.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: Math.min(d, 1) });
export const num = n => n == null ? '–' : Math.abs(n) >= 1e9 ? fix(n / 1e9, 2) + 'B' : Math.abs(n) >= 1e6 ? fix(n / 1e6, 2) + 'M' : Math.abs(n) >= 1e4 ? fix(n / 1e3, 1) + 'K' : Math.abs(n) >= 1e3 ? fix(n / 1e3, 2) + 'K' : (+n.toFixed(Math.abs(n) < 10 ? 2 : 0)).toLocaleString('en-US');
export const usd = n => n == null ? '–' : (n < 0 ? '−$' : '$') + num(Math.abs(n));
/** Tiny prices keep their digits: 0.0₅123 means five zeros. */
export const price = n => { if (n == null) return '–'; if (n >= 1) return '$' + n.toLocaleString('en-US', { maximumFractionDigits: n > 100 ? 2 : 4 }); if (n <= 0) return '$0'; const z = -Math.floor(Math.log10(n)) - 1; return z >= 4 ? `$0.0${[...String(z)].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('')}${String(Math.round(n * 10 ** (z + 4))).padStart(4, '0')}` : '$' + n.toPrecision(4); };
export const qty = v => { const n = +v; return !n ? '0' : n >= 1e4 ? num(n) : n >= 1 ? n.toLocaleString('en-US', { maximumFractionDigits: 3 }) : n.toFixed(Math.min(9, 3 - Math.floor(Math.log10(n)))).replace(/0+$/, ''); };
export const pct = n => n == null ? '<span class="dim">–</span>' : `<span class="${n >= 0 ? 'up' : 'down'}">${n >= 0 ? '+' : '−'}${Math.abs(n) >= 1000 ? num(Math.abs(n)) : Math.abs(n).toFixed(1)}%</span>`;
export const age = t => { const s = Math.max(0, (Date.now() - new Date(t)) / 1000); return !t ? '–' : s < 60 ? Math.floor(s) + 's' : s < 3600 ? Math.floor(s / 60) + 'm' : s < 86400 ? Math.floor(s / 3600) + 'h' : s < 31536e3 ? Math.floor(s / 86400) + 'd' : Math.floor(s / 31536e3) + 'y'; };
export const short = a => a ? a.slice(0, 4) + '…' + a.slice(-4) : '';
export const icon = (t, c = '') => `<span class="ic ${c}" style="--h:${[...t.id].reduce((h, x) => (h * 31 + x.charCodeAt(0)) >>> 0, 7) % 360}"><b>${esc((t.sym || '?').slice(0, 2))}</b>${t.icon ? `<img src="${esc(t.icon)}" alt="" loading="lazy" decoding="async">` : ''}</span>`;
document.addEventListener('error', e => { if (e.target.tagName === 'IMG' && e.target.closest('.ic')) e.target.remove(); }, true);
document.addEventListener('load', e => { if (e.target.tagName === 'IMG') e.target.classList.add('seen'); }, true);
export const spin = '<i class="spin" aria-hidden="true"></i>';
export function toast(html, tone = '') { const e = document.createElement('div'); e.className = 'toast ' + tone; e.innerHTML = html; $('#toasts').append(e); const end = () => { if (!e.isConnected) return; e.classList.add('bye'); setTimeout(() => e.remove(), 260); }; let t = setTimeout(end, 7000); return { set(h, c = '') { if (!e.isConnected) $('#toasts').append(e); e.classList.remove('bye'); e.className = 'toast ' + c; e.innerHTML = h; clearTimeout(t); t = setTimeout(end, 8000); }, hold() { clearTimeout(t); } }; }
export async function copy(t) { try { await navigator.clipboard.writeText(t); toast('Copied'); } catch { toast('Copying is blocked in this browser', 'bad'); } }
export function soft(change) { if (!document.startViewTransition || still.matches || document.hidden) return change(); const t = document.startViewTransition(change); for (const p of [t.ready, t.finished]) p.catch(() => { }); }
/** Updates a list in place. New rows drop in, others glide to their new place. items: [key, html, attributes] */
export function patch(box, items, tag = 'div') {
  const old = new Map([...box.children].filter(e => e.dataset.key).map(e => [e.dataset.key, e])), move = !still.matches && !document.hidden && items.some(([k]) => old.has(k)), was = new Map();
  if (move) for (const [k, e] of old) was.set(k, [e.offsetTop, e.offsetLeft]);
  const next = items.map(([k, html, attr]) => { let e = old.get(k), fresh = !e; if (fresh) { e = document.createElement(tag); e.dataset.key = k; } for (const [a, v] of Object.entries(attr || {})) if (e.getAttribute(a) !== v) e.setAttribute(a, v);
    if (e._h !== html) { if (fresh) e.innerHTML = html; else { const t = document.createElement(tag); t.innerHTML = html; morph(e, t); } e._h = html; } return e; });
  const keep = new Set(next); for (const e of [...box.children]) if (!keep.has(e)) e.remove(); next.forEach((e, i) => { if (box.children[i] !== e) box.insertBefore(e, box.children[i] || null); });
  if (!move) return; const seen = box.parentElement.scrollTop + box.scrollTop + innerHeight + 200;
  for (const e of next) { const [a, ax] = was.get(e.dataset.key) || [], b = e.offsetTop, x = ax - e.offsetLeft || 0; if (b > seen && (a == null || a > seen)) continue; if (a == null) e.animate([{ opacity: 0, transform: 'translateY(-14px) scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); else if (a !== b || x) e.animate([{ transform: `translate(${x}px,${Math.max(-400, Math.min(400, a - b))}px)` }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.22,.8,.2,1)' }); }
}
/** Changes only what is different, so pictures never blink and buttons keep their focus. */
function morph(a, b) {
  if (a.childNodes.length !== b.childNodes.length || a.hasAttribute('data-busy')) { if (!a.hasAttribute('data-busy')) a.replaceChildren(...b.childNodes); return; }
  [...b.childNodes].forEach((n, i) => { const o = a.childNodes[i]; if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) return o.replaceWith(n.cloneNode(true)); if (n.nodeType === 3) { if (o.data !== n.data) { o.data = n.data; } return; } if (n.nodeType !== 1 || o.hasAttribute('data-busy')) return; if (n.nodeName === 'IMG') { if (o.getAttribute('src') !== n.getAttribute('src')) o.replaceWith(n.cloneNode(true)); return; }
    const x = +o.dataset.n, y = +n.dataset.n; for (const { name, value } of [...n.attributes]) if (o.getAttribute(name) !== value) o.setAttribute(name, value); for (const { name } of [...o.attributes]) if (!n.hasAttribute(name)) o.removeAttribute(name); morph(o, n);
    if (n.dataset.n && x !== y && !still.matches && o.animate) o.animate([{ color: y > x ? 'var(--up)' : 'var(--down)' }, {}], { duration: 900, easing: 'ease-out' }); });
}
const dlg = () => $('#dlg'); let onShut = null, shutT = 0;
export function modal(html, { shut } = {}) { const d = dlg(); clearTimeout(shutT); d.classList.remove('bye'); onShut?.(); onShut = shut || null; d.innerHTML = `<button class="x" data-act="shut" aria-label="Close"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="in">${html}</div>`; if (!d.open) d.showModal(); return d; }
export function shut() { const d = dlg(); if (!d.open) return; const f = onShut; onShut = null; f?.(); if (still.matches) return d.close(); d.classList.add('bye'); shutT = setTimeout(() => { d.classList.remove('bye'); d.close(); d.innerHTML = ''; }, 170); }
export const wire = () => { const d = dlg(); d.addEventListener('cancel', e => { e.preventDefault(); shut(); }); let on = null; d.addEventListener('pointerdown', e => { on = e.target; }); d.addEventListener('click', e => { if (e.target === d && on === d && !d.querySelector('[data-stay]')) shut(); }); };
export const mark = (c = '') => `<svg class="mark ${c}" viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="24" class="m1"/><path d="M12 56h76v14a18 18 0 0 1-18 18H30a18 18 0 0 1-18-18z" class="m2"/><path d="M23 74c7-15 12-11 10-1s9 9 14-5 8-3 6 3 8 7 13-3 7-3 9 1" class="m3"/><g class="m2"><circle cx="32" cy="33" r="17"/><circle cx="68" cy="33" r="17"/></g><g class="look" class="m4"><circle cx="38" cy="35" r="8.5"/><circle cx="74" cy="35" r="8.5"/></g></svg>`;

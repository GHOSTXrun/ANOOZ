// Finds Solana wallets in the browser (Wallet Standard: Phantom, Solflare, Backpack and others) and asks one of them for a signature.
// The address of the connected wallet stays in this page. It is never sent to our server.
const NEED = ['standard:connect', 'solana:signMessage'], found = new Set(), subs = new Set();
const fits = w => NEED.every(f => w.features?.[f]) && w.chains?.some(c => c === 'solana:mainnet'), tell = () => subs.forEach(f => f());
const api = Object.freeze({ register: (...ws) => { ws.forEach(w => { if (fits(w)) found.add(w); }); tell(); return () => { ws.forEach(w => found.delete(w)); tell(); }; } });
const pick = l => l?.find(a => a.chains?.includes('solana:mainnet') || /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a.address)) || null;
export const wallets = () => [...found];
export const onWallets = f => { subs.add(f); return () => subs.delete(f); };
export async function connect(w) { const r = await w.features['standard:connect'].connect(), a = pick(r?.accounts?.length ? r.accounts : w.accounts); if (!a) throw new Error('The wallet did not give an account.'); return a; }
export async function sign(w, account, text) { const message = new TextEncoder().encode(text), [r] = await w.features['solana:signMessage'].signMessage({ account, message }); return new Uint8Array(r.signature); }
export const leave = w => w?.features?.['standard:disconnect']?.disconnect().catch(() => { });
addEventListener('wallet-standard:register-wallet', e => e.detail(api));
dispatchEvent(new CustomEvent('wallet-standard:app-ready', { detail: api }));

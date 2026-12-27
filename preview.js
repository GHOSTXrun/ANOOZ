const localLive = location.hostname === '127.0.0.1' && new URLSearchParams(location.search).has('live');
const remoteLive = location.protocol === 'https:';
const online = localLive || remoteLive || location.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(location.hostname);
const feed = localLive ? '' : 'https://whooz.fun';
let retryAt = 0;
const status = (label, isLive = false) => {
 const light = document.querySelector('#live');
 window.previewStatus = label;
 window.previewOnline = isLive;
 light.className = isLive ? 'ok' : 'no';
 light.lastElementChild.textContent = label;
};
status(online ? '连接行情中' : '离线快照');
document.querySelector('.say').textContent='只读预览 · 禁止交易 · 数据可能已过期';
window.previewIcon=u=>icons[u.split('/').pop()] || (online && u.startsWith('https://static.datapi.jup.ag/')?u:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"/%3E');
const coins=new Map([...Object.values(db).filter(Array.isArray).flat(),...Object.values(db.pulse).flat(),...db.list,...db.launches].filter(t=>t?.id&&t.sym).map(t=>[t.id,t]));
async function marketJson(url) {
 const response = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(4000) });
 if (!response.ok) throw new Error('Price feed unavailable');
 return response.json();
}
async function krakenPrice(pair, key) {
 const data = await marketJson('https://api.kraken.com/0/public/Ticker?pair=' + pair);
 if (!Array.isArray(data?.error) || data.error.length) throw new Error('Ticker unavailable');
 return Number(data.result?.[key]?.c?.[0]);
}
async function currentPrices() {
 if (localLive) {
  try {
   const data = await marketJson('/api/prices');
   if (validPrices(data)) return data;
  } catch {}
 }
 try {
  const [sol, zec] = await Promise.all([krakenPrice('SOLUSD', 'SOLUSD'), krakenPrice('ZECUSD', 'XZECZUSD')]);
  if (validPrices({sol, zec})) return {sol, zec};
 } catch {}
 if (!localLive) {
  const data = await marketJson(feed + '/api/prices');
  if (validPrices(data)) return data;
 }
 throw new Error('No valid market prices');
}
const validPrices = data => Number.isFinite(data?.sol) && data.sol > 0 && Number.isFinite(data?.zec) && data.zec > 0;
window.previewFetch=async (path,opt)=>{
 const res=(v,status=200)=>new Response(JSON.stringify(v),{status});
 if(opt)return res({error:'只读预览'},403);
 if (path === '/api/prices' && online && Date.now() >= retryAt) {
  try {
   const data = await currentPrices();
   status('行情在线 · 只读', true);
   return res(data);
  } catch {
   retryAt = Date.now() + 30000;
   status('离线快照');
  }
 } else if (localLive && path !== '/api/prices') {
  try {
   const r = await fetch(path, { signal: AbortSignal.timeout(4000) });
   if (r.ok) return r;
  } catch {}
 }
 const p=path.slice(5),[type,id]=p.split('?')[0].split('/');
 let v=db[p.split('&pool=')[0].replace('?pool='+new URLSearchParams(p.split('?')[1]).get('pool'),'').replace(/[/?=&]/g,'_')];
 if(p==='list?list=trending&w=1h')v=db.list;
 if(type==='token')v??=coins.get(id);
 if(type==='search'){const q=new URLSearchParams(p.split('?')[1]).get('q').toLowerCase();v=[...coins.values()].filter(t=>[t.name,t.sym,t.id].join(' ').toLowerCase().includes(q)).slice(0,25)}
 return v==null?res({error:'此数据未收录，可尝试联网只读模式'},404):res(v);
};

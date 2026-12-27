const online=location.hostname==='127.0.0.1' && location.search==='?live';
window.previewStatus=online?'联网只读':'离线快照';
document.querySelector('.say').textContent='只读预览 · 禁止交易 · 数据可能已过期';
window.previewIcon=u=>icons[u.split('/').pop()] || (online && u.startsWith('https://static.datapi.jup.ag/')?u:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"/%3E');
const coins=new Map([...Object.values(db).filter(Array.isArray).flat(),...Object.values(db.pulse).flat(),...db.list,...db.launches].filter(t=>t?.id&&t.sym).map(t=>[t.id,t]));
window.previewFetch=async (path,opt)=>{
 const res=(v,status=200)=>new Response(JSON.stringify(v),{status});
 if(opt)return res({error:'只读预览'},403);
 if(online)try{
  const r=await fetch(path,{signal:AbortSignal.timeout(10000)});
  if(r.ok)return r;
 }catch{}
 if(online){window.previewStatus='含离线快照';document.querySelector('#live span').textContent=window.previewStatus}
 const p=path.slice(5),[type,id]=p.split('?')[0].split('/');
 let v=db[p.split('&pool=')[0].replace('?pool='+new URLSearchParams(p.split('?')[1]).get('pool'),'').replace(/[/?=&]/g,'_')];
 if(p==='list?list=trending&w=1h')v=db.list;
 if(type==='token')v??=coins.get(id);
 if(type==='search'){const q=new URLSearchParams(p.split('?')[1]).get('q').toLowerCase();v=[...coins.values()].filter(t=>[t.name,t.sym,t.id].join(' ').toLowerCase().includes(q)).slice(0,25)}
 return v==null?res({error:'此数据未收录，可尝试联网只读模式'},404):res(v);
};

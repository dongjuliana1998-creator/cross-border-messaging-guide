import {readFileSync} from 'node:fs';
const sample=JSON.parse(readFileSync('data/observed-broadcast.json','utf8'));
const csv=readFileSync('data/observed-hours.csv','utf8');
function analyze(s,csv){
  const {recorded,accepted,refused,delivered,read,byError}=s;
  const counts=Object.values(byError);
  const positive=n=>Number.isSafeInteger(n)&&n>0;
  const total=a=>a.reduce((x,y)=>x+y,0);
  if(![recorded,accepted,refused,delivered,read,...counts].every(positive)||
    accepted+refused>recorded||read>delivered||delivered>accepted||
    total(counts)!==refused||counts.length!==7)throw Error('检查消息状态和拒绝码合计');
  const hours=new Map();
  for(const row of csv.trim().split(/\r?\n/).slice(1)){
    const [hour,pct,n]=row.split(',').map(Number);
    if(row.split(',').length!==3||!Number.isInteger(hour)||hour<0||hour>23||
       !positive(n)||!(pct>=0&&pct<=100)||hours.has(hour))throw Error('小时数据异常');
    hours.set(hour,{n,pct});
  }
  function combine(ids){
    const items=ids.map(i=>hours.get(i));
    const n=total(items.map(r=>r.n));
    return {n,pct:total(items.map(r=>r.n*r.pct))/n};
  }
  const covered=combine([...hours.keys()]);
  if(hours.size!==13||covered.n>accepted)throw Error('缺少小时分组或总量异常');
  const early=combine([12,13,14,15]),trimmed=combine([12,13,15]),late=combine([17,18]);
  const round=n=>Number(n.toFixed(2));
  const rate=(x,y)=>round(100*x/y);
  const show=x=>[x.n,round(x.pct)];
  return {unclassified:recorded-accepted-refused,deliveryAccepted:rate(delivered,accepted),
    deliveryKnown:rate(delivered,accepted+refused),readAccepted:rate(read,accepted),
    readDelivered:rate(read,delivered),topTwo:rate(total(counts.sort((a,b)=>b-a).slice(0,2)),refused),
    billingOrLock:rate(byError['131042']+byError['131031'],refused),
    coverage:rate(covered.n,accepted),early:show(early),late:show(late),without14:show(trimmed),
    gap:round(late.pct-early.pct),gapWithout14:round(late.pct-trimmed.pct)};
}
console.log(JSON.stringify(analyze(sample,csv),null,2));

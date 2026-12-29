import {readFileSync} from 'node:fs';
const [volume='1000',target='5',version='2027-01']=process.argv.slice(2);
if(!['2026-10','2027-01'].includes(version)) throw Error('价表版本须为 2026-10 或 2027-01');
const csv=readFileSync(`data/whatsapp-marketing-${version}.csv`,'utf8');
if(!/^[1-9]\d{0,8}$/.test(volume)||!/^\d{1,7}(\.\d{1,2})?$/.test(target)||Number(target)<=0) throw Error('需要正整数送达量和正数美元目标，最多两位小数');
const cents=Math.round(Number(target)*100);
const rows=csv.trim().split(/\r?\n/).slice(1);
if(rows.length!==12) throw Error('Expected 12 markets');
console.log('market,deliveries,fee_usd,min_leads');
for(const line of rows){
  const [market,,rate,cost,...goals]=line.split(',');
  const unit=Math.round(Number(rate)*10000);
  const leads=(n,c)=>Math.ceil(n*unit/(100*c));
  if(!(unit>0)||goals.length!==3||Number(cost)!==unit/10||[300,500,1000].some((c,i)=>leads(1000,c)!==Number(goals[i]))) throw Error(market);
  const count=leads(Number(volume),cents);
  console.log([market,volume,(unit*Number(volume)/10000).toFixed(4),count>Number(volume)?'unreachable':count].join(','));
}

import { readFileSync } from 'node:fs';

const headers={
  campaign:'month,industry,market,business_key,campaign_key,sent,delivered,billable,replied,qualified,fee_usd,channel_usd,software_usd',
  ai:'month,industry,market,business_key,total,ai_first,confirmed_only,handoff,silent,other,reopened_confirmed_24h'
};
function summarize(kind,csv){
  const campaign=kind==='campaign', start=campaign?5:4;
  const [header,...lines]=csv.replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/);
  if(!Object.hasOwn(headers,kind)||headers[kind]!==header||!lines.length)throw Error('检查类型、列名和数据行');
  const seen=new Set(),groups=new Map();
  function add(a,b){return b.map((x,i)=>x===null||a[i]===null?null:(a[i]??0)+x)}
  for(const [ix,line] of lines.entries()){
    const cells=line.split(',').map(x=>x.trim()),[month,industry,market,biz]=cells;
    const fail=()=>{throw Error('第 '+(ix+2)+' 行字段、计数关系或唯一键异常')};
    if(cells.length!==header.split(',').length||cells.slice(0,start).some(x=>!x)||line.includes('"')||!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))fail();
    const key=JSON.stringify(campaign?[biz,cells[4],market]:[month,biz,market]);
    if(seen.has(key))fail();
    seen.add(key);
    const nums=cells.slice(start).map((x,i)=>{
      if(campaign&&i>=6&&x==='')return null;
      if(!(campaign&&i>=5?/^\d+(\.\d+)?$/:/^\d+$/).test(x)||Number(x)>1e12)fail();
      return Number(x);
    });
    const [a,b,c,d,e,h,j]=nums;
    if(!a||b>a||c>b||(campaign?(d>b||e>d):(c+d+e+h!==b||j>c)))fail();
    const group=JSON.stringify([month,industry,market]);
    if(!groups.has(group))groups.set(group,{companies:new Map(),n:0,zero:0});
    const g=groups.get(group);g.n++;
    if(campaign&&e===0)g.zero++;
    g.companies.set(biz,add(g.companies.get(biz)||[],nums));
  }
  const ratio=(x,y)=>y?x/y:null;
  const metrics=([a,b,c,d,e,h,j,k])=>campaign?
    {delivery:ratio(b,a),reply:ratio(d,b),qualified:ratio(e,b),reply_to_qualified:ratio(e,d),
     message_usd_per_lead:ratio(h,e),allocated_usd_per_lead:j===null||k===null?null:ratio(h+j+k,e)}:
    {coverage:ratio(b,a),confirmed:ratio(c,b),handoff:ratio(d,b),silent:ratio(e,b),
     stable_among_ai:ratio(c-j,b),stable_among_all:ratio(c-j,a)};
  const round=x=>x===null?null:Number(x.toFixed(6));
  return [...groups].map(([key,g])=>{
    const values=[...g.companies.values()],pooled=metrics(values.reduce(add,[]));
    const result={group:JSON.parse(key),businesses:values.length,rows:g.n};
    if(campaign)result.zero_lead_rows=g.zero;
    for(const [name,value] of Object.entries(pooled)){
      const v=values.map(x=>metrics(x)[name]).filter(x=>x!==null).sort((a,b)=>a-b);
      const q=p=>{
        if(!v.length)return null;
        const i=(v.length-1)*p,l=Math.floor(i);
        return round(v[l]+(v[Math.ceil(i)]-v[l])*(i-l));
      };
      result[name]={pooled:round(value),valid:v.length,p25:q(.25),median:q(.5),p75:q(.75)};
    }
    return result;
  });
}
const [kind,path]=process.argv.slice(2);
if(!path)throw Error('node tools/study.mjs campaign|ai FILE');
console.log(JSON.stringify(summarize(kind,readFileSync(path==='-'?0:path,'utf8')),null,2));

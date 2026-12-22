// One currency (USD), one market and one message category per estimate.
export function estimate(x) {
  const counts = ['sent','inbound','billable','numbers','seats','included'];
  for (const k of [...counts,'rate','fx','plan','extra','other','chatApp']) {
    if (!Number.isFinite(x[k]) || x[k]<0 || x[k]>1e10 || (counts.includes(k) && !Number.isInteger(x[k]))) throw Error('检查输入 '+k);
  }
  if (!x.numbers || !x.seats || !x.fx || x.billable>x.sent) throw Error('号码、坐席和汇率须大于零，计费送达不能超过发出');
  const meta=x.billable*x.rate, software=x.plan+Math.max(0,x.seats-x.included)*x.extra;
  const license=49*x.numbers*x.fx, tie=Math.round(license/0.005*1e6)/1e6;
  const fees={SaleSmartly:0,ChatApp:x.chatApp,Twilio:(x.sent+x.inbound)*0.005,'360dialog':license};
  const money=n=>Math.round((n+1e-9)*100)/100;
  return {meta:money(meta),software:money(software),tie,
    rows:Object.entries(fees).map(([name,fee])=>{
      const total=fee+meta+software+x.other;
      return {name,fee:money(fee),month:money(total),year:money(12*total)};
    })};
}

// One sender, one campaign purpose. This only produces review decisions.
export function clean(csv) {
  const [header,...lines]=csv.replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/);
  if(header!=='id,phone,consent,owner' || !lines.length) throw Error('需要 id,phone,consent,owner 和数据行');
  const groups=new Map(), results=[], ids=new Set();
  for(const line of lines){
    const cols=line.split(',').map(s=>s.trim());
    const [id,raw,consent,owner]=cols;
    if(cols.length!==4 || !/^[\w-]+$/.test(id) || ids.has(id) || line.includes('"')) throw Error('列数、引号或重复 ID 异常');
    ids.add(id);
    const phone=raw.replace(/[ ()-]/g,'');
    if(!/^\+[1-9]\d{7,14}$/.test(phone)){
      results.push({ids:[id],reason:'format',block:consent==='no'}); continue;
    }
    if(!groups.has(phone)) groups.set(phone,[]);
    groups.get(phone).push({id,consent,owner});
  }
  for(const [phone,rows] of groups){
    const reason=rows.some(r=>r.consent==='no')?'opt-out':
      phone.startsWith('+86')?'channel-review':
      rows.some(r=>r.consent!=='yes')?'consent-review':
      rows.some(r=>!r.owner)||new Set(rows.map(r=>r.owner)).size>1?'owner-review':'candidate';
    results.push({ids:rows.map(r=>r.id),reason});
  }
  return {input:lines.length,hold:results.some(r=>r.block),candidates:results.filter(r=>r.reason==='candidate').length,results};
}

// Synthetic contract. Sequence belongs to a particular account/contact.
export function replay(events){
  const seen=new Map(), contacts=new Map(), messages=new Set();
  let duplicates=0,stale=0;
  for(const e of events){
    const {account,contact,id,seq,owner,message}=e;
    if(![account,contact,id,owner,message].every(v=>typeof v==='string' && v.trim()) || !Number.isSafeInteger(seq)||seq<1) throw Error('事件字段异常');
    const key=JSON.stringify([account,contact]), eid=JSON.stringify([account,id]);
    const body=JSON.stringify([contact,seq,owner,message]);
    if(seen.has(eid)){
      if(seen.get(eid)!==body) throw Error('事件 ID 冲突');
      duplicates++;continue;
    }
    seen.set(eid,body);
    messages.add(JSON.stringify([account,contact,message]));
    const old=contacts.get(key);
    if(old && old.seq===seq && old.owner!==owner) throw Error('负责人版本冲突');
    if(!old || seq>old.seq) contacts.set(key,{account,contact,seq,owner});
    else if(seq<old.seq) stale++;
  }
  return {duplicates,stale,messages:messages.size,contacts:[...contacts.values()]};
}

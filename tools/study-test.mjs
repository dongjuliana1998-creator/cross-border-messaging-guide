import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {strict as assert} from 'node:assert';
const read=p=>readFileSync(p,'utf8');
const run=(k,csv)=>JSON.parse(execFileSync(process.execPath,['tools/study.mjs',k,'-'],{input:csv,encoding:'utf8',stdio:['pipe','pipe','pipe']}));
const c=read('examples/campaign-demo.csv'),a=read('examples/ai-demo.csv');
for(const [k,v] of [['campaign',c],['ai',a]]){
  assert.deepEqual(run(k,v),JSON.parse(read('examples/'+k+'-summary.json')));
  assert.throws(()=>run(k,v.trimEnd()+'\n'+v.split('\n')[1]));
}
assert.equal(run('campaign',c.replace('7.74,0,10','7.74,,10'))[0].allocated_usd_per_lead.pooled,null);
assert.equal(run('campaign',c)[0].message_usd_per_lead.pooled,3.44);
assert.equal(run('campaign',c)[0].zero_lead_rows,1);
assert.throws(()=>run('campaign',c.replace('90,90,18','90,90,91')));
assert.throws(()=>run('ai',a.replace('330,150','330,151')));
assert.throws(()=>run('ai',a.replace('90,30,30','90,30,331')));
assert.equal(run('ai',a.replace('600,330,150,90,30,30','0,0,0,0,0,0'))[0].confirmed.valid,1);
console.log('11 study checks passed');

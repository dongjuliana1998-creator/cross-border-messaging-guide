import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const read=p=>readFileSync(p,'utf8').replaceAll('\r','');
const rows=s=>s.trim().split('\n').slice(1).map(line=>line.split(','));
const html=read('tools/whatsapp-cost.html');
const presets=JSON.parse(html.split('const rates=')[1].split(';')[0]);
const study=read('research/whatsapp-api/market-benchmark/index.md');
const changes=rows(read('data/whatsapp-rates-2027-01.csv'));
assert.equal(changes.length,14);
assert.equal(presets.length,23);
for(const [id,zh,category,oldRate,newRate,delta] of changes){
  assert.equal(Math.round((newRate-oldRate)*10000),Number(delta),id);
  assert.deepEqual(presets.find(r=>r[0]===zh && r[1]===category),[zh,category,oldRate,newRate]);
}
for(const [version,index] of [['2026-10',2],['2027-01',3]]){
  const markets=rows(read('data/whatsapp-marketing-'+version+'.csv'));
  const output=rows(execFileSync(process.execPath,['tools/benchmark.mjs','1000','5',version],{encoding:'utf8'}));
  assert.equal(new Set(markets.map(r=>r[0])).size,12);
  for(const [i,row] of markets.entries()){
    const [id,zh,rate,cost,,leads]=row;
    assert.equal(presets.find(r=>r[0]===zh && r[1]==='营销')[index],rate);
    assert.deepEqual(output[i],[id,'1000',Number(cost).toFixed(4),leads]);
    if(index===3) assert.ok(study.includes('| '+row.slice(1).join(' | ')+' |'),id);
  }
}
console.log('Both rate cards, article tables and offline presets agree');

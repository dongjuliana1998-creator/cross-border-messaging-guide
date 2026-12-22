import {readFileSync} from 'node:fs';
import {estimate,clean,replay} from './model.mjs';
const read=p=>readFileSync(p,'utf8').replace(/\r\n/g,'\n');
const json=p=>JSON.parse(read('examples/'+p+'.json'));
let passed=0;
function check(value){if(!value)throw Error('Failed test '+(passed+1)); passed++}
function rejects(fn){try{fn()}catch{ return true }return false}
const x=json('cost'),ev=json('events'),csv=read('examples/leads.csv');
for(const [fn,v,k] of [[estimate,x,'estimate'],[clean,csv,'clean'],[replay,ev,'replay']]){
 check(JSON.stringify(fn(v))===JSON.stringify(json(k+'.expected')));
}
check(estimate({...x,numbers:2}).tie===21560);
check(estimate({...x,inbound:780}).rows[2].fee===53.9);
check(rejects(()=>estimate({...x,seats:1.5})));
check(rejects(()=>estimate({...x,billable:10001})));
check(clean(csv+'L11,invalid,no,Z').hold);
check(clean(csv.replace('0107','0101')).candidates===1);
check(clean(csv.replace('+12025550107','+8610000000000')).candidates===1);
check(rejects(()=>clean(csv+csv)));
check(rejects(()=>replay([...ev,{...ev[0],owner:'Y'}])));
check(replay([...ev].reverse()).contacts.find(c=>c.account==='a').owner==='B');
check(read('tools/whatsapp-cost.html').includes(read('tools/model.mjs').split('// One sender')[0].replace('export ','')));
console.log(passed+' checks passed');

import {readFileSync} from 'node:fs';
import {estimate,clean,replay} from './model.mjs';
const [action,path]=process.argv.slice(2);
if(!path||!['estimate','clean','replay'].includes(action)) throw Error('node tools/run.mjs estimate|clean|replay FILE');
const input=readFileSync(path,'utf8').replace(/^\uFEFF/,'');
console.log(JSON.stringify(action==='clean'?clean(input):action==='estimate'?estimate(JSON.parse(input)):replay(JSON.parse(input)),null,2));

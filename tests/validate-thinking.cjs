const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const data=vm.runInNewContext(read('lesson.js')+'\n'+read('thinking-data.js')+'\n'+read('thinking.js')+';({lessons,thinkingLessons,thinkingSpeech})');
assert.equal(data.lessons.length,30);
assert.equal(data.thinkingLessons.length,26);
assert.equal(data.thinkingLessons.reduce((n,l)=>n+l.questionPool.length,0),231);
const multiplication=data.thinkingLessons.find(l=>l.rhyme==='thinking-multiply');
assert.equal(multiplication.questionPool.length,7);
assert.equal(new Set(multiplication.questionPool.map(q=>q.answer)).size,7);
const sudoku=data.thinkingLessons.find(l=>l.rhyme==='thinking-sudoku');
assert.equal(sudoku.questionPool.map(q=>q.model.holes.length).join(','),'5,5,6,6,7,8,9');
for(const name of ['thinking-arithmetic-30','thinking-codes-advanced']){
 const level=data.thinkingLessons.find(l=>l.rhyme===name);assert.equal(level.questionPool.length,7);
 for(const q of level.questionPool){assert(Number(q.answer)>=0&&Number(q.answer)<30);if(q.model.kind==='chain'){let n=q.model.values[0];q.model.values.slice(1).forEach((v,i)=>{n=q.model.ops[i]==='+'?n+v:n-v;assert(n>=0&&n<30)});}}
}
const topView=data.thinkingLessons.find(l=>l.rhyme==='thinking-top-view');assert.equal(topView.questionPool.length,7);assert.equal(topView.questionPool.map(q=>q.model.colors.length).join(','),'2,3,3,4,4,5,5');
const ids=new Set();
for(const lesson of data.thinkingLessons)for(const q of lesson.questionPool){
 assert(!ids.has(q.id),q.id);ids.add(q.id);
 assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length,q.id);
 assert.equal(q.options.filter(o=>o.text===q.answer).length,1,q.id);
 const m=q.model;
 if(q.skill==='multiplication'){
  assert.equal(m.kind,'multiplication-groups',q.id);
  assert.equal(Number(q.answer),Array(m.groups).fill(m.perGroup).reduce((total,count)=>total+count,0),q.id);
  assert(m.groups>=2&&m.groups<=4&&m.perGroup>=2&&m.perGroup<=5,q.id);
  assert(q.options.every(o=>o.visual.n===Number(o.text)),q.id);
 }
 if(q.skill==='odd-detail'){
  const signatures=q.options.map(option=>JSON.stringify(option.visual));
  const unique=q.options.filter((option,index)=>signatures.filter(value=>value===signatures[index]).length===1);
  assert.equal(unique.length,1,q.id);
  assert.equal(unique[0].text,q.answer,q.id);
  const common=q.options.find(option=>option!==unique[0]).visual;
  assert.equal(['color','bow','dots'].filter(key=>common[key]!==unique[0].visual[key]).length,1,q.id);
 }
 if(q.skill==='reflection'){
  const reflected=m.rows.map(row=>[...row].reverse().join('')).join('/');
  assert.equal(new Set(q.options.map(option=>option.visual.rows.join('/'))).size,3,q.id);
  assert.equal(q.options.find(option=>option.text===q.answer).visual.rows.join('/'),reflected,q.id);
 }
 if(q.skill==='equal-groups'){
  assert.equal(m.groups.reduce((sum,value)=>sum+value,0),m.rightPart+Number(q.answer),q.id);
 }
 if(m?.kind==='one-detail'){const differences=q.options.map(o=>['color','bow','dots'].filter(k=>o.visual[k]!==m.target[k]).length);assert.equal([...differences].sort().join(','),'1,2,3',q.id);assert.equal(differences[q.options.findIndex(o=>o.text===q.answer)],1,q.id);assert(q.options.every(o=>o.visual.object===m.object));}
 if(q.skill==='top-view'){assert(m.colors.length>=2&&m.colors.length<=5);assert.equal(new Set(m.colors).size,m.colors.length);assert.equal(q.options.find(o=>o.text===q.answer).visual.colors.join(','),m.colors.join(','));assert.equal(new Set(q.options.map(o=>o.visual.colors.join(','))).size,q.options.length);for(const o of q.options)assert.equal([...o.visual.colors].sort().join(','),[...m.colors].sort().join(','));}
 if(m?.kind==='chain'){
  const answer=m.values.slice(1).reduce((n,v,i)=>m.ops[i]==='+'?n+v:n-v,m.values[0]);
  assert.equal(String(answer),q.answer,q.id);
 }
 if(m?.kind==='equation'){
  const v=m.values.map(n=>n===null?Number(q.answer):n);
  assert.equal(m.ops[0]==='+'?v[0]+v[1]:v[0]-v[1],v[2],q.id);
 }
 if(m?.kind==='code'){
  const answer=m.terms.slice(1).reduce((n,idx,step)=>{const sym=m.ops?m.ops[step]:m.op;return sym==='+'?n+m.values[idx]:n-m.values[idx];},m.values[m.terms[0]]);
  assert.equal(String(answer),q.answer,q.id);
 }
 if(m?.kind==='number-story'){const expected=m.family.startsWith('hidden')?m.total-m.visible:m.total-m.removed+m.added;const right=q.options.find(o=>o.text===q.answer);assert.equal(right.visual.count,expected,q.id);assert(q.options.every(o=>o.visual.count>0&&o.visual.item===m.item));assert.equal(new Set(q.options.map(o=>o.visual.count)).size,3,q.id);}
 if(m?.kind==='swap-task'){
  const expected=[...m.initial];for(const [a,b]of m.swaps){const x=expected.indexOf(a),y=expected.indexOf(b);assert(x>=0&&y>=0);[expected[x],expected[y]]=[expected[y],expected[x]];}
  assert.equal(q.options.find(o=>o.text===q.answer).visual.items.join(','),expected.join(','),q.id);
  assert.equal(new Set(q.options.map(o=>o.visual.items.join(','))).size,3,q.id);
 }
 if(m?.kind==='change-task'){
  const expected={...m.initial};for(const change of m.changes)expected[change.property]=change.value;
  assert.equal(JSON.stringify(q.options.find(o=>o.text===q.answer).visual),JSON.stringify(expected),q.id);
  assert.equal(new Set(q.options.map(o=>JSON.stringify(o.visual))).size,3,q.id);
 }
 if(m?.kind!=='sudoku')continue;
 assert.equal(m.solution.length,25);
 assert(m.holes.length>=5&&m.holes.length<=9);
 assert.equal(new Set(m.holes).size,m.holes.length);
 for(let r=0;r<5;r++){
  assert.equal(new Set(m.solution.slice(r*5,r*5+5)).size,5);
  assert.equal(new Set(m.solution.filter((_,i)=>i%5===r)).size,5);
 }
 const board=m.solution.map((n,i)=>m.holes.includes(i)?null:n);let solutions=0;
 function solve(){
  if(solutions>1)return;
  let index=-1,candidates=[];
  for(let i=0;i<25;i++){
   if(board[i]!==null)continue;
   const choices=[0,1,2,3,4].filter(n=>!board.some((v,j)=>v===n&&(Math.floor(j/5)===Math.floor(i/5)||j%5===i%5)));
   if(!choices.length)return;
   if(index<0||choices.length<candidates.length){index=i;candidates=choices;}
  }
  if(index<0){solutions++;return;}
  for(const n of candidates){board[index]=n;solve();board[index]=null;}
 }
 solve();assert.equal(solutions,1,q.id+' unique solution');
 const reasoning=m.solution.map((n,i)=>m.holes.includes(i)?null:n);let progress=true;
 while(progress){progress=false;for(let i=0;i<25;i++)if(reasoning[i]===null){const candidates=[0,1,2,3,4].filter(n=>!reasoning.some((v,j)=>v===n&&(Math.floor(j/5)===Math.floor(i/5)||j%5===i%5)));if(candidates.length===1){reasoning[i]=candidates[0];progress=true;}}}
 assert(reasoning.every(n=>n!==null),q.id+' requires guessing');
}
for(const region of ['bac','nam']){
 const manifest=JSON.parse(read('audio/thinking/'+region+'/voice-manifest.json'));
 for(const text of data.thinkingSpeech){
  const clip=manifest.clips.find(c=>c.text===text);assert(clip,region+': '+text);
  const raw=fs.readFileSync(path.join(root,'audio/thinking',region,clip.file));
  assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),clip.sha256,clip.file);
  assert(clip.seconds>0&&clip.seconds<25);
 }
}
console.log('PASS 231 questions, arithmetic, multiplication, 7 uniquely solvable Sudoku boards and both voice manifests');

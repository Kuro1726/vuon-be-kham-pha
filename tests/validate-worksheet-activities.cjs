'use strict';
const fs=require('fs'),vm=require('vm'),a=require('node:assert/strict');
const source=fs.readFileSync('lesson.js','utf8')+'\n'+fs.readFileSync('thinking-data.js','utf8')+'\n'+fs.readFileSync('thinking.js','utf8');
const data=vm.runInNewContext(source+';({pieceFitPool,cubeCountPool,wordJoinPool,wordLessons,thinkingLessons,thinkingSpeech})');
function normalize(cells){const minX=Math.min(...cells.map(c=>c[0])),minY=Math.min(...cells.map(c=>c[1]));return cells.map(([x,y])=>[x-minX,y-minY]);}
function rotations(cells){const r=[];for(let n=0;n<4;n++)r.push(normalize(cells.map(([x,y])=>n===0?[x,y]:n===1?[y,-x]:n===2?[-x,-y]:[-y,x])));return r;}
// Independent exact cover with cell bitmasks, rather than the runtime complement matcher.
function canTile(target,pieces){const points=target.map(c=>c.join(',')),full=(1<<points.length)-1;const placements=pieces.map(piece=>{
 const masks=new Set();for(const form of rotations(piece))for(let dy=-4;dy<=5;dy++)for(let dx=-4;dx<=5;dx++){
  let mask=0,valid=true;for(const [x,y]of form){const index=points.indexOf([x+dx,y+dy].join(','));if(index<0){valid=false;break;}mask|=1<<index;}if(valid)masks.add(mask);
 }return [...masks];});return placements[0].some(x=>placements[1].some(y=>(x&y)===0&&(x|y)===full));}
function connected(cells){const todo=[cells[0]],found=new Set();while(todo.length){const [x,y]=todo.pop(),key=[x,y].join(',');if(found.has(key))continue;found.add(key);for(const c of cells)if(Math.abs(c[0]-x)+Math.abs(c[1]-y)===1)todo.push(c);}return found.size===cells.length;}
a.equal(data.pieceFitPool.length,7);a.equal(data.cubeCountPool.length,7);a.equal(data.wordJoinPool.length,8);
for(const q of data.pieceFitPool){a(connected(q.model.cells));const valid=q.options.filter(o=>canTile(q.model.cells,o.visual.pieces));a.equal(valid.length,1,q.id);a.equal(valid[0].text,q.answer);for(const o of q.options){a.equal(o.visual.pieces.flat().length,q.model.cells.length);o.visual.pieces.forEach(p=>a(connected(p)));}}
for(const q of data.cubeCountPool){const h=q.model.heights;a.equal(h.flat().reduce((s,n)=>s+n,0),Number(q.answer));for(let y=0;y<h.length;y++)for(let x=0;x<h[y].length;x++){a(Number.isInteger(h[y][x])&&h[y][x]>=1&&h[y][x]<=4);if(x)a(h[y][x]<=h[y][x-1]);if(y)a(h[y][x]<=h[y-1][x]);}a.equal(q.options.filter(o=>o.text===q.answer).length,1);}
const art=fs.readFileSync('assets/garden-art.svg','utf8');for(const q of data.wordJoinPool){a.equal(q.model.full,q.model.prefix+' '+q.answer);a(art.includes('id="'+q.model.picture+'"'));a(data.thinkingSpeech.has(q.model.full));a.equal(q.options.filter(o=>o.text===q.answer).length,1);}
a.equal(data.wordJoinPool.slice(0,4).map(q=>q.model.full).join('|'),'đu đủ|kệ gỗ|hồ cá|lá cờ');a.equal(data.thinkingLessons.length,25);a.equal(data.wordLessons.length,2);
console.log('PASS independent exact-cover proof for 7 piece tasks (one valid pair, equal areas, rotations only), 7 supported monotone cube stacks, 8 word contexts and their artwork/voice inventory.');

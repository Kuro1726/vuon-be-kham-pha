function thinkingSvg(tag,attributes={},text){const node=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [key,value]of Object.entries(attributes))node.setAttribute(key,String(value));if(text!==undefined)node.textContent=text;return node;}
function thinkingShape(v,cx=120,cy=90,size=47){const fill=thinkingPalette[v.color]||thinkingPalette.blue,s=size*(v.scale||1),attrs={fill,stroke:'#66705b','stroke-width':2};if(v.shape==='square')return thinkingSvg('rect',{x:cx-s,y:cy-s,width:s*2,height:s*2,rx:9,...attrs});if(v.shape==='diamond')return thinkingSvg('polygon',{points:`${cx},${cy-s} ${cx+s},${cy} ${cx},${cy+s} ${cx-s},${cy}`,...attrs});if(v.shape==='triangle')return thinkingSvg('polygon',{points:`${cx},${cy-s} ${cx+s},${cy+s} ${cx-s},${cy+s}`,...attrs});if(v.shape==='star'){let points='';for(let i=0;i<10;i++){const r=i%2?s*.46:s,a=-Math.PI/2+i*Math.PI/5;points+=`${cx+Math.cos(a)*r},${cy+Math.sin(a)*r} `;}return thinkingSvg('polygon',{points,...attrs});}return thinkingSvg('circle',{cx,cy,r:s,...attrs});}
const DIAGRAM_DRAWERS={
 shape:(svg,v)=>svg.append(thinkingShape(v)),
 ticket:(svg,v)=>{const fill=thinkingPalette[v.color];svg.append(v.cut?thinkingSvg('path',{d:'M45 20H165L195 50V160H45Z',fill,stroke:'#66705b','stroke-width':3}):thinkingSvg('rect',{x:45,y:20,width:150,height:140,rx:6,fill,stroke:'#66705b','stroke-width':3}));for(let i=0;i<v.dots;i++)svg.append(thinkingSvg('circle',{cx:120,cy:90+(i-(v.dots-1)/2)*40,r:12,fill:'#fffaf0'}));},
 arrangement:(svg,v)=>v.items.forEach(item=>svg.append(thinkingShape(item,item.x,item.y,25))),
 arrow:(svg,v)=>svg.append(thinkingSvg('path',{d:'M120 23 174 83H140V157H100V83H66Z',fill:thinkingPalette.blue,stroke:'#66705b','stroke-width':2,transform:`rotate(${v.angle} 120 90)`})),
 tower:(svg,v)=>v.colors.forEach((color,i)=>{const width=178-i*(v.colors.length>4?35:45);svg.append(thinkingSvg('rect',{x:120-width/2,y:139-i*25,width,height:25,rx:9,fill:thinkingPalette[color],stroke:'#71805a','stroke-width':2}),thinkingSvg('ellipse',{cx:120,cy:139-i*25,rx:width/2,ry:13,fill:thinkingPalette[color],stroke:'#71805a','stroke-width':2}));}),
 rings:(svg,v)=>v.colors.forEach((color,i)=>svg.append(thinkingSvg('circle',{cx:120,cy:90,r:75-i*(65/v.colors.length),fill:thinkingPalette[color],stroke:'#fff5db','stroke-width':3}))),
 position:(svg,v)=>{svg.append(thinkingShape({shape:'square',color:'blue'},120,100,30));const [x,y]=v.where==='above'?[120,35]:v.where==='below'?[120,156]:[50,100];svg.append(thinkingShape({shape:'star',color:'yellow'},x,y,24));},
 number:(svg,v)=>{
  if(v.n>9){
   svg.append(thinkingSvg('text',{x:120,y:68,'text-anchor':'middle','font-size':v.large?80:60,'font-weight':900,fill:'#65472f'},v.n));
   const tens=Math.floor(v.n/10),ones=v.n%10,compact=tens>2;
   for(let t=0;t<tens;t++){const x=compact?18+t*17:40+t*46,w=compact?13:30;svg.append(thinkingSvg('rect',{x:x-w/2,y:89,width:w,height:76,rx:compact?4:6,fill:'#e2efd5',stroke:'#7b9b5d'}));for(let d=0;d<10;d++)svg.append(thinkingShape({shape:'circle',color:'green'},x-(compact?3:6)+(d%2)*(compact?6:12),97+Math.floor(d/2)*14,compact?2.5:4));}
   for(let d=0;d<ones;d++)svg.append(thinkingShape({shape:'circle',color:'blue'},(compact?180:150)+(d%3)*(compact?16:19),99+Math.floor(d/3)*24,compact?5:6));
   return;
  }
  svg.append(thinkingSvg('text',{x:120,y:v.large?80:63,'text-anchor':'middle','font-size':v.large?96:50,'font-weight':900,fill:'#65472f'},v.n));
  DIAGRAM_DRAWERS.tokens(svg,{...v,kind:'number'});
 },
 tokens:(svg,v)=>{for(let i=0;i<v.n;i++){const cols=Math.min(v.n,3),x=120+(i%cols-(cols-1)/2)*(v.kind==='number'?25:48),y=(v.kind==='number'?102:58)+Math.floor(i/cols)*(v.kind==='number'?23:48);svg.append(thinkingShape({shape:v.shape||'circle',color:v.color||'blue'},x,y,v.kind==='number'?8:17));}}
};
function thinkingDiagram(v){const svg=thinkingSvg('svg',{viewBox:v.zoom?(v.kind==='rings'?'38 8 164 164':'20 10 200 165'):'0 0 240 180','aria-hidden':'true'});DIAGRAM_DRAWERS[v.kind]?.(svg,v);return svg;}
function thinkingCountGroup(n,key,removed=0){const group=element('span','thinking-token-row');turn.counted??=new Map();for(let i=0;i<n;i++){const crossed=i>=n-removed,id=`${key}-${i}`,button=element('button',`thinking-count-token${crossed?' removed':''}`);button.type='button';button.disabled=crossed;button.setAttribute('aria-label',crossed?'Hình đã bớt đi':'Chạm hình để đếm');const art=thinkingSvg('svg',{viewBox:'0 0 50 50','aria-hidden':'true'});art.append(thinkingShape({shape:'circle',color:crossed?'red':'blue'},25,25,19));if(crossed)art.append(thinkingSvg('path',{d:'M8 8 42 42M42 8 8 42',stroke:'#a44f42','stroke-width':4,'stroke-linecap':'round'}));button.append(art);const badge=element('span','count-badge');if(turn.counted.has(id)){badge.textContent=turn.counted.get(id);button.classList.add('counted');}button.append(badge);button.addEventListener('click',()=>{if(!turn.counted.has(id))turn.counted.set(id,turn.counted.size+1);const value=turn.counted.get(id);badge.textContent=value;button.classList.add('counted');saveTurnDraft();trackPlay(`Đếm hình ${value}`);playLines([thinkingCountLines[value-1]],0,button);});group.append(button);}return group;}
function thinkingVisual(v,interactive=false){const box=element('span','thinking-visual');box.setAttribute('aria-hidden','true');if(!v)return box;
 if(v.kind==='multiplication-groups')return multiplicationVisual(v);
 if(v.kind==='reflection-grid'||v.kind==='equal-groups'){box.append(extraThinkingDiagram(v));return box;}
 if(['compare-ops','compare-sign'].includes(v.kind))return compareOpsVisual(v);
 if(['pattern-patch','patch-grid'].includes(v.kind))return patternPatchVisual(v);
 if(['water-reflection','water-object'].includes(v.kind))return waterReflectionVisual(v);
 if(v.kind==='number-sequence')return numberSequenceVisual(v);
 if(['shadow-object','shadow-silhouette'].includes(v.kind))return shadowMatchVisual(v);
 if(['path-grid','path-arrows'].includes(v.kind))return pathGridVisual(v);
 if(['piece-target','piece-pair','cube-stack'].includes(v.kind))return worksheetVisual(v);
 if(['one-detail','accessory'].includes(v.kind))return oneDetailVisual(v);
 if(['number-story','story-count'].includes(v.kind))return numberStoryVisual(v);
 if(['order-row','swap-task','change-task','flag','robot'].includes(v.kind))return twoStepVisual(v);
 if(v.kind==='sprite'||v.kind==='event'){box.classList.add(v.kind==='sprite'?'thinking-sprite':'thinking-event');const cols=v.kind==='sprite'?4:3,rows=v.kind==='sprite'?3:1;box.style.backgroundPosition=`${(v.index%cols)/(cols-1)*100}% ${rows===1?0:Math.floor(v.index/cols)/(rows-1)*100}%`;return box;}
 if(['shape','tokens','number','tower','rings','position','arrangement','arrow','ticket'].includes(v.kind)){box.append(thinkingDiagram(v));return box;}
 if(v.kind==='matrix'||v.kind==='sequence'){box.classList.add(v.kind==='matrix'?'thinking-matrix':'thinking-sequence');if(v.kind==='sequence'&&v.items.length>4)box.classList.add('thinking-sequence-long');for(const cell of v.cells||v.items){const slot=element('span','thinking-cell');if(cell)slot.append(thinkingVisual(cell));else slot.append(element('span','thinking-question-mark','?'));box.append(slot);}return box;}
 if(v.kind==='addition'||v.kind==='subtract'){box.classList.add('thinking-operation');if(interactive){box.removeAttribute('aria-hidden');if(v.kind==='addition')box.append(thinkingCountGroup(v.left,'left'),element('span','thinking-op','+'),thinkingCountGroup(v.right,'right'));else box.append(thinkingCountGroup(v.left,'all',v.right));}else{box.append(thinkingVisual(tokens(v.left)),element('span','thinking-op',v.kind==='addition'?'+':'−'),thinkingVisual(tokens(v.right,'circle','red')));}return box;}
 if(v.kind==='chain'||v.kind==='equation'){box.classList.add('thinking-equation');const equation=element('span','thinking-equation-line');v.values.forEach((n,i)=>{if(i)equation.append(element('span','thinking-op',v.ops[i-1]));equation.append(n===null?element('span','thinking-question-mark','?'):thinkingVisual({kind:'number',n,large:true}));});if(v.kind==='chain')equation.append(element('span','thinking-op','='),element('span','thinking-question-mark','?'));box.append(equation);if(v.kind==='chain'&&interactive&&!v.grouped){box.removeAttribute('aria-hidden');const addition=v.ops[0]==='+';box.append(thinkingCountGroup(addition?v.total:v.values[0],'all',addition?0:v.values.slice(1).reduce((a,b)=>a+b,0)));}return box;}
 if(v.kind==='code'){box.classList.add('thinking-code');const legend=element('span','thinking-code-key');const shapes=['circle','square','triangle'];const codeShape=i=>{const art=thinkingVisual(shape(shapes[i],['red','blue','green'][i]));art.firstChild.setAttribute('viewBox','58 28 124 124');return art;};const codeDots=n=>{if(n>9)return thinkingVisual({kind:'number',n,large:true});const art=thinkingVisual(tokens(n,'circle','purple'));art.firstChild.setAttribute('viewBox','40 20 160 160');return art;};v.values.forEach((n,i)=>{const item=element('span','thinking-key-item');item.append(codeShape(i),element('span','thinking-equals','='),codeDots(n));legend.append(item);});const expression=element('span','thinking-code-expression');v.terms.forEach((index,i)=>{if(i){const sym=v.ops?v.ops[i-1]:v.op;expression.append(element('span','thinking-op',sym==='+'?'+':'−'));}expression.append(codeShape(index));});expression.append(element('span','thinking-op','='),element('span','thinking-question-mark','?'));box.append(legend,expression);}
 return box;}
function renderThinkingSample(){const {question,finished}=turn;if(question.skill==='sudoku'){ui.sample.replaceChildren();const filled=finished?question.model.holes.length:question.model.holes.filter(i=>turn.sudokuFilled?.[i]!==undefined).length;const status=element('p','sudoku-fill-progress',`Đã điền ${filled}/${question.model.holes.length} ô`);status.setAttribute('role','status');ui.sample.append(status,element('p','sudoku-select-note',finished?'':turn.sudokuCell===null?'Con chọn một ô để điền hoặc sửa nhé.':'Con chọn hình cho ô đang viền xanh nhé.'),renderSudokuGrid(question.model,finished));ui.sample.hidden=false;ui['answer-reveal'].replaceChildren();ui['answer-reveal'].hidden=true;return;}ui.sample.replaceChildren();ui.sample.hidden=finished||!question.model;if(!ui.sample.hidden)ui.sample.append(thinkingVisual(question.model,true));const reveal=ui['answer-reveal'];reveal.replaceChildren();reveal.hidden=!finished;if(finished){const correct=question.options.find(o=>o.text===question.answer);reveal.append(question.skill==='spatial-fit'?pieceFitResult(question):question.skill==='cube-count'?cubeStackVisual(question.model,true):question.skill==='one-detail'?oneDetailResult(question):question.skill==='multiplication'?multiplicationVisual(question.model,true):thinkingVisual(correct.visual));}}
function renderThinkingKeepsakes(){ui.keepsakes.hidden=false;ui.keepsakes.append(element('p','keepsake-caption','Những điều con vừa khám phá'));const bed=element('div','keepsake-bed');for(const q of lesson.questions.slice(0,3)){const button=element('button','keepsake thinking-keepsake');button.type='button';button.setAttribute('aria-label',q.success);button.append(thinkingVisual(q.options.find(o=>o.text===q.answer).visual));button.addEventListener('click',()=>playLines([q.success],0,button));bed.append(button);}ui.keepsakes.append(bed);}
function thinkingIconSvg(draw){const box=element('span','thinking-visual'),art=thinkingSvg('svg',{viewBox:'0 0 160 160','aria-hidden':'true'});draw(art);box.append(art);return box;}
const LESSON_ICONS={
 'thinking-mirror':()=>thinkingVisual(mirrorPool[0].model),
 'thinking-balance':()=>thinkingVisual(balancePool[0].model),
 'thinking-odd-detail':()=>thinkingVisual(spotDifferencePool[0].options[0].visual),
 'thinking-piece-fit':()=>{const icon=element('span','thinking-visual');icon.append(pieceFitResult(pieceFitPool[0]).querySelector('svg'));return icon;},
 'thinking-cube-count':()=>{const icon=element('span','thinking-visual');icon.append(cubeStackVisual({heights:[[2,2],[1,1]]}).querySelector('svg'));return icon;},
 'thinking-one-detail':()=>oneDetailVisual({kind:'accessory',object:'hat',color:'red',bow:true,dots:false}),
 'thinking-observe':()=>thinkingIconSvg(art=>art.append(thinkingSvg('circle',{cx:65,cy:60,r:40,fill:'#e1f2c8',stroke:'#638847','stroke-width':12}),thinkingSvg('path',{d:'M95 92 136 136',stroke:'#986b42','stroke-width':22,'stroke-linecap':'round'}))),
 'thinking-logic':()=>thinkingVisual(rings(['green','red','blue'])),
 'thinking-sudoku':()=>sudokuIcon(),
 'thinking-top-view':()=>thinkingVisual(rings(['green','red','blue','yellow','purple'])),
 'thinking-number-stories':()=>numberStoryVisual({kind:'story-count',item:'strawberry',count:3}),
 'thinking-multiply':()=>thinkingIconSvg(art=>{
  for(const x of [52,108])for(const y of [52,108])art.append(thinkingShape(shape('circle','red'),x,y,20));
 }),
 'thinking-missing-numbers':()=>thinkingIconSvg(art=>art.append(thinkingSvg('rect',{x:25,y:25,width:110,height:110,rx:22,fill:'#e2efd5',stroke:'#638847','stroke-width':10}),thinkingSvg('text',{x:80,y:107,'text-anchor':'middle','font-size':80,'font-weight':900,fill:'#65472f'},'?'))),
 'thinking-codes-20':()=>thinkingVisual(shape('diamond','purple')),
 'thinking-pattern-patch':()=>patternPatchVisual({kind:'patch-grid',rows:[['b','p','r'],['y','g','t']]}),
 'thinking-water-reflection':()=>waterReflectionVisual({kind:'water-reflection',object:'sailboat'}),
 'thinking-compare-ops':()=>compareOpsVisual({kind:'compare-sign',sign:'≷'}),
 'thinking-number-sequence':()=>thinkingVisual({kind:'number',n:24}),
 'thinking-shadow-match':()=>shadowMatchVisual({kind:'shadow-silhouette',item:'duckling',variant:'match'}),
 'thinking-path-grid':()=>pathGridVisual({kind:'path-arrows',dirs:['R','D','R']})
};
function thinkingLessonIcon(entry){
 if(LESSON_ICONS[entry.rhyme])return LESSON_ICONS[entry.rhyme]();
 if(entry.rhyme.startsWith('thinking-arithmetic'))return thinkingVisual({kind:'number',n:entry.rhyme.endsWith('-100')?50:entry.rhyme.endsWith('-30')?20:3});
 return thinkingVisual(shape('star','yellow'));
}

function sudokuIcon(){const box=element('span','thinking-visual'),svg=thinkingSvg('svg',{viewBox:'0 0 130 130','aria-hidden':'true'});for(let i=0;i<25;i++){svg.append(thinkingSvg('rect',{x:3+(i%5)*25,y:3+Math.floor(i/5)*25,width:23,height:23,rx:4,fill:i%3?'#fff5db':'#8bc175',stroke:'#8a7653','stroke-width':1.5}));}box.append(svg);return box;}
function ensureSudokuTurn(){const m=turn.question.model;turn.sudokuFilled??={};if(!m.holes.includes(turn.sudokuCell))turn.sudokuCell=null;}
function sudokuConflicts(model,filled){const conflicts=new Set();for(let line=0;line<5;line++)for(const column of [false,true]){const cells=Array.from({length:5},(_,n)=>column?n*5+line:line*5+n),seen=new Set();let duplicate=false;for(const i of cells){const value=model.holes.includes(i)?filled[i]:model.solution[i];if(value===undefined)continue;if(seen.has(value))duplicate=true;seen.add(value);}if(duplicate)cells.forEach(i=>conflicts.add(i));}return conflicts;}
function renderSudokuGrid(model,finished=false){
 ensureSudokuTurn();const grid=element('div','sudoku-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label','Bảng năm hàng, năm cột. Chọn ô và điền hình không lặp.');
 const conflicts=turn.boardNeedsReview?sudokuConflicts(model,turn.sudokuFilled):new Set();
 for(let i=0;i<25;i++){
  const hole=model.holes.includes(i),value=hole&&!finished?turn.sudokuFilled[i]:model.solution[i],empty=value===undefined;
  const cell=element(hole&&!finished?'button':'span',`sudoku-cell${hole?' sudoku-editable':''}${hole&&i===turn.sudokuCell?' sudoku-current':''}${conflicts.has(i)?' sudoku-conflict':''}${turn.guided&&turn.sudokuCell!==null&&(Math.floor(i/5)===Math.floor(turn.sudokuCell/5)||i%5===turn.sudokuCell%5)?' sudoku-line':''}`);
  cell.dataset.cell=i;cell.setAttribute('aria-label',`Hàng ${Math.floor(i/5)+1}, cột ${i%5+1}: ${empty?'ô trống':sudokuSymbols[value].text}${hole&&!finished?'. Chạm để sửa':''}`);
  if(hole&&!finished){cell.type='button';cell.setAttribute('aria-pressed',String(i===turn.sudokuCell));cell.addEventListener('click',()=>{turn.sudokuCell=i;turn.guided=false;refreshQuestion();saveTurnDraft();ui.sample.querySelector(`[data-cell="${i}"]`)?.focus({preventScroll:true});});}
  if(empty)cell.append(element('span','','?'));else cell.append(thinkingVisual(sudokuSymbols[value].visual));grid.append(cell);
 }
 return grid;
}
function chooseSudoku(option){
 if(turn.voiceLocked||turn.answerLocked)return;
 ensureSudokuTurn();if(turn.sudokuCell===null)return;
 turn.sudokuFilled[turn.sudokuCell]=option.value;turn.guided=false;trackPlay('Điền hình Sudoku');
 const full=turn.question.model.holes.every(i=>turn.sudokuFilled[i]!==undefined);
 if(full&&sudokuConflicts(turn.question.model,turn.sudokuFilled).size===0){checkAnswer(option);return;}
 const firstReview=full&&!turn.boardNeedsReview;if(full)turn.boardNeedsReview=true;
 turn.sudokuCell=null;refreshQuestion();saveTurnDraft();
 if(full){ui.feedback.dataset.kind='retry';ui.feedback.textContent='Có hình lặp ở hàng hoặc cột tô màu. Con chạm ô đã điền để sửa nhé.';if(firstReview){playChildFeedback('retry');playLines([turn.question.hint]);}}
}

function twoStepBow(svg,x,y,size=11){svg.append(thinkingSvg('path',{d:`M${x} ${y}q-${size*2} -${size*1.6} -${size*2} 0t${size*2} 0q${size*2} -${size*1.6} ${size*2} 0t-${size*2} 0`,fill:'#e9a0a9',stroke:'#a86a77','stroke-width':2}),thinkingSvg('circle',{cx:x,cy:y,r:size*.35,fill:'#edbd85',stroke:'#a86a77'}));}
function twoStepObject(key){const box=element('span','two-step-object');box.setAttribute('aria-hidden','true');const svg=thinkingSvg('svg',{viewBox:key==='rabbit'?'0 0 160 180':'0 0 120 100','aria-hidden':'true'});svg.append(thinkingSvg('use',{href:`assets/garden-art.svg?v=ten-rhymes-1#${{ball:'toy-ball',car:'toy-car',teddy:'toy-bear',rabbit:'rabbit',bear:'seat-bear',fox:'seat-fox'}[key]}`}));box.append(svg);return box;}
function twoStepVisual(v){
 const box=element('span','thinking-visual two-step-visual');box.setAttribute('aria-hidden','true');
 if(v.kind==='order-row'){box.classList.add('two-step-order');for(const item of v.items){const slot=element('span','two-step-slot');slot.append(twoStepObject(item));box.append(slot);}return box;}
 if(v.kind==='swap-task'){box.classList.add('two-step-task');box.append(element('span','two-step-caption','Ban đầu'),twoStepVisual({kind:'order-row',items:v.initial}));const steps=element('span','two-step-instructions');v.swaps.forEach(([a,b],i)=>{const step=element('span','two-step-instruction');step.append(element('b','',String(i+1)),twoStepObject(a),element('span','swap-arrow','↔'),twoStepObject(b));steps.append(step)});box.append(steps);return box;}
 if(v.kind==='change-task'){box.classList.add('two-step-task');box.append(element('span','two-step-caption','Ban đầu'),twoStepVisual(v.initial));const steps=element('span','two-step-instructions');v.changes.forEach((c,i)=>{const step=element('span','two-step-instruction');step.append(element('b','',String(i+1)));if(c.property==='color'){const svg=thinkingSvg('svg',{viewBox:'0 0 50 45'});svg.append(thinkingSvg('rect',{x:5,y:5,width:40,height:35,rx:6,fill:thinkingPalette[c.value],stroke:'#66705b','stroke-width':2}));step.append(svg,element('span','','Đổi màu'));}else if(c.property==='hat'){const svg=thinkingSvg('svg',{viewBox:'0 0 60 45'});svg.append(thinkingSvg('path',{d:'M15 32V8h30v24M6 34h48',fill:'#d49b76',stroke:'#936d50','stroke-width':3,'stroke-linejoin':'round'}));step.append(svg,element('span','','Đổi mũ'));}else{const svg=thinkingSvg('svg',{viewBox:'0 0 60 45'});twoStepBow(svg,30,21,11);step.append(element('span','swap-arrow','+'),svg);}steps.append(step)});box.append(steps);return box;}
 const svg=thinkingSvg('svg',{viewBox:'0 0 120 140','aria-hidden':'true'});
 if(v.kind==='flag'){svg.append(thinkingSvg('path',{d:'M20 17v115',stroke:'#aa8755','stroke-width':7,'stroke-linecap':'round'}),thinkingSvg('circle',{cx:20,cy:13,r:7,fill:'#f2ce69',stroke:'#aa8755','stroke-width':2}),thinkingSvg('path',{d:'M24 25q35-8 82 0v65q-40-8-82 0Z',fill:thinkingPalette[v.color],stroke:'#66705b','stroke-width':2}));for(let i=0;i<v.stars;i++)svg.append(thinkingShape({shape:'star',color:'yellow'},v.stars===1?64:47+i*34,56,v.stars===1?22:14));if(v.bow)twoStepBow(svg,21,35,10);}
 if(v.kind==='robot'){const metal='#d6d1b7',line='#7b806e';svg.append(thinkingSvg('path',{d:'M45 104 39 129h17l6-24m14-1 6 25H65l-4-24',fill:metal,stroke:line,'stroke-width':3}),thinkingSvg('path',{d:'M36 65 20 90l9 5 13-20m43-10 16 25-9 5-13-20',fill:metal,stroke:line,'stroke-width':8,'stroke-linecap':'round'}),thinkingSvg('rect',{x:31,y:58,width:58,height:49,rx:13,fill:metal,stroke:line,'stroke-width':3}),thinkingSvg('path',{d:'M39 63h42l3 39H36Z',fill:thinkingPalette[v.shirt],stroke:line,'stroke-width':2}),thinkingSvg('rect',{x:26,y:24,width:68,height:42,rx:17,fill:metal,stroke:line,'stroke-width':3}));svg.append(v.hat==='round'?thinkingSvg('path',{d:'M30 25q2-25 30-25t30 25Z',fill:'#d49b76',stroke:'#936d50','stroke-width':3}):thinkingSvg('rect',{x:37,y:1,width:47,height:25,rx:3,fill:'#d49b76',stroke:'#936d50','stroke-width':3}),thinkingSvg('path',{d:'M25 26h70',stroke:'#936d50','stroke-width':6,'stroke-linecap':'round'}));svg.append(thinkingSvg('circle',{cx:45,cy:42,r:4,fill:line}),thinkingSvg('circle',{cx:75,cy:42,r:4,fill:line}),thinkingSvg('path',{d:'M48 53q12 10 24 0',fill:'none',stroke:line,'stroke-width':3,'stroke-linecap':'round'}));for(let i=0;i<2;i++)svg.append(thinkingSvg('circle',{cx:60,cy:82+i*12,r:3,fill:'#f2ce69'}));if(v.bow)twoStepBow(svg,60,68,9);}
 box.append(svg);return box;
}

function storyItem(item){const box=element('span','story-item'),svg=thinkingSvg('svg',{viewBox:'0 0 120 100','aria-hidden':'true'});svg.append(thinkingSvg('use',{href:`assets/garden-art.svg?v=number-stories-1#${{car:'toy-car',ball:'toy-ball',coin:'coin',strawberry:'strawberry'}[item]}`}));box.append(svg);return box;}
function multiplicationVisual({groups,perGroup},finished=false){
 const box=element('span','multiplication-visual');
 const svg=thinkingSvg('svg',{viewBox:`0 0 256 ${groups>2?112:54}`,role:'img','aria-label':`${groups} khay, mỗi khay có ${perGroup} quả dâu`});
 for(let group=0;group<groups;group++){
  const x=3+(group%2)*131,y=3+Math.floor(group/2)*58;
  const tray=thinkingSvg('g');
  tray.append(thinkingSvg('rect',{x,y,width:119,height:48,rx:13,fill:'#f7e1ae',stroke:'#b88b53','stroke-width':2}));
  for(let fruit=0;fruit<perGroup;fruit++){
   tray.append(thinkingSvg('use',{href:'assets/garden-art.svg?v=number-stories-1#strawberry',x:x+59.5-(perGroup*22)/2+fruit*22,y:y+12,width:22,height:24}));
  }
  svg.append(tray);
 }
 box.append(svg,element('span','multiplication-equation',`${perGroup} × ${groups} = ${finished?perGroup*groups:'?'}`));
 if(finished)box.append(element('span','multiplication-sum',`${Array(groups).fill(perGroup).join(' + ')} = ${perGroup*groups}`));
 return box;
}
function numberStoryVisual(v){
 const box=element('span','thinking-visual story-visual');box.setAttribute('aria-hidden','true');
 if(v.kind==='story-count'){box.classList.add('story-count');box.dataset.item=v.item;box.dataset.count=v.count;for(let i=0;i<v.count;i++)box.append(storyItem(v.item));return box;}
 box.classList.add('story-model');const hidden=v.family.startsWith('hidden');
 box.append(element('span','story-caption',hidden?'Tất cả':'Ban đầu'));
 const initial=numberStoryVisual({kind:'story-count',item:v.item,count:v.total});initial.classList.add('story-initial');box.append(initial);
 if(!hidden){const steps=element('span','story-actions');for(const [index,count]of [v.removed,v.added].entries()){const step=element('span','story-action');step.append(element('b','story-step',String(index+1)),element('span','story-action-label',v.family==='parking'?(index?'Vào':'Ra'):(index?'Thêm':'Bớt')),element('span','story-sign',index?'+':'−'),numberStoryVisual({kind:'story-count',item:v.item,count}));steps.append(step);}box.append(steps);return box;}
 const scene=element('span',`story-hidden-scene ${v.family}`),svg=thinkingSvg('svg',{viewBox:'0 0 260 130','aria-hidden':'true'});
 if(v.family==='hidden-balls'){for(let i=0;i<3;i++){svg.append(thinkingSvg('rect',{x:26+i*67,y:6,width:65,height:108,rx:9,fill:i%2?'#e1d8a3':'#d1d5a3',stroke:'#a58e60','stroke-width':3}),thinkingSvg('path',{d:`M${58+i*67} 97V27m0 30q-24-4-17-20 16 2 17 20m0 17q23-5 19-22-17 3-19 22`,fill:'#98b281',stroke:'#7c9d6d','stroke-width':2}));}scene.append(svg,numberStoryVisual({kind:'story-count',item:v.item,count:v.visible}));box.append(element('span','story-caption','Nhìn thấy phía trước'),scene);}
 else{svg.setAttribute('viewBox','20 0 150 130');svg.append(thinkingSvg('path',{d:'M72 27q-7-20 6-22 10 12 20 0 17 15 13 22 38 61 8 86-38 15-78-1-20-22 31-85Z',fill:'#8fa9c4',stroke:'#5f7d99','stroke-width':3}),thinkingSvg('path',{d:'M70 29q20 9 43 0m-20 5 22 27m-20-26L80 61',fill:'none',stroke:'#e0bc76','stroke-width':6,'stroke-linecap':'round'}),thinkingSvg('text',{x:86,y:91,'text-anchor':'middle','font-size':40,'font-weight':900,fill:'#fff8dc'},'?'));const table=numberStoryVisual({kind:'story-count',item:v.item,count:v.visible});scene.append(table,svg);box.append(element('span','story-caption','Trên bàn và trong túi'),scene);}
 return box;
}


function detailAccessorySvg(v){
 const svg=thinkingSvg('svg',{viewBox:'0 0 200 150','aria-hidden':'true'}),fill=thinkingPalette[v.color],stroke='#78664f';
 if(v.object==='bag')svg.append(thinkingSvg('path',{d:'M68 55V38a32 32 0 0 1 64 0v17',fill:'none',stroke,'stroke-width':9}),thinkingSvg('rect',{x:40,y:46,width:120,height:94,rx:17,fill,stroke,'stroke-width':3}));
 else svg.append(thinkingSvg('ellipse',{cx:100,cy:116,rx:88,ry:24,fill,stroke,'stroke-width':3}),thinkingSvg('path',{d:'M48 111Q49 28 100 28Q151 28 152 111Z',fill,stroke,'stroke-width':3}),thinkingSvg('path',{d:'M51 100Q100 111 149 100',fill:'none',stroke,'stroke-width':4}));
 if(v.dots)for(const [x,y]of [[75,61],[100,58],[125,61],[71,82],[96,80],[123,82]])svg.append(thinkingSvg('circle',{cx:x,cy:y,r:5.5,fill:'#fff9e8',stroke:'#78664f','stroke-width':.6}));
 if(v.bow)twoStepBow(svg,131,107,12);
 return svg;
}
function oneDetailVisual(v){
 const box=element('span','thinking-visual one-detail-visual');box.setAttribute('aria-hidden','true');
 if(v.kind==='accessory'){box.dataset.object=v.object;box.dataset.color=v.color;box.dataset.bow=String(v.bow);box.dataset.dots=String(v.dots);box.append(detailAccessorySvg(v));return box;}
 box.classList.add('one-detail-requirements');box.removeAttribute('aria-hidden');box.setAttribute('role','group');box.setAttribute('aria-label','Ba yêu cầu cần có');
 box.append(element('span','one-detail-caption',v.object==='hat'?'Chiếc mũ cần':'Chiếc túi cần'));
 const row=element('span','one-detail-clues');
 for(const key of ['color','bow','dots']){
  const value=v.target[key],chip=element('span','one-detail-clue'),svg=thinkingSvg('svg',{viewBox:'0 0 64 54','aria-hidden':'true'});
  if(key==='color')svg.append(thinkingSvg('rect',{x:9,y:7,width:46,height:40,rx:11,fill:thinkingPalette[value],stroke:'#78664f','stroke-width':2}));
  if(key==='bow')twoStepBow(svg,32,27,12);
  if(key==='dots')for(const [x,y]of [[21,17],[43,17],[21,38],[43,38]])svg.append(thinkingSvg('circle',{cx:x,cy:y,r:6,fill:'#fff9e8',stroke:'#78664f','stroke-width':2}));
  if(key!=='color'&&!value)svg.append(thinkingSvg('path',{d:'M7 5 57 49',stroke:'#a14f43','stroke-width':5,'stroke-linecap':'round'}));
  chip.append(svg,element('span','',key==='color'?detailColors[value]:key==='bow'?(value?'Có nơ':'Không nơ'):(value?'Có chấm':'Không chấm')));row.append(chip);
 }
 box.append(row);return box;
}


function oneDetailResult(question){
 const {object,target}=question.model,chosen=question.options.find(o=>o.text===question.answer).visual;
 const key=['color','bow','dots'].find(key=>chosen[key]!==target[key]);
 const explanation=key==='color'?`Đổi sang màu ${detailColors[target.color]}`:key==='bow'?(target.bow?'Thêm nơ':'Bỏ nơ'):(target.dots?'Thêm chấm':'Bỏ chấm');
 const box=element('span','one-detail-result');box.append(element('span','one-detail-repair-caption',`Chỉ cần ${explanation.toLowerCase()}`));
 const row=element('span','one-detail-repair-row'),before=element('span','one-detail-repair-item'),after=element('span','one-detail-repair-item');
 before.append(thinkingVisual(chosen),element('span','','Con chọn'));after.append(thinkingVisual({kind:'accessory',object,...target}),element('span','','Đủ yêu cầu'));
 const arrow=element('span','one-detail-repair-arrow','→');arrow.setAttribute('aria-hidden','true');row.append(before,arrow,after);box.append(row);return box;
}
function polyominoSvg(cells,fill='#8dbfdb',placements=null){
 const normalized=normalizePiece(cells),cols=Math.max(...normalized.map(c=>c[0]))+1,rows=Math.max(...normalized.map(c=>c[1]))+1;
 const svg=thinkingSvg('svg',{viewBox:`-2 -2 ${cols*30+4} ${rows*30+4}`,'aria-hidden':'true'});
 normalized.forEach(([x,y])=>{let color=fill;if(placements)color=placements[0].some(c=>c[0]===x&&c[1]===y)?'#e9c45e':'#75b9d3';svg.append(thinkingSvg('rect',{x:x*30,y:y*30,width:30,height:30,fill:color,stroke:'#7c755b','stroke-width':1.4}));});return svg;
}
function worksheetVisual(v){
 if(v.kind==='cube-stack')return cubeStackVisual(v);
 const box=element('span','thinking-visual worksheet-visual');
 if(v.kind==='piece-target'){box.classList.add('piece-target');box.append(element('span','worksheet-caption','Hình cần ghép'),polyominoSvg(v.cells,'#f5f0df'),element('span','worksheet-note','Có thể xoay các mảnh'));}
 else{box.classList.add('piece-pair');v.pieces.forEach((piece,i)=>{if(i)box.append(element('span','piece-plus','+'));const slot=element('span','piece-slot');const art=polyominoSvg(piece,i?'#e9c45e':'#75b9d3'),cells=normalizePiece(piece),cols=Math.max(...cells.map(c=>c[0]))+1,rows=Math.max(...cells.map(c=>c[1]))+1;art.setAttribute('viewBox',`${-(4-cols)*15-2} ${-(3-rows)*15-2} 124 94`);slot.append(art);box.append(slot);});}
 return box;
}
function pieceFitResult(question){const visual=question.options.find(o=>o.text===question.answer).visual,placement=fitPieces(question.model.cells,visual.pieces),box=element('span','thinking-visual worksheet-visual piece-target');box.append(element('span','worksheet-caption','Hai mảnh vừa khít'),polyominoSvg(question.model.cells,'',placement));return box;}
function cubeStackVisual(model,reveal=false){
 const box=element('span','thinking-visual cube-stack'),svg=thinkingSvg('svg',{'aria-hidden':'true'}),h=model.heights;
 const project=(x,y,z)=>[(x-y)*26,(x+y)*14-z*29],polygons=[],columns=[];
 h.forEach((row,y)=>row.forEach((height,x)=>{if(height>0)columns.push({x,y,height});}));columns.sort((a,b)=>a.x+a.y-b.x-b.y||a.x-b.x);
 let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
 const face=(points,fill)=>{const coords=points.map(([x,y,z])=>project(x,y,z));coords.forEach(([x,y])=>{minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y)});polygons.push(thinkingSvg('polygon',{points:coords.map(p=>p.join(',')).join(' '),fill,stroke:'#5b7d8c','stroke-width':1.2,'stroke-linejoin':'round'}));};
 for(const {x,y,height}of columns)for(let z=0;z<height;z++){
  if((h[y]?.[x+1]||0)<=z)face([[x+1,y,z],[x+1,y+1,z],[x+1,y+1,z+1],[x+1,y,z+1]],'#7eacc3');
  if((h[y+1]?.[x]||0)<=z)face([[x,y+1,z],[x+1,y+1,z],[x+1,y+1,z+1],[x,y+1,z+1]],'#a0c7da');
  if(z===height-1)face([[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]],'#d9eced');
 }
 svg.setAttribute('viewBox',`${minX-6} ${minY-7} ${maxX-minX+12} ${maxY-minY+14}`);svg.append(...polygons);
 if(reveal)for(const {x,y,height}of columns){const [cx,cy]=project(x+.5,y+.5,height);svg.append(thinkingSvg('text',{x:cx,y:cy+4,'text-anchor':'middle','font-size':12,'font-weight':900,fill:'#385565'},height));}
 box.append(svg);
 if(reveal)box.append(element('span','worksheet-caption',columns.map(c=>c.height).join(' + ')+' = '+columns.reduce((n,c)=>n+c.height,0)));
 else box.append(element('span','worksheet-note','Các cột xếp kín từ mặt đất lên'));
 return box;
}
function renderWordJoinSample(){
 const q=turn.question;ui.sample.replaceChildren();ui['answer-reveal'].replaceChildren();ui['answer-reveal'].hidden=true;ui.sample.hidden=false;
 const box=element('span','word-join-model');box.append(artwork(q.model.picture));
 const phrase=element('span',`word-join-phrase${q.model.joinTight&&turn.finished?' word-join-tight':''}`);phrase.append(element('span','',q.model.prefix),element('span',turn.finished?'word-filled':'word-gap',turn.finished?q.answer:'…'));box.append(phrase);ui.sample.append(box);
}
function renderWordKeepsakes(){ui.keepsakes.hidden=false;ui.keepsakes.append(element('p','keepsake-caption','Chạm tranh để nghe lại tên nhé.'));const bed=element('div','keepsake-bed');for(const q of lesson.questions.slice(0,3)){const button=element('button','keepsake');button.type='button';button.setAttribute('aria-label',q.model.full);button.append(artwork(q.model.picture),element('span','keepsake-word',q.model.full));button.addEventListener('click',()=>playLines([q.model.full],0,button));bed.append(button);}ui.keepsakes.append(bed);}

function extraThinkingDiagram(model){
    if(model.kind==='reflection-grid'){
        const svg=thinkingSvg('svg',{viewBox:model.mirror?'0 0 210 110':'0 0 110 110','aria-hidden':'true'});
        for(const [y,row] of model.rows.entries())for(const [x,cell] of [...row].entries()){
            const attrs={y:10+y*30,width:28,height:28,rx:4,stroke:'#779283'};
            svg.append(thinkingSvg('rect',{...attrs,x:10+x*30,fill:cell==='#'?'#69aec8':'#fff8e6'}));
            if(model.mirror)svg.append(thinkingSvg('rect',{...attrs,x:112+x*30,fill:'#fff8e6','stroke-dasharray':'3 3'}));
        }
        if(model.mirror)svg.append(thinkingSvg('line',{x1:105,x2:105,y1:3,y2:105,stroke:'#507955','stroke-width':3}));
        return svg;
    }
    const svg=thinkingSvg('svg',{viewBox:'0 0 240 100','aria-hidden':'true'});
    const dots=(count,start,color)=>{
        const cols=count>9?4:3,stepX=count>9?11:13,r=count>9?4.2:5;
        for(let i=0;i<count;i++)svg.append(thinkingSvg('circle',{cx:start+(i%cols)*stepX,cy:32+Math.floor(i/cols)*14,r,fill:color,stroke:'#566455'}));
    };
    svg.append(thinkingSvg('rect',{x:4,y:14,width:100,height:71,rx:10,fill:'#eef4dc',stroke:'#9ab080'}),
        thinkingSvg('rect',{x:136,y:14,width:100,height:71,rx:10,fill:'#eef4dc',stroke:'#9ab080'}));
    model.groups.forEach((n,i)=>dots(n,model.groups.length===1?40:15+i*48,i?'#edbc63':'#72b7d1'));
    dots(model.rightPart,147,'#72b7d1');
    for(const [x,label] of [[120,'='],[189,'+'],[219,'?']])svg.append(thinkingSvg('text',{x,y:55,'text-anchor':'middle','font-size':20,'font-weight':900,fill:'#65472f'},label));
    return svg;
}

function compareOpsVisual(v){
 const box=element('span','thinking-visual compare-ops-visual');
 if(v.kind==='compare-sign'){box.classList.add('compare-sign-box');box.append(element('span','compare-sign-text',v.sign));return box;}
 const side=expr=>{
  const wrap=element('span','compare-side');
  expr.values.forEach((n,i)=>{if(i)wrap.append(element('span','thinking-op',expr.ops[i-1]));wrap.append(element('span','compare-num',String(n)));});
  return wrap;
 };
 box.append(side(v.left),element('span','compare-hole','?'),side(v.right));
 return box;
}

function patternPatchVisual(v){
 const box=element('span','thinking-visual pattern-patch-visual');
 const rows=v.rows,cols=rows[0].length,cell=28,pad=4,w=cols*cell+pad*2,h=rows.length*cell+pad*2;
 const svg=thinkingSvg('svg',{viewBox:`0 0 ${w} ${h}`,'aria-hidden':'true'});
 for(let r=0;r<rows.length;r++)for(let c=0;c<cols;c++){
  const inHole=v.hole&&r>=v.hole.r&&r<v.hole.r+v.hole.h&&c>=v.hole.c&&c<v.hole.c+v.hole.w;
  svg.append(thinkingSvg('rect',{x:pad+c*cell,y:pad+r*cell,width:cell,height:cell,fill:inHole?'#fffaf0':'#f7f4e8',stroke:'#9aa38e','stroke-width':1}));
  if(!inHole)svg.append(thinkingSvg('circle',{cx:pad+c*cell+cell/2,cy:pad+r*cell+cell/2,r:9.5,fill:patchPalette[rows[r][c]],stroke:'#655a4a','stroke-width':1.2}));
 }
 if(v.hole){
  const {r:hr,c:hc,w:hw,h:hh}=v.hole;
  svg.append(thinkingSvg('rect',{x:pad+hc*cell,y:pad+hr*cell,width:hw*cell,height:hh*cell,fill:'#fffdf5',stroke:'#5d6e4c','stroke-width':2.2}));
  svg.append(thinkingSvg('text',{x:pad+(hc+hw/2)*cell,y:pad+(hr+hh/2)*cell+10,'text-anchor':'middle','font-size':28,'font-weight':900,fill:'#9d5248'},'?'));
 }
 box.append(svg);
 return box;
}

const WATER_OBJECT_DRAWERS={
 house:g=>g.append(
  thinkingSvg('rect',{x:42,y:28,width:14,height:26,rx:2,fill:'#d68964',stroke:'#7c533c','stroke-width':2.5}),
  thinkingSvg('rect',{x:34,y:58,width:92,height:64,rx:4,fill:'#f5dcb2',stroke:'#8c694a','stroke-width':2.5}),
  thinkingSvg('polygon',{points:'24,62 80,22 136,62',fill:'#e27a5b',stroke:'#7c533c','stroke-width':2.5,'stroke-linejoin':'round'}),
  thinkingSvg('rect',{x:86,y:78,width:24,height:44,rx:3,fill:'#7db79f',stroke:'#4c7a67','stroke-width':2.5}),
  thinkingSvg('rect',{x:46,y:76,width:24,height:22,rx:3,fill:'#9cd8ed',stroke:'#4c7a67','stroke-width':2.5})
 ),
 sailboat:g=>g.append(
  thinkingSvg('path',{d:'M78 18v72',stroke:'#8c694a','stroke-width':5,'stroke-linecap':'round'}),
  thinkingSvg('polygon',{points:'76,24 34,84 76,84',fill:'#ed7c79',stroke:'#7c533c','stroke-width':2.2,'stroke-linejoin':'round'}),
  thinkingSvg('polygon',{points:'80,32 126,84 80,84',fill:'#64b8a6',stroke:'#447b6e','stroke-width':2.2,'stroke-linejoin':'round'}),
  thinkingSvg('path',{d:'M24 90h112l-18 28H42Z',fill:'#e6b36a',stroke:'#7c533c','stroke-width':2.5,'stroke-linejoin':'round'})
 ),
 bus:g=>g.append(
  thinkingSvg('path',{d:'M24 44h86l18 22v36H24Z',fill:'#f2ce69',stroke:'#7c6538','stroke-width':2.5,'stroke-linejoin':'round'}),
  thinkingSvg('rect',{x:34,y:54,width:20,height:18,rx:3,fill:'#9cd8ed',stroke:'#557a91','stroke-width':2}),
  thinkingSvg('rect',{x:60,y:54,width:20,height:18,rx:3,fill:'#9cd8ed',stroke:'#557a91','stroke-width':2}),
  thinkingSvg('polygon',{points:'86,54 106,54 118,72 86,72',fill:'#9cd8ed',stroke:'#557a91','stroke-width':2}),
  thinkingSvg('circle',{cx:48,cy:106,r:13,fill:'#52595e',stroke:'#2f3538','stroke-width':2.5}),
  thinkingSvg('circle',{cx:106,cy:106,r:13,fill:'#52595e',stroke:'#2f3538','stroke-width':2.5})
 ),
 tulip:g=>g.append(
  thinkingSvg('path',{d:'M80 48v42',stroke:'#699f54','stroke-width':6,'stroke-linecap':'round'}),
  thinkingSvg('path',{d:'M80 78q28-18 34 2-18 14-34-2Z',fill:'#8bc175',stroke:'#537c42','stroke-width':2}),
  thinkingSvg('path',{d:'M56 88h48l-8 32H64Z',fill:'#d68055',stroke:'#7c4b32','stroke-width':2.5,'stroke-linejoin':'round'}),
  thinkingSvg('path',{d:'M62 24c0 18 8 30 18 30s18-12 18-30l-9 9-9-11-9 11Z',fill:'#ed7c79',stroke:'#8c4b49','stroke-width':2.5,'stroke-linejoin':'round'})
 ),
 fox:g=>g.append(
  thinkingSvg('path',{d:'M54 106q-34-4-24-38 4 20 22 14',fill:'#e8965a',stroke:'#8c5530','stroke-width':2.5}),
  thinkingSvg('path',{d:'M58 64l-8 44h48l-8-44Z',fill:'#e8965a',stroke:'#8c5530','stroke-width':2.5,'stroke-linejoin':'round'}),
  thinkingSvg('polygon',{points:'56,28 62,10 74,26',fill:'#e8965a',stroke:'#8c5530','stroke-width':2.2}),
  thinkingSvg('polygon',{points:'94,28 100,10 108,28',fill:'#e8965a',stroke:'#8c5530','stroke-width':2.2}),
  thinkingSvg('ellipse',{cx:84,cy:42,rx:26,ry:20,fill:'#f2a66b',stroke:'#8c5530','stroke-width':2.5}),
  thinkingSvg('circle',{cx:95,cy:38,r:3,fill:'#4a382b'}),
  thinkingSvg('circle',{cx:110,cy:44,r:4,fill:'#4a382b'})
 ),
 bird:g=>g.append(
  thinkingSvg('polygon',{points:'44,68 20,56 30,82',fill:'#67b7d7',stroke:'#44758a','stroke-width':2.5}),
  thinkingSvg('ellipse',{cx:74,cy:72,rx:30,ry:22,fill:'#67b7d7',stroke:'#44758a','stroke-width':2.5}),
  thinkingSvg('circle',{cx:98,cy:48,r:17,fill:'#8cd0eb',stroke:'#44758a','stroke-width':2.5}),
  thinkingSvg('polygon',{points:'113,46 132,52 113,57',fill:'#f2ce69',stroke:'#9a7c38','stroke-width':2}),
  thinkingSvg('circle',{cx:103,cy:45,r:3,fill:'#3b4954'}),
  thinkingSvg('path',{d:'M66 94l-4 18M84 94l4 18',stroke:'#9a7c38','stroke-width':3.5,'stroke-linecap':'round'})
 ),
 flag:g=>g.append(
  thinkingSvg('path',{d:'M42 20v98',stroke:'#8c694a','stroke-width':6,'stroke-linecap':'round'}),
  thinkingSvg('circle',{cx:42,cy:18,r:6,fill:'#f2ce69',stroke:'#8c694a','stroke-width':2}),
  thinkingSvg('path',{d:'M46 24q32-8 76 4v50q-36-10-76 0Z',fill:'#ed7c79',stroke:'#8c4b49','stroke-width':2.5}),
  thinkingSvg('circle',{cx:76,cy:48,r:11,fill:'#f2ce69'})
 )
};
function waterObjectGroup(object){
 const g=thinkingSvg('g',{});
 (WATER_OBJECT_DRAWERS[object]||WATER_OBJECT_DRAWERS.flag)(g);
 return g;
}

function waterReflectionVisual(v){
 const box=element('span','thinking-visual water-reflection-visual');
 const svg=thinkingSvg('svg',{viewBox:'0 0 160 135','aria-hidden':'true'});
 const g=waterObjectGroup(v.object);
 if(v.kind==='water-reflection'){
  svg.append(g);
  svg.append(thinkingSvg('path',{d:'M10 124q20-5 40 0t40 0 40 0 20 0',fill:'none',stroke:'#4e9ec4','stroke-width':4,'stroke-linecap':'round'}));
 }else{
  svg.append(thinkingSvg('path',{d:'M10 10q20-4 40 0t40 0 40 0 20 0',fill:'none',stroke:'#72b7d4','stroke-width':3,'stroke-linecap':'round','stroke-dasharray':'5 4'}));
  const sx=v.flipX?-1:1,sy=v.flipY?-1:1;
  g.setAttribute('transform',`translate(${v.flipX?160:0},${v.flipY?138:10}) scale(${sx},${sy})`);
  svg.append(g);
 }
 box.append(svg);
 return box;
}

function numberSequenceVisual(v){
 const box=element('span','thinking-visual number-sequence-visual');
 v.items.forEach((n,i)=>{
  if(i)box.append(element('span','seq-arrow','→'));
  box.append(element('span',`seq-node${n===null?' seq-missing':''}`,n===null?'?':String(n)));
 });
 return box;
}

function shadowArtPaths(item,variant,fill,stroke){
 const s=thinkingSvg('g',{});
 const add=(tag,attrs)=>s.append(thinkingSvg(tag,attrs));
 const alt=variant==='alt';
 if(item==='teapot'){
  add('ellipse',{cx:60,cy:66,rx:26,ry:20,fill,stroke,'stroke-width':3});
  add('path',{d:alt?'M35 60L20 42L30 40L40 54':'M35 60L16 48L22 40L38 52',fill,stroke,'stroke-width':3,'stroke-linejoin':'round'});
  add('path',{d:'M84 54c14 0 14 22 0 22',fill:'none',stroke:fill,'stroke-width':8,'stroke-linecap':'round'});
  add('rect',{x:46,y:42,width:28,height:8,rx:4,fill,stroke,'stroke-width':2.5});
  if(!alt)add('circle',{cx:60,cy:36,r:6,fill,stroke,'stroke-width':2.5});
 }else if(item==='snail'){
  add('path',{d:'M26 78c18 6 58 6 72-4 6-4 4-14-4-16-10-2-14 6-22 6H34c-8 0-14 8-8 14z',fill,stroke,'stroke-width':3});
  add('circle',{cx:48,cy:56,r:22,fill:alt?'#f59e0b':fill,stroke,'stroke-width':3});
  if(!alt){add('line',{x1:88,y1:60,x2:96,y2:40,stroke:fill,'stroke-width':4,'stroke-linecap':'round'});add('circle',{cx:97,cy:38,r:4,fill});}
  else{add('path',{d:'M84 54l16-10',stroke:fill,'stroke-width':4,'stroke-linecap':'round'});}
 }else if(item==='duckling'){
  add('ellipse',{cx:64,cy:68,rx:26,ry:18,fill,stroke,'stroke-width':3});
  add('circle',{cx:44,cy:44,r:16,fill,stroke,'stroke-width':3});
  add('path',{d:'M28 42l-14 5 14 5z',fill:fill==='#1e293b'?fill:'#f97316',stroke,'stroke-width':2.5,'stroke-linejoin':'round'});
  add('path',{d:'M86 64l14-12-4 18z',fill,stroke,'stroke-width':2.5,'stroke-linejoin':'round'});
  if(alt)add('path',{d:'M42 28l-6-12 10 8 6-10 4 14z',fill});
 }else if(item==='truck'){
  add('rect',{x:22,y:44,width:28,height:32,rx:6,fill,stroke,'stroke-width':3});
  add('rect',{x:50,y:34,width:48,height:42,rx:5,fill,stroke,'stroke-width':3});
  if(alt)add('rect',{x:62,y:18,width:24,height:16,rx:4,fill,stroke,'stroke-width':2.5});
  add('circle',{cx:36,cy:80,r:10,fill:fill==='#1e293b'?fill:'#334155',stroke,'stroke-width':2.5});
  add('circle',{cx:82,cy:80,r:10,fill:fill==='#1e293b'?fill:'#334155',stroke,'stroke-width':2.5});
 }else if(item==='whale'){
  add('path',{d:'M20 64c0-20 18-32 40-32 18 0 28 12 30 28l14-14 4 18-16 8c-8 10-22 14-42 14-18 0-30-8-30-22z',fill,stroke,'stroke-width':3,'stroke-linejoin':'round'});
  if(alt)add('path',{d:'M46 32c-2-12-10-16-14-12M46 32c2-12 10-16 14-12',fill:'none',stroke:fill,'stroke-width':5,'stroke-linecap':'round'});
 }else if(item==='shoe'){
  add('path',{d:alt?'M24 78c-6 0-8-14 6-18l16-4V22h28v56z':'M22 78c-6 0-8-14 8-18l20-4 6-22h28v44z',fill,stroke,'stroke-width':3,'stroke-linejoin':'round'});
 }else{
  add('path',{d:'M40 34h36l6 50H34z',fill,stroke,'stroke-width':3,'stroke-linejoin':'round'});
  add('path',{d:'M40 36L24 30l12 14z',fill,stroke,'stroke-width':2.5});
  add('path',{d:'M76 42c16 0 16 28 0 28',fill:'none',stroke:fill,'stroke-width':7,'stroke-linecap':'round'});
  if(alt)add('path',{d:'M38 42c-16 0-16 28 0 28',fill:'none',stroke:fill,'stroke-width':7,'stroke-linecap':'round'});
 }
 if(variant==='mirror')s.setAttribute('transform','translate(120 0) scale(-1 1)');
 return s;
}
function shadowMatchVisual(v){
 const box=element('span','thinking-visual shadow-match-visual');
 box.setAttribute('aria-hidden','true');
 const svg=thinkingSvg('svg',{viewBox:'0 0 120 100'});
 const isSil=v.kind==='shadow-silhouette';
 const fill=isSil?'#1e293b':({teapot:'#f59e0b',snail:'#ec4899',duckling:'#fde047',truck:'#38bdf8',whale:'#60a5fa',shoe:'#ef4444',pitcher:'#34d399'}[v.item]||'#60a5fa');
 const stroke=isSil?'#0f172a':'#475569';
 svg.append(shadowArtPaths(v.item,v.variant||'match',fill,stroke));
 box.append(svg);
 return box;
}
function pathGridVisual(v){
 const box=element('span','thinking-visual path-grid-visual');
 box.setAttribute('aria-hidden','true');
 if(v.kind==='path-arrows'){
  box.classList.add('path-arrows-row');
  const arrows={R:'→',L:'←',U:'↑',D:'↓'};
  for(const d of v.dirs){box.append(element('span','path-arrow-chip dir-'+d.toLowerCase(),arrows[d]));}
  return box;
 }
 const grid=element('span','path-grid-board');
 grid.style.setProperty('--cols',String(v.cols));
 const blockSet=new Set(v.blocks.map(([r,c])=>r+','+c));
 const emoji={rabbit:'🐰',carrot:'🥕',bee:'🐝',flower:'🌸',puppy:'🐶',bone:'🦴',duck:'🦆',pond:'💧'};
 for(let r=0;r<v.rows;r++){
  for(let c=0;c<v.cols;c++){
   const cell=element('span','path-grid-cell');
   if(r===v.start[0]&&c===v.start[1]){cell.classList.add('is-start');cell.textContent=emoji[v.startIcon]||'●';}
   else if(r===v.goal[0]&&c===v.goal[1]){cell.classList.add('is-goal');cell.textContent=emoji[v.goalIcon]||'★';}
   else if(blockSet.has(r+','+c)){cell.classList.add('is-block');cell.textContent='🪨';}
   grid.append(cell);
  }
 }
 box.append(grid);
 return box;
}

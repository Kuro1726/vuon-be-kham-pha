'use strict';
// Original tasks inspired by the skill families in the supplied worksheets.
const thinkingHelp='Con nhìn từng chi tiết cùng Thỏ nhé.';
const thinkingIntro='Cùng Thỏ chơi một lượt ngắn và làm hoa nở nhé!';
const thinkingComplete='Những cánh hoa đã nở rồi! Con nghỉ một chút hay chơi tiếp cùng Thỏ nhé.';
const thinkingSpeech=new Set([thinkingIntro,thinkingComplete]);
const thinkingAsset='assets/thinking/objects.webp';
const thinkingPalette={red:'#ed7c79',blue:'#67b7d7',yellow:'#f2ce69',green:'#8bc175',purple:'#b19ada'};
const sprite=index=>({kind:'sprite',index});
const tokens=(n,shape='circle',color='blue')=>({kind:'tokens',n,shape,color});
const numeric=n=>({text:String(n),visual:{kind:'number',n}});
const sceneOption=(text,visual)=>({text,visual});
function thinkingQuestion(id,skill,title,prompt,model,options,answer,hint,success){
    [prompt,hint,success].forEach(text=>thinkingSpeech.add(text));
    return {id:`thinking:${id}`,type:'thinking',skill,title,prompt,spokenPrompt:prompt,model,options,answer,hint,success};
}
const tq=thinkingQuestion;
const observePool=[
 tq('dog-red-blue','detail','Tìm bạn của Thỏ','Con tìm bạn đội mũ đỏ và đeo ba lô xanh nhé.',null,[sceneOption('đỏ xanh',sprite(0)),sceneOption('đỏ vàng',sprite(1)),sceneOption('vàng xanh',sprite(2))],'đỏ xanh','Con nhìn màu mũ, rồi nhìn màu ba lô nhé.','Đúng rồi! Bạn có mũ đỏ và ba lô xanh.'),
 tq('plant-red','detail','Chậu cây nào nhỉ?','Con tìm chậu đỏ có ba lá và không có hoa nhé.',null,[sceneOption('đỏ ba lá',sprite(6)),sceneOption('xanh ba lá',sprite(7)),sceneOption('đỏ có hoa',sprite(8))],'đỏ ba lá','Con nhìn màu chậu và đếm lá nhé.','Đúng rồi! Chậu đỏ có ba lá và không có hoa.'),
 tq('sweep','association','Đồ nào dùng cùng nhau?','Thỏ muốn quét sân. Con chọn đồ dùng cùng chiếc chổi nhé.',sprite(3),[sceneOption('hót rác',sprite(4)),sceneOption('bình tưới',sprite(5))],'hót rác','Chiếc chổi gom rác lại. Mình dùng gì để hót rác nhỉ?','Đúng rồi! Chổi và hót rác dùng cùng nhau.'),
 tq('cookie','match','Chiếc bánh bị cắn','Con tìm chiếc bánh có vết cắn giống hệt mẫu nhé.',sprite(9),[sceneOption('cắn trên phải',sprite(9)),sceneOption('nguyên',sprite(10)),sceneOption('cắn dưới trái',sprite(11))],'cắn trên phải','Con nhìn chỗ bị cắn ở mép bánh nhé.','Đúng rồi! Hai chiếc bánh có vết cắn giống nhau.'),
 tq('plant-blue','detail','Tìm chậu màu xanh','Con tìm chậu xanh có ba lá nhé.',null,[sceneOption('đỏ ba lá',sprite(6)),sceneOption('xanh ba lá',sprite(7))],'xanh ba lá','Con nhìn màu chậu, rồi đếm lá nhé.','Đúng rồi! Chậu xanh có ba lá.'),
 tq('water-plant','association','Giúp cây uống nước','Cây đang cần nước. Con chọn đồ để tưới cây nhé.',sprite(6),[sceneOption('bình tưới',sprite(5)),sceneOption('hót rác',sprite(4))],'bình tưới','Mình cần đồ đựng nước để tưới cây nhé.','Đúng rồi! Bình tưới giúp cây uống nước.'),
 tq('whole-cookie','classify','Chiếc bánh còn nguyên','Con tìm chiếc bánh chưa bị cắn nhé.',null,[sceneOption('cắn trên phải',sprite(9)),sceneOption('nguyên',sprite(10))],'nguyên','Con nhìn xem mép bánh nào vẫn tròn nguyên nhé.','Đúng rồi! Chiếc bánh này chưa bị cắn.'),
 tq('dog-yellow','detail','Mũ vàng, ba lô xanh','Con tìm bạn đội mũ vàng và đeo ba lô xanh nhé.',null,[sceneOption('đỏ xanh',sprite(0)),sceneOption('vàng xanh',sprite(2))],'vàng xanh','Con nhìn màu mũ trước nhé.','Đúng rồi! Bạn có mũ vàng và ba lô xanh.'),
];
const tower=(colors)=>({kind:'tower',colors});const rings=colors=>({kind:'rings',colors});
const shape=(name,color='blue',scale=1)=>({kind:'shape',shape:name,color,scale});
const logicPool=[
 tq('tower-two','spatial','Nhìn từ trên xuống','Con nhìn tháp từ trên xuống. Hình tròn nào đúng nhỉ?',tower(['blue','yellow']),[sceneOption('xanh ngoài vàng trong',rings(['blue','yellow'])),sceneOption('vàng ngoài xanh trong',rings(['yellow','blue']))],'xanh ngoài vàng trong','Tầng dưới thành vòng ngoài. Tầng trên ở chính giữa nhé.','Đúng rồi! Màu của tầng trên nằm ở chính giữa.'),
 tq('tower-three','spatial','Tháp ba màu','Con nhìn tháp từ trên xuống. Hình tròn nào đúng nhỉ?',tower(['green','red','blue']),[sceneOption('vòng xanh lá, đỏ, xanh dương',rings(['green','red','blue'])),sceneOption('vòng xanh dương, đỏ, xanh lá',rings(['blue','red','green']))],'vòng xanh lá, đỏ, xanh dương','Tầng dưới thành vòng ngoài. Tầng trên ở chính giữa nhé.','Đúng rồi! Màu của tầng trên nằm ở chính giữa.'),
 tq('matrix-color','matrix','Ô nào còn thiếu?','Mỗi hàng đổi từ đỏ sang xanh. Con chọn hình còn thiếu nhé.',{kind:'matrix',cells:[shape('circle','red'),shape('circle','blue'),shape('square','red'),null]},[sceneOption('vuông xanh',shape('square','blue')),sceneOption('tròn xanh',shape('circle','blue')),sceneOption('vuông đỏ',shape('square','red'))],'vuông xanh','Con nhìn hàng trên, rồi làm giống vậy cho hàng dưới nhé.','Đúng rồi! Hình vuông đổi từ đỏ sang xanh.'),
 tq('matrix-add','matrix','Thêm một hình','Mỗi hàng thêm một hình. Con chọn ô còn thiếu nhé.',{kind:'matrix',cells:[tokens(1),tokens(2),tokens(2,'square','yellow'),null]},[sceneOption('ba vuông',tokens(3,'square','yellow')),sceneOption('hai vuông',tokens(2,'square','yellow'))],'ba vuông','Con đếm hình rồi thêm một hình nữa nhé.','Đúng rồi! Hai hình thêm một thành ba hình.'),
 tq('pattern-color','pattern','Màu nào tiếp theo?','Đỏ rồi vàng, đỏ rồi vàng. Con chọn màu tiếp theo nhé.',{kind:'sequence',items:[shape('circle','red'),shape('circle','yellow'),shape('circle','red'),null]},[sceneOption('vàng',shape('circle','yellow')),sceneOption('đỏ',shape('circle','red'))],'vàng','Con nhìn cặp màu lặp lại nhé.','Đúng rồi! Màu vàng đến sau màu đỏ.'),
 tq('pattern-shape','pattern','Hình nào tiếp theo?','Tròn rồi vuông, tròn rồi vuông. Con chọn hình tiếp theo nhé.',{kind:'sequence',items:[shape('circle'),shape('square'),shape('circle'),null]},[sceneOption('vuông',shape('square')),sceneOption('tròn',shape('circle'))],'vuông','Con nhìn cặp hình lặp lại nhé.','Đúng rồi! Hình vuông đến sau hình tròn.'),
 tq('big-circle','size','Hình tròn lớn nhất','Con chọn hình tròn lớn nhất nhé.',null,[sceneOption('nhỏ',shape('circle','red',.38)),sceneOption('vừa',shape('circle','red',.62)),sceneOption('lớn',shape('circle','red',.9))],'lớn','Con so độ lớn của ba hình nhé.','Đúng rồi! Đây là hình tròn lớn nhất.'),
 tq('same-position','position','Ngôi sao ở đâu?','Con tìm hình có ngôi sao ở trên ô vuông giống mẫu nhé.',{kind:'position',where:'above'},[sceneOption('trên', {kind:'position',where:'above'}),sceneOption('dưới',{kind:'position',where:'below'}),sceneOption('bên',{kind:'position',where:'left'})],'trên','Con nhìn ngôi sao nằm ở phía nào của ô vuông nhé.','Đúng rồi! Ngôi sao ở trên ô vuông.'),
];
function calc(id,left,op,right){const answer=op==='+'?left+right:left-right;return tq(id,op==='+'?'addition':'subtraction',op==='+'?'Gộp lại được mấy?':'Còn lại bao nhiêu?',op==='+'?'Con đếm hai nhóm rồi gộp lại. Tất cả có mấy hình nhỉ?':'Có vài hình bị gạch đi rồi. Con đếm xem còn lại mấy hình nhé.',{kind:op==='+'?'addition':'subtract',left,right},[answer,answer===1?2:answer-1,answer===1?3:answer+1].map(numeric),String(answer),op==='+'?'Con chạm vào từng hình để đếm, rồi đếm cả hai nhóm nhé.':'Con chỉ đếm những hình không bị gạch nhé.',op==='+'?'Đúng rồi! Con đã gộp hai nhóm lại.':'Đúng rồi! Con đã tìm được số hình còn lại.');}
const arithmeticPool=[calc('add-2-1',2,'+',1),calc('add-3-1',3,'+',1),calc('add-2-2',2,'+',2),calc('add-3-2',3,'+',2),calc('sub-3-1',3,'-',1),calc('sub-4-1',4,'-',1),calc('sub-5-2',5,'-',2),calc('sub-3-2',3,'-',2)];
function code(id,values,terms,op='+'){const total=terms.slice(1).reduce((a,i)=>op==='+'?a+values[i]:a-values[i],values[terms[0]]);return tq(id,'symbols',op==='+'?'Mật mã cộng hình':'Mật mã bớt hình',op==='+'?'Mỗi hình có số chấm riêng. Con cộng các hình ở dưới nhé.':'Mỗi hình có số chấm riêng. Con bớt theo các hình ở dưới nhé.',{kind:'code',values,terms,op},[total,Math.max(0,total-1),total+1].filter((n,i,a)=>a.indexOf(n)===i).map(numeric),String(total),'Con đếm chấm dưới từng hình, rồi tính theo dấu nhé.','Đúng rồi! Con đã giải được mật mã hình.');}
const codePool=[code('code-1-2',[1,2],[0,1]),code('code-2-1',[2,1],[0,1]),code('code-2-3',[2,3],[0,1]),code('code-3-1',[3,1],[0,1],'-'),code('code-4-2',[4,2],[0,1],'-'),code('code-three-1',[1,2],[0,0,1]),code('code-three-2',[2,1],[0,1,0]),code('code-three-3',[3,2],[0,1,0])];
// Challenge rounds retain old questions for saved decks and add worksheet-style reasoning.
const challengePrompt='Con nhìn kỹ các hình rồi chọn đáp án còn thiếu nhé.';
const challengeSuccess='Đúng rồi! Con đã tìm được đáp án.';
const challengeHint='Con nhìn hàng trên, rồi làm giống vậy cho hàng dưới nhé.';
const challenge=q=>({...q,difficulty:'challenge'});
observePool.filter(q=>['thinking:dog-red-blue','thinking:plant-red','thinking:cookie'].includes(q.id)).forEach(q=>q.difficulty='challenge');
observePool.push(
 challenge(tq('detail-not-yellow','detail','Tìm đủ hai dấu hiệu','Con tìm bạn không đội mũ vàng và cũng không đeo ba lô vàng nhé.',null,[sceneOption('đỏ xanh',sprite(0)),sceneOption('đỏ vàng',sprite(1)),sceneOption('vàng xanh',sprite(2))],'đỏ xanh',observePool[0].hint,observePool[0].success)),
 challenge(tq('detail-no-flower','detail','Chậu cây bí mật','Con tìm chậu không màu xanh và cũng không có hoa nhé.',null,[sceneOption('đỏ ba lá',sprite(6)),sceneOption('xanh ba lá',sprite(7)),sceneOption('đỏ có hoa',sprite(8))],'đỏ ba lá',observePool[1].hint,observePool[1].success)),
 challenge(tq('cookie-bottom','match','Nhìn đúng vết cắn',observePool[3].prompt,sprite(11),[sceneOption('cắn trên phải',sprite(9)),sceneOption('nguyên',sprite(10)),sceneOption('cắn dưới trái',sprite(11))],'cắn dưới trái',observePool[3].hint,observePool[3].success)),
 challenge(tq('ticket-three-clues','detail','Vé vào khu vườn','Con tìm vé màu xanh có hai chấm và một góc bị cắt nhé.',null,[sceneOption('xanh hai chấm nguyên góc',{kind:'ticket',color:'blue',dots:2,cut:false}),sceneOption('xanh ba chấm cắt góc',{kind:'ticket',color:'blue',dots:3,cut:true}),sceneOption('đỏ hai chấm cắt góc',{kind:'ticket',color:'red',dots:2,cut:true}),sceneOption('xanh hai chấm cắt góc',{kind:'ticket',color:'blue',dots:2,cut:true})],'xanh hai chấm cắt góc',thinkingHelp,challengeSuccess))
);
const arrangement=items=>({kind:'arrangement',items});
const placed=(name,color,x,y)=>({...shape(name,color),x,y});
const vertical=(a,b,swap=false)=>arrangement([{...a,x:120,y:swap?137:43},{...b,x:120,y:swap?43:137}]);
const star=shape('star','yellow'),square=shape('square','blue'),circle=shape('circle','red'),triangle=shape('triangle','green');
const matrixChallenge=(id,title,cells,options,answer)=>challenge(tq(id,'matrix',title,challengePrompt,{kind:'matrix',cells},options,answer,challengeHint,challengeSuccess));
logicPool.push(
 matrixChallenge('matrix-flip','Ô nào còn thiếu?',[vertical(star,square),vertical(star,square,true),vertical(circle,triangle),null],[sceneOption('đổi chỗ',vertical(circle,triangle,true)),sceneOption('giữ nguyên',vertical(circle,triangle)),sceneOption('đổi màu',vertical(shape('circle','green'),shape('triangle','red'),true))],'đổi chỗ'),
 matrixChallenge('matrix-less-two','Ô nào còn thiếu?',[tokens(4),tokens(2),tokens(5,'square','yellow'),null],[sceneOption('ba vuông',tokens(3,'square','yellow')),sceneOption('bốn vuông',tokens(4,'square','yellow')),sceneOption('hai vuông',tokens(2,'square','yellow'))],'ba vuông'),
 matrixChallenge('matrix-turn','Ô nào còn thiếu?',[{kind:'arrow',angle:0},{kind:'arrow',angle:90},{kind:'arrow',angle:180},null],[sceneOption('trái',{kind:'arrow',angle:270}),sceneOption('phải',{kind:'arrow',angle:90}),sceneOption('lên',{kind:'arrow',angle:0})],'trái'),
 matrixChallenge('matrix-shrink','Ô nào còn thiếu?',[shape('circle','red',1),shape('circle','red',.5),shape('square','blue',1),null],[sceneOption('vuông nhỏ',shape('square','blue',.5)),sceneOption('vuông lớn',shape('square','blue',1)),sceneOption('tròn nhỏ',shape('circle','blue',.5))],'vuông nhỏ'),
 challenge(tq('pattern-aab','pattern','Tìm nhóm màu lặp lại',challengePrompt,{kind:'sequence',items:[circle,circle,shape('circle','yellow'),circle,circle,null]},[sceneOption('vàng',shape('circle','yellow')),sceneOption('đỏ',circle),sceneOption('xanh',shape('circle','blue'))],'vàng','Con nhìn nhóm hình lặp lại nhé.',challengeSuccess)),
 challenge(tq('pattern-abc','pattern','Ba hình lặp lại',challengePrompt,{kind:'sequence',items:[circle,square,triangle,circle,square,null]},[sceneOption('tam giác',triangle),sceneOption('vuông',square),sceneOption('tròn',circle)],'tam giác','Con nhìn nhóm hình lặp lại nhé.',challengeSuccess)),
 challenge(tq('tower-four','spatial','Nhìn tháp bốn tầng từ trên',logicPool[0].prompt,tower(['green','red','blue','yellow']),[sceneOption('xanh lá, đỏ, xanh dương, vàng',rings(['green','red','blue','yellow'])),sceneOption('xanh lá, xanh dương, đỏ, vàng',rings(['green','blue','red','yellow'])),sceneOption('vàng, xanh dương, đỏ, xanh lá',rings(['yellow','blue','red','green']))],'xanh lá, đỏ, xanh dương, vàng',logicPool[0].hint,logicPool[0].success)),
 challenge(tq('position-three','position','Ba hình đứng thế nào?',challengePrompt,arrangement([placed('star','yellow',40,90),placed('circle','red',120,90),placed('triangle','green',200,90)]),[sceneOption('sao tròn tam giác',arrangement([placed('star','yellow',40,90),placed('circle','red',120,90),placed('triangle','green',200,90)])),sceneOption('tròn sao tam giác',arrangement([placed('circle','red',40,90),placed('star','yellow',120,90),placed('triangle','green',200,90)])),sceneOption('sao tam giác tròn',arrangement([placed('star','yellow',40,90),placed('triangle','green',120,90),placed('circle','red',200,90)]))],'sao tròn tam giác','Con nhìn vị trí của từng hình nhé.',challengeSuccess))
);
function chainQuestion(id,values,ops){const total=values.slice(1).reduce((n,v,i)=>ops[i]==='+'?n+v:n-v,values[0]);return challenge(tq(id,ops[0]==='+'?'addition':'subtraction','Tính từng bước','Con tính lần lượt từ trái sang phải nhé.',{kind:'chain',values,ops,total},[total,total-1,total+1].map(numeric),String(total),'Con đếm chấm dưới từng hình, rồi tính theo dấu nhé.',challengeSuccess));}
function missingQuestion(id,values,ops,answer){return challenge(tq(id,'addition','Điền số còn thiếu','Con tìm số hình còn thiếu để phép tính đúng nhé.',{kind:'equation',values,ops},[answer,answer-1,answer+1].map(numeric),String(answer),'Con đếm chấm dưới từng hình, rồi tính theo dấu nhé.',challengeSuccess));}
arithmeticPool.push(
 chainQuestion('chain-add-321',[3,2,1],['+','+']),chainQuestion('chain-add-432',[4,3,2],['+','+']),
 missingQuestion('missing-add-4',[4,null,8],['+','='],4),missingQuestion('missing-add-3',[null,3,7],['+','='],4),
 challenge(calc('sub-8-3',8,'-',3)),challenge(calc('sub-9-4',9,'-',4)),
 chainQuestion('chain-sub-721',[7,2,1],['−','−']),chainQuestion('chain-sub-832',[8,3,2],['−','−'])
);
codePool.push(
 challenge(code('code-three-values-1',[1,2,3],[0,1,2])),challenge(code('code-three-values-2',[2,3,1],[0,1,2])),
 challenge(code('code-repeat-3',[3,1,2],[0,0,2])),challenge(code('code-three-values-4',[2,2,3],[2,0,1])),
 challenge(code('code-sub-three-1',[4,1,2],[0,1,2],'-')),challenge(code('code-sub-three-2',[5,2,1],[0,1,2],'-')),
 challenge(code('code-sub-repeat',[3,1,2],[0,1,1],'-')),challenge(code('code-sub-three-4',[4,2,1],[0,1,2],'-'))
);
const sudokuSymbols=[
 {text:'Tròn đỏ',visual:shape('circle','red')},
 {text:'Vuông xanh',visual:shape('square','blue')},
 {text:'Tam giác vàng',visual:shape('triangle','yellow')},
 {text:'Sao xanh lá',visual:shape('star','green')},
 {text:'Thoi tím',visual:shape('diamond','purple')},
];
const independentTryLine='Đúng rồi! Con thử thêm một lần với các thẻ đổi chỗ nhé.';
thinkingSpeech.add(independentTryLine);
const sudokuHolePatterns=[[0, 6, 12, 13, 23, 21, 8, 1, 22, 14, 4], [1, 7, 13, 19, 5, 0, 11, 22, 21, 24, 2], [2, 8, 14, 20, 1, 23, 15, 10, 17, 6, 24], [3, 9, 15, 21, 2, 6, 0, 18, 19, 8, 10], [4, 10, 16, 22, 3, 7, 13, 23, 14, 1, 6], [5, 11, 17, 23, 4, 8, 14, 13, 19, 15, 20], [6, 12, 18, 24, 5, 9, 15, 13, 22, 1, 3]];
const sudokuPool=Array.from({length:7},(_,k)=>{
 const solution=Array.from({length:25},(_,i)=>(Math.floor(i/5)+(i%5)*[1,2,3,4][k%4]+k)%5);
 const holes=sudokuHolePatterns[k].slice(0,[5,5,6,6,7,8,9][k]);
 const q=tq(`sudoku-${k+1}`,'sudoku','Sudoku hình 5 × 5','Con chạm ô trống trước, rồi chọn hình để điền. Mỗi hàng và mỗi cột không lặp hình nhé.',{kind:'sudoku',solution,holes},sudokuSymbols.map((o,value)=>({...o,value})),sudokuSymbols[solution[holes[0]]].text,'Con nhìn cả hàng và cột của ô con chọn. Hình nào còn thiếu nhỉ?','Đúng rồi! Con đã điền đủ bảng, không có hình nào lặp trong hàng hay cột.');
 return q;
});
// Separate seven-question levels; existing IDs and small-number levels stay intact.
const arithmetic30Pool=[
 chainQuestion('30-add-12-8',[12,8],['+']),chainQuestion('30-add-15-9',[15,9],['+']),
 chainQuestion('30-add-18-7',[18,7],['+']),chainQuestion('30-add-11-9-8',[11,9,8],['+','+']),
 chainQuestion('30-sub-24-7',[24,7],['−']),chainQuestion('30-sub-28-9',[28,9],['−']),
 chainQuestion('30-sub-29-8-6',[29,8,6],['−','−'])
].map(q=>({...q,model:{...q.model,grouped:true}}));
const codeAdvancedPool=[
 code('advanced-code-1',[4,5,3],[0,1,2]),code('advanced-code-2',[6,3,4],[0,0,2]),
 code('advanced-code-3',[5,7,2],[1,0,1]),code('advanced-code-4',[8,4,3],[0,1,2]),
 code('advanced-code-5',[9,3,2],[0,1,2],'-'),code('advanced-code-6',[8,2,3],[0,1,1],'-'),
 code('advanced-code-7',[7,4,2],[0,1,2],'-')
];
// Two-step transformations: apply changes to object identities, not fixed positions.
const twoStepNames={ball:'bóng',car:'ô tô',teddy:'gấu bông',rabbit:'thỏ',bear:'gấu',fox:'cáo'};
function applySwaps(initial,swaps){const result=[...initial];for(const [a,b] of swaps){const x=result.indexOf(a),y=result.indexOf(b);[result[x],result[y]]=[result[y],result[x]];}return result;}
function swapTask(id,initial,swaps,prompt){const final=applySwaps(initial,swaps),first=applySwaps(initial,swaps.slice(0,1)),other=applySwaps(initial,[swaps[1],swaps[0]]);const label=items=>items.map(k=>twoStepNames[k]).join(', ');return challenge(tq(id,'two-step-swap','Sau hai lượt đổi chỗ',prompt,{kind:'swap-task',initial,swaps},[sceneOption(label(final),{kind:'order-row',items:final}),sceneOption(label(first),{kind:'order-row',items:first}),sceneOption(label(other),{kind:'order-row',items:other})],label(final),'Con đổi lượt một trước, rồi tìm đúng hai bạn của lượt hai nhé.',challengeSuccess));}
function changeTask(id,title,initial,changes,alternatives,prompt){const target={...initial};for(const c of changes)target[c.property]=c.value;const colors={red:'đỏ',blue:'xanh dương',green:'xanh lá'},describe=v=>v.kind==='flag'?`Cờ ${colors[v.color]}, ${v.stars} sao, ${v.bow?'có nơ':'không nơ'}`:`Robot áo ${colors[v.shirt]}, mũ ${v.hat==='round'?'tròn':'vuông'}, ${v.bow?'có nơ':'không nơ'}`;const options=[target,...alternatives].map(visual=>sceneOption(describe(visual),visual));return challenge(tq(id,'two-step-change',title,prompt,{kind:'change-task',initial,changes},options,options[0].text,'Con làm lần lượt hai thay đổi và giữ nguyên các chi tiết còn lại nhé.',challengeSuccess));}
const twoStepPool=[
 swapTask('swap-toys-a',['ball','car','teddy'],[['ball','car'],['car','teddy']],'Ban đầu là bóng, ô tô, gấu bông. Đổi bóng với ô tô, rồi đổi ô tô với gấu bông. Con chọn hàng cuối cùng nhé.'),
 swapTask('swap-seats-a',['rabbit','bear','fox'],[['rabbit','bear'],['bear','fox']],'Thỏ, gấu, cáo ngồi từ trái sang phải. Đổi thỏ với gấu, rồi đổi gấu với cáo. Con chọn hàng cuối cùng nhé.'),
 changeTask('flag-change-a','Lá cờ qua hai thay đổi',{kind:'flag',color:'red',stars:1,bow:false},[{property:'color',value:'blue'},{property:'bow',value:true}],[{kind:'flag',color:'blue',stars:2,bow:true},{kind:'flag',color:'blue',stars:1,bow:false}],'Cờ đỏ có một ngôi sao. Đổi nền sang xanh dương, thêm nơ và giữ một sao. Con chọn lá cờ sau khi đổi nhé.'),
 changeTask('robot-change-a','Robot thay trang phục',{kind:'robot',hat:'round',shirt:'blue',bow:false},[{property:'hat',value:'square'},{property:'bow',value:true}],[{kind:'robot',hat:'square',shirt:'red',bow:true},{kind:'robot',hat:'round',shirt:'blue',bow:true}],'Robot đổi mũ tròn thành mũ vuông và đeo thêm nơ. Áo xanh giữ nguyên. Con chọn robot sau khi thay nhé.'),
 swapTask('swap-toys-b',['teddy','ball','car'],[['teddy','car'],['ball','car']],'Ban đầu là gấu bông, bóng, ô tô. Đổi gấu bông với ô tô, rồi đổi bóng với ô tô. Con chọn hàng cuối cùng nhé.'),
 swapTask('swap-seats-b',['fox','rabbit','bear'],[['fox','bear'],['rabbit','fox']],'Cáo, thỏ, gấu ngồi từ trái sang phải. Đổi cáo với gấu, rồi đổi thỏ với cáo. Con chọn hàng cuối cùng nhé.'),
 changeTask('flag-change-b','Giữ đúng hai ngôi sao',{kind:'flag',color:'blue',stars:2,bow:false},[{property:'color',value:'green'},{property:'bow',value:true}],[{kind:'flag',color:'green',stars:1,bow:true},{kind:'flag',color:'blue',stars:2,bow:true}],'Cờ xanh dương có hai ngôi sao. Đổi nền sang xanh lá, thêm nơ và giữ hai sao. Con chọn lá cờ sau khi đổi nhé.')
];
// Quantity stories: two changes or a conserved total with an unseen part.
function numberStory(id,family,title,item,total,removed,added,visible,prompt){
 const hidden=family.startsWith('hidden'),answer=hidden?total-visible:total-removed+added;
 const distractors=[answer,hidden?visible:total-removed,total,answer+1,Math.max(1,answer-1)].filter((n,i,a)=>n>0&&a.indexOf(n)===i).slice(0,3);
 return challenge(tq(id,'number-story',title,prompt,{kind:'number-story',family,item,total,removed,added,visible},distractors.map(n=>sceneOption(`${n} ${item==='car'?'xe':item==='coin'?'đồng xu':item==='ball'?'quả bóng':'quả dâu'}`,{kind:'story-count',item,count:n})),`${answer} ${item==='car'?'xe':item==='coin'?'đồng xu':item==='ball'?'quả bóng':'quả dâu'}`,hidden?'Con nhìn tổng số rồi bớt số đã thấy. Phần còn lại ở chỗ bị che nhé.':'Con bớt lượt đầu, rồi thêm lượt sau. Nhớ tính cả hai lượt nhé.',challengeSuccess));
}
const numberStoryPool=[
 numberStory('strawberries-two-turns','two-changes','Dâu sau hai lượt','strawberry',4,1,2,0,'Có bốn quả dâu trên đĩa. Gấu ăn một quả, rồi thỏ thêm hai quả. Cuối cùng đĩa có mấy quả dâu?'),
 numberStory('parking-two-turns','parking','Bãi xe thay đổi','car',4,2,1,0,'Bãi có bốn xe. Hai xe ra khỏi bãi, rồi một xe mới vào. Cuối cùng bãi có mấy xe?'),
 numberStory('balls-behind-screen','hidden-balls','Bóng sau tấm chắn','ball',5,0,0,2,'Có tất cả năm quả bóng, không quả nào bị mang đi. Con thấy hai quả phía trước. Có mấy quả bị che?'),
 numberStory('coins-in-bag','hidden-coins','Đồng xu trong túi','coin',4,0,0,3,'Có tất cả bốn đồng xu. Ba đồng ở trên bàn, số còn lại ở trong túi. Trong túi có mấy đồng xu?'),
 numberStory('strawberries-two-turns-b','two-changes','Bớt rồi thêm dâu','strawberry',5,2,1,0,'Có năm quả dâu trên đĩa. Thỏ ăn hai quả, rồi gấu thêm một quả. Cuối cùng đĩa có mấy quả dâu?'),
 numberStory('parking-two-turns-b','parking','Xe ra rồi xe vào','car',5,1,2,0,'Bãi có năm xe. Một xe ra khỏi bãi, rồi hai xe mới vào. Cuối cùng bãi có mấy xe?'),
 numberStory('coins-in-bag-b','hidden-coins','Tìm số xu còn lại','coin',7,0,0,3,'Có tất cả bảy đồng xu. Ba đồng ở trên bàn, số còn lại ở trong túi. Trong túi có mấy đồng xu?')
];
// Separate top-view level; colors are stored bottom-to-top, which is outside-to-inside above.
const topViewColorNames={blue:'xanh dương',yellow:'vàng',green:'xanh lá',red:'đỏ',purple:'tím'};
function topViewQuestion(id,colors){const reverse=[...colors].reverse(),innerSwap=[...colors];[innerSwap[innerSwap.length-1],innerSwap[innerSwap.length-2]]=[innerSwap[innerSwap.length-2],innerSwap[innerSwap.length-1]];const orders=[colors,reverse,...(colors.length>2?[innerSwap]:[])];const label=order=>'Từ ngoài vào trong: '+order.map(c=>topViewColorNames[c]).join(', ');return challenge(tq(id,'top-view',`Nhìn tháp ${colors.length} tầng từ trên`,logicPool[0].prompt,{...tower(colors),zoom:true},orders.map(order=>sceneOption(label(order),{...rings(order),zoom:true})),label(colors),logicPool[0].hint,logicPool[0].success));}
const topViewPool=[
 topViewQuestion('top-view-two',['blue','yellow']),
 topViewQuestion('top-view-three-a',['green','red','blue']),
 topViewQuestion('top-view-three-b',['yellow','purple','green']),
 topViewQuestion('top-view-four-a',['blue','green','red','yellow']),
 topViewQuestion('top-view-four-b',['purple','yellow','blue','red']),
 topViewQuestion('top-view-five-a',['green','red','blue','yellow','purple']),
 topViewQuestion('top-view-five-b',['blue','yellow','purple','green','red'])
];
// Each distractor needs two or three edits; only one choice needs exactly one.
const detailColors={red:'đỏ',blue:'xanh dương',green:'xanh lá',yellow:'vàng'};
function oneDetailQuestion(id,object,target,property){
 const noun=object==='hat'?'Mũ':'Túi',other=target.color==='blue'?'red':'blue';
 const keys=[property,...['color','bow','dots'].filter(key=>key!==property)];
 const variant=count=>{const v={kind:'accessory',object,...target};for(const key of keys.slice(0,count))v[key]=key==='color'?other:!v[key];return v;};
 const describe=v=>`${noun} ${detailColors[v.color]}, ${v.bow?'có nơ':'không có nơ'}, ${v.dots?'có chấm':'không có chấm'}`;
 const options=[3,2,1].map(n=>{const v=variant(n);return sceneOption(describe(v),v);});
 return challenge(tq(id,'one-detail','Sửa đúng một chi tiết',`${noun} cần màu ${detailColors[target.color]}, ${target.bow?'có nơ':'không có nơ'} và ${target.dots?'có chấm':'không có chấm'}. ${noun} nào chỉ cần sửa đúng một chi tiết?`,{kind:'one-detail',object,target},options,options[2].text,'Con so từng hình với ba yêu cầu. Chọn hình chỉ khác một chi tiết nhé.',challengeSuccess));
}
const oneDetailPool=[
 oneDetailQuestion('detail-hat-red','hat',{color:'red',bow:true,dots:false},'dots'),
 oneDetailQuestion('detail-hat-blue','hat',{color:'blue',bow:false,dots:true},'color'),
 oneDetailQuestion('detail-hat-green','hat',{color:'green',bow:true,dots:true},'bow'),
 oneDetailQuestion('detail-hat-yellow','hat',{color:'yellow',bow:false,dots:false},'color'),
 oneDetailQuestion('detail-bag-blue','bag',{color:'blue',bow:true,dots:false},'bow'),
 oneDetailQuestion('detail-bag-red','bag',{color:'red',bow:false,dots:true},'dots'),
 oneDetailQuestion('detail-bag-green','bag',{color:'green',bow:true,dots:true},'color')
];

// Worksheet-inspired activities. Only rotations, never reflections, are allowed.
function normalizePiece(cells){const minX=Math.min(...cells.map(c=>c[0])),minY=Math.min(...cells.map(c=>c[1]));return cells.map(([x,y])=>[x-minX,y-minY]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);}
function pieceKey(cells){return normalizePiece(cells).map(c=>c.join(',')).join(';');}
function pieceRotations(cells){const result=[],seen=new Set();let current=cells;for(let i=0;i<4;i++){const key=pieceKey(current);if(!seen.has(key)){seen.add(key);result.push(normalizePiece(current));}current=current.map(([x,y])=>[-y,x]);}return result;}
function fitPieces(target,pieces){
 const cells=normalizePiece(target),keys=new Set(cells.map(c=>c.join(','))),second=new Set(pieceRotations(pieces[1]).map(pieceKey));
 if(pieces[0].length+pieces[1].length!==cells.length)return null;
 for(const orientation of pieceRotations(pieces[0]))for(const [tx,ty] of cells)for(const [ax,ay]of orientation){
  const placed=orientation.map(([x,y])=>[x+tx-ax,y+ty-ay]);if(!placed.every(c=>keys.has(c.join(','))))continue;
  const used=new Set(placed.map(c=>c.join(','))),remaining=cells.filter(c=>!used.has(c.join(',')));
  if(second.has(pieceKey(remaining)))return [placed,remaining];
 }
 return null;
}
const worksheetPieces=[
 [[0,0],[1,0]],
 [[0,0],[1,0],[2,0]],[[0,0],[0,1],[1,1]],
 [[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[1,0],[2,0],[1,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]],
 [[0,0],[0,1],[0,2],[1,2],[2,2]],[[0,0],[1,0],[0,1],[1,1],[0,2]],[[0,0],[2,0],[0,1],[1,1],[2,1]],[[0,0],[0,1],[1,1],[1,2],[2,2]],[[0,0],[1,0],[2,0],[1,1],[1,2]]
];
const pieceTargets=[
 {rows:['###','###'],sizes:[2,4]},
 {rows:['#..','##.','###'],sizes:[2,4]},
 {rows:['###','###','.#.'],sizes:[3,4]},
 {rows:['##.','###','##.'],sizes:[3,4]},
 {rows:['#.#','###','###'],sizes:[4,4]},
 {rows:['###','###','##.'],sizes:[4,4]},
 {rows:['###','###','##.','#..'],sizes:[4,5]}
];
const pieceFitPool=pieceTargets.map((spec,index)=>{
 const target=spec.rows.flatMap((row,y)=>[...row].flatMap((cell,x)=>cell==='#'?[[x,y]]:[])),pairs=[];
 const seen=new Set();for(const first of worksheetPieces.filter(p=>p.length===spec.sizes[0]))for(const second of worksheetPieces.filter(p=>p.length===spec.sizes[1])){
  const key=[first,second].map(p=>pieceRotations(p).map(pieceKey).sort()[0]).sort().join('|');if(seen.has(key))continue;seen.add(key);pairs.push([first,second]);
 }
 const correct=pairs.find(p=>fitPieces(target,p)),wrong=pairs.filter(p=>!fitPieces(target,p)).slice(0,2);
 if(!correct||wrong.length<2)throw Error('Invalid piece-fit bank '+index);
 const options=[correct,...wrong].map((pieces,i)=>sceneOption('Bộ mảnh '+(i+1),{kind:'piece-pair',pieces}));
 return tq('piece-fit-'+index,'spatial-fit','Hai mảnh ghép nào?',
 'Con chọn hai mảnh ghép kín hình mẫu nhé. Con có thể xoay các mảnh.',
 {kind:'piece-target',cells:target,difficulty:index},options,options[0].text,
 'Con nhìn các góc và chỗ lõm. Hai mảnh phải vừa khít, không chồng lên nhau nhé.',
 'Đúng rồi! Hai mảnh ghép vừa kín hình mẫu.');
});
const cubeHeights=[[[1,1],[1,1]],[[2,2],[1,1]],[[2,2,2],[1,1,1]],[[3,3,2],[2,2,1]],[[3,3,3],[2,2,2]],[[3,3,3],[2,2,2],[1,1,1]],[[4,3,2],[3,2,1]]];
const cubeCountPool=cubeHeights.map((heights,index)=>{const total=heights.flat().reduce((a,b)=>a+b,0);return tq('cube-count-'+index,'cube-count','Có bao nhiêu khối?',
 'Con đếm tất cả khối lập phương, kể cả khối bị che nhé. Mỗi cột đều xếp kín từ mặt đất lên.',
 {kind:'cube-stack',heights,difficulty:index},[total,total-1,total+1].map(numeric),String(total),
 'Con đếm theo từng cột. Dưới khối phía trên còn có khối đỡ ở dưới nhé.',
 'Đúng rồi! Con đã đếm cả những khối bị che.');});
const wordJoinPrompt='Con nhìn tranh, nghe tên rồi chọn từ điền vào chỗ trống nhé.';
const wordJoinSuccess='Đúng rồi! Con đã ghép được tên bức tranh.';
const wordJoinHint='Con nghe lại tên tranh rồi nhìn chữ còn thiếu nhé.';
[wordJoinPrompt,wordJoinSuccess,wordJoinHint].forEach(text=>thinkingSpeech.add(text));
const wordJoinPool=[
 ['papaya','đu','đủ',['đủ','gỗ','cá','cờ']],['cabinet','kệ','gỗ',['cờ','cá','gỗ','đủ']],
 ['fishpond','hồ','cá',['gỗ','đủ','cá','cờ']],['word-flag','lá','cờ',['cá','gỗ','đủ','cờ']],
 ['bowl','cái','bát',['bát','mèo','sen','sóc']],['fan','cái','quạt',['cá','quạt','sen','đủ']],
 ['lotus','bông','sen',['gỗ','cờ','sen','mèo']],['squirrel','con','sóc',['quạt','bát','đủ','sóc']]
].map(([picture,prefix,answer,choices],index)=>{const full=prefix+' '+answer;thinkingSpeech.add(full);return {id:'words:complete-'+index,type:'word-complete',skill:'word-complete',title:'Ghép từ theo tranh',prompt:wordJoinPrompt,spokenPrompt:wordJoinPrompt,sampleAudio:full,answerSpeech:full,answer,success:wordJoinSuccess,hint:wordJoinHint,model:{kind:'word-clue',picture,prefix,full},options:choices.map(text=>({text}))};});
const wordLessons=[{rhyme:'words-picture-join',subject:'words',mapLabel:'Ghép từ',title:'Ghép từ theo tranh',intro:thinkingIntro,complete:thinkingComplete,words:[],questionPool:wordJoinPool,questions:wordJoinPool.slice(0,5)}];
function chooseWordRound(entry,previous=[]){const result=shuffled(entry.questionPool).slice(0,5);if(result.every((q,i)=>q.id===previous[i]))result[4]=entry.questionPool.find(q=>!result.includes(q));return result;}


const spotDifferencePool = Array.from({length: 7}, (_, index) => {
    const checks = [
        ['hat','red',true,false,'bow',false], ['bag','blue',false,true,'dots',false],
        ['hat','green',true,true,'color','blue'], ['bag','red',true,false,'dots',true],
        ['hat','blue',false,true,'bow',true], ['bag','green',true,true,'color','red'],
        ['hat','red',false,false,'dots',true]
    ];
    const [object,color,bow,dots,key,value] = checks[index];
    const common = {kind:'accessory',object,color,bow,dots};
    const different = {...common,[key]:value};
    const describe = item => (object==='hat'?'Mũ':'Túi')+' '+({red:'đỏ',blue:'xanh dương',green:'xanh lá'}[item.color])+', '+(item.bow?'có nơ':'không nơ')+', '+(item.dots?'có chấm':'không chấm');
    const options = Array.from({length:index<2?3:4}, (_, slot) => {
        const visual=slot===0?different:common;
        return sceneOption((slot+1)+'. '+describe(visual),visual);
    });
    return tq('odd-detail-'+index,'odd-detail','Hình nào khác?',
        'Con tìm một hình khác với các hình còn lại nhé.',null,options,options[0].text,
        'Con so màu, chiếc nơ và các chấm trên từng hình nhé.',challengeSuccess);
});

const mirrorPool = [
    ['#..','##.','...'], ['.#.','.#.','##.'], ['##.','#..','.##'],
    ['#.#','##.','..#'], ['##.','..#','#..'], ['.##','#..','##.'], ['#..','###','.#.']
].map((rows,index) => {
    const reflected = rows.map(row=>[...row].reverse().join(''));
    const alternatives = [reflected, rows, [...reflected].reverse()];
    const options = alternatives.map((pattern,slot)=>sceneOption(
        (slot+1)+'. '+pattern.map(row=>[...row].map(cell=>cell==='#'?'tô':'trống').join(' ')).join(', '),
        {kind:'reflection-grid',rows:pattern}));
    return tq('mirror-'+index,'reflection','Hình trong gương',
        'Con tìm hình phản chiếu qua vạch dọc như nhìn vào gương nhé.',
        {kind:'reflection-grid',rows,mirror:true},options,options[0].text,
        'Ô nào gần gương thì ảnh của nó cũng gần gương, ở phía bên kia.',challengeSuccess);
});

const balancePool = [[4,1,1],[5,1,2],[6,2,1],[7,2,2],[8,3,2],[9,4,1],[9,2,3]]
    .map(([total,leftPart,rightPart],index) => {
        const missing=total-rightPart;
        return tq('balance-'+index,'equal-groups','Hai bên bằng nhau',
            'Con chọn số chấm còn thiếu để hai bên có số chấm bằng nhau nhé.',
            {kind:'equal-groups',groups:index<2?[total]:[leftPart,total-leftPart],rightPart},
            [missing,missing-1,missing+1].map(numeric),String(missing),
            'Con đếm cả bên trái, rồi đếm tiếp từ số chấm đã có ở bên phải.',challengeSuccess);
    });

const thinkingSections=[
 {id:'observe-shapes',label:'Quan sát',title:'Quan sát & hình',symbol:'◉'},
 {id:'numbers',label:'Số & tính',title:'Số & phép tính',symbol:'123'},
 {id:'reasoning',label:'Suy luận',title:'Suy luận từng bước',symbol:'◇'}
];
const thinkingLessons=[
 ['observe','Tìm bạn','Quan sát chi tiết',observePool,5,'observe-shapes'],
 ['one-detail','Sửa một điểm','Sửa đúng một chi tiết',oneDetailPool,4,'observe-shapes'],
 ['logic','Quy luật','Hình và quy luật',logicPool,5,'observe-shapes'],
 ['top-view','Nhìn từ trên','Nhìn từ trên xuống',topViewPool,5,'observe-shapes'],
 ['piece-fit','Ghép mảnh','Ghép kín hình mẫu',pieceFitPool,4,'observe-shapes'],
 ['odd-detail','Hình khác','Tìm hình khác biệt',spotDifferencePool,5,'observe-shapes'],
 ['mirror','Hình gương','Hình phản chiếu',mirrorPool,4,'observe-shapes'],
 ['arithmetic','Cộng trừ','Cộng trừ và số còn thiếu',arithmeticPool,6,'numbers'],
 ['number-stories','Chuyện số','Suy luận qua câu chuyện',numberStoryPool,4,'numbers'],
 ['cube-count','Đếm khối','Đếm khối lập phương',cubeCountPool,4,'numbers'],
 ['arithmetic-30','Dưới 30','Cộng trừ dưới 30',arithmetic30Pool,5,'numbers'],
 ['balance','Cân bằng','Hai bên bằng nhau',balancePool,4,'numbers'],
 ['codes','Mật mã','Mật mã hình',codePool,5,'reasoning'],
 ['two-step','Hai bước','Thử thách hai bước',twoStepPool,4,'reasoning'],
 ['codes-advanced','Mật mã khó','Mật mã nâng cao',codeAdvancedPool,4,'reasoning'],
 ['sudoku','Sudoku','Sudoku hình 5 × 5',sudokuPool,3,'reasoning']
].map(([id,mapLabel,title,pool,roundSize,section])=>({rhyme:`thinking-${id}`,subject:'math',mapLabel,title,roundSize,section,intro:thinkingIntro,complete:thinkingComplete,words:[],questionPool:pool,legacyQuestions:pool.slice(0,7),questions:pool.slice(0,roundSize)}));
thinkingSpeech.add(thinkingHelp);
function chooseThinkingRound(entry,previous=[]){
 const size=entry.roundSize,pool=entry.questionPool,pick=items=>shuffled(items)[0];let chosen=[];
 if(['thinking-piece-fit','thinking-cube-count'].includes(entry.rhyme))return [pick(pool.slice(0,2)),pick(pool.slice(2,4)),pick(pool.slice(4,6)),pool[6]];
 if(entry.rhyme==='thinking-odd-detail')return [...shuffled(pool.slice(0,2)),...shuffled(pool.slice(2)).slice(0,3)];
 if(['thinking-mirror','thinking-balance'].includes(entry.rhyme))return [pick(pool.slice(0,2)),pick(pool.slice(2,4)),pick(pool.slice(4,6)),pool[6]];
 if(entry.rhyme==='thinking-one-detail')return shuffled(['hat','bag'].flatMap(object=>shuffled(pool.filter(q=>q.model.object===object)).slice(0,2)));
 if(entry.rhyme==='thinking-sudoku')return [pick(pool.filter(q=>q.model.holes.length===5)),pick(pool.filter(q=>[6,7].includes(q.model.holes.length))),pick(pool.filter(q=>q.model.holes.length>=8))];
 if(entry.rhyme==='thinking-top-view')return [pick(pool.filter(q=>q.model.colors.length===2)),pick(pool.filter(q=>q.model.colors.length===3)),pick(pool.filter(q=>q.model.colors.length===4)),...shuffled(pool.filter(q=>q.model.colors.length===5))];
 if(entry.rhyme==='thinking-number-stories')chosen=['two-changes','parking','hidden-balls','hidden-coins'].map(f=>pick(pool.filter(q=>q.model.family===f)));
 else if(entry.rhyme==='thinking-two-step')chosen=[pick(pool.filter(q=>q.model.kind==='swap-task'&&q.model.initial.includes('ball'))),pick(pool.filter(q=>q.model.kind==='swap-task'&&q.model.initial.includes('rabbit'))),pick(pool.filter(q=>q.model.kind==='change-task'&&q.model.initial.kind==='flag')),pick(pool.filter(q=>q.model.kind==='change-task'&&q.model.initial.kind==='robot'))];
 else if(entry.rhyme==='thinking-logic'){
  const available=pool.filter(q=>q.model?.kind!=='tower');
  for(const skills of [['matrix'],['pattern'],['position','size']])chosen.push(pick(available.filter(q=>skills.includes(q.skill))));
  chosen.push(...shuffled(available.filter(q=>!chosen.includes(q))).slice(0,size-chosen.length));
 }
 else if(entry.rhyme.startsWith('thinking-arithmetic')){const hard=pool.filter(q=>q.difficulty==='challenge'),available=hard.length>=size?hard:pool,adds=3;chosen=[...shuffled(available.filter(q=>q.skill==='addition')).slice(0,adds),...shuffled(available.filter(q=>q.skill==='subtraction')).slice(0,size-adds)];}
 else if(entry.rhyme.startsWith('thinking-codes')){const adds=size===4?2:3;chosen=[...shuffled(pool.filter(q=>q.model.op==='+')).slice(0,adds),...shuffled(pool.filter(q=>q.model.op!=='+' )).slice(0,size-adds)];}
 else {const hard=pool.filter(q=>q.difficulty==='challenge');chosen=[...shuffled(hard).slice(0,Math.min(3,size)),...shuffled(pool.filter(q=>q.difficulty!=='challenge')).slice(0,Math.max(0,size-3))];if(chosen.length<size)chosen.push(...shuffled(pool.filter(q=>!chosen.includes(q))).slice(0,size-chosen.length));}
 chosen=shuffled(chosen);if(chosen.length>1&&chosen.every((q,i)=>q.id===previous[i]))[chosen[0],chosen[1]]=[chosen[1],chosen[0]];return chosen;
}

const thinkingWelcome='Cùng Thỏ chơi toán nhé! Con chạm vào một luống cây để bắt đầu.';
const phonicsWelcome='Cùng Thỏ học vần nhé! Con chạm vào một luống cây để bắt đầu.';
const thinkingCountLines=['Một.','Hai.','Ba.','Bốn.','Năm.','Sáu.','Bảy.','Tám.','Chín.'];
[thinkingWelcome,phonicsWelcome,...thinkingCountLines].forEach(text=>thinkingSpeech.add(text));
const nextEventQuestion=tq('ball-next','cause','Điều gì xảy ra tiếp?','Quả bóng đang lăn tới mép bàn. Con chọn chuyện có thể xảy ra tiếp nhé.',{kind:'event',index:0},[sceneOption('rơi xuống',{kind:'event',index:1}),sceneOption('bay lên',{kind:'event',index:2})],'rơi xuống','Bóng lăn ra khỏi mép bàn thì sẽ rơi xuống nhé.','Đúng rồi! Quả bóng rơi xuống dưới.');
observePool.push(nextEventQuestion);
function thinkingSvg(tag,attributes={},text){const node=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [key,value]of Object.entries(attributes))node.setAttribute(key,String(value));if(text!==undefined)node.textContent=text;return node;}
function thinkingShape(v,cx=120,cy=90,size=47){const fill=thinkingPalette[v.color]||thinkingPalette.blue,s=size*(v.scale||1),attrs={fill,stroke:'#66705b','stroke-width':2};if(v.shape==='square')return thinkingSvg('rect',{x:cx-s,y:cy-s,width:s*2,height:s*2,rx:9,...attrs});if(v.shape==='diamond')return thinkingSvg('polygon',{points:`${cx},${cy-s} ${cx+s},${cy} ${cx},${cy+s} ${cx-s},${cy}`,...attrs});if(v.shape==='triangle')return thinkingSvg('polygon',{points:`${cx},${cy-s} ${cx+s},${cy+s} ${cx-s},${cy+s}`,...attrs});if(v.shape==='star'){let points='';for(let i=0;i<10;i++){const r=i%2?s*.46:s,a=-Math.PI/2+i*Math.PI/5;points+=`${cx+Math.cos(a)*r},${cy+Math.sin(a)*r} `;}return thinkingSvg('polygon',{points,...attrs});}return thinkingSvg('circle',{cx,cy,r:s,...attrs});}
function thinkingDiagram(v){const svg=thinkingSvg('svg',{viewBox:v.zoom?(v.kind==='rings'?'38 8 164 164':'20 10 200 165'):'0 0 240 180','aria-hidden':'true'});
 if(v.kind==='shape')svg.append(thinkingShape(v));
 if(v.kind==='ticket'){const fill=thinkingPalette[v.color];svg.append(v.cut?thinkingSvg('path',{d:'M45 20H165L195 50V160H45Z',fill,stroke:'#66705b','stroke-width':3}):thinkingSvg('rect',{x:45,y:20,width:150,height:140,rx:6,fill,stroke:'#66705b','stroke-width':3}));for(let i=0;i<v.dots;i++)svg.append(thinkingSvg('circle',{cx:120,cy:90+(i-(v.dots-1)/2)*40,r:12,fill:'#fffaf0'}));}
 if(v.kind==='arrangement')v.items.forEach(item=>svg.append(thinkingShape(item,item.x,item.y,25)));
 if(v.kind==='arrow')svg.append(thinkingSvg('path',{d:'M120 23 174 83H140V157H100V83H66Z',fill:thinkingPalette.blue,stroke:'#66705b','stroke-width':2,transform:`rotate(${v.angle} 120 90)`}));
 if(v.kind==='number'&&v.n>9){svg.append(thinkingSvg('text',{x:120,y:68,'text-anchor':'middle','font-size':v.large?80:60,'font-weight':900,fill:'#65472f'},v.n));const tens=Math.floor(v.n/10),ones=v.n%10;for(let t=0;t<tens;t++){const x=40+t*46;svg.append(thinkingSvg('rect',{x:x-15,y:89,width:30,height:76,rx:6,fill:'#e2efd5',stroke:'#7b9b5d'}));for(let d=0;d<10;d++)svg.append(thinkingShape({shape:'circle',color:'green'},x-6+(d%2)*12,97+Math.floor(d/2)*14,4));}for(let d=0;d<ones;d++)svg.append(thinkingShape({shape:'circle',color:'blue'},150+(d%3)*19,99+Math.floor(d/3)*24,6));return svg;}
 if(v.kind==='tokens'||v.kind==='number'){if(v.kind==='number')svg.append(thinkingSvg('text',{x:120,y:v.large?80:63,'text-anchor':'middle','font-size':v.large?96:50,'font-weight':900,fill:'#65472f'},v.n));for(let i=0;i<v.n;i++){const cols=Math.min(v.n,3),x=120+(i%cols-(cols-1)/2)*(v.kind==='number'?25:48),y=(v.kind==='number'?102:58)+Math.floor(i/cols)*(v.kind==='number'?23:48);svg.append(thinkingShape({shape:v.shape||'circle',color:v.color||'blue'},x,y,v.kind==='number'?8:17));}}
 if(v.kind==='tower'){v.colors.forEach((color,i)=>{const width=178-i*(v.colors.length>4?35:45);svg.append(thinkingSvg('rect',{x:120-width/2,y:139-i*25,width,height:25,rx:9,fill:thinkingPalette[color],stroke:'#71805a','stroke-width':2}));svg.append(thinkingSvg('ellipse',{cx:120,cy:139-i*25,rx:width/2,ry:13,fill:thinkingPalette[color],stroke:'#71805a','stroke-width':2}));});}
 if(v.kind==='rings')v.colors.forEach((color,i)=>svg.append(thinkingSvg('circle',{cx:120,cy:90,r:75-i*(65/v.colors.length),fill:thinkingPalette[color],stroke:'#fff5db','stroke-width':3})));
 if(v.kind==='position'){svg.append(thinkingShape({shape:'square',color:'blue'},120,100,30));const [x,y]=v.where==='above'?[120,35]:v.where==='below'?[120,156]:[50,100];svg.append(thinkingShape({shape:'star',color:'yellow'},x,y,24));}
 return svg;}
function thinkingCountGroup(n,key,removed=0){const group=element('span','thinking-token-row');turn.counted??=new Map();for(let i=0;i<n;i++){const crossed=i>=n-removed,id=`${key}-${i}`,button=element('button',`thinking-count-token${crossed?' removed':''}`);button.type='button';button.disabled=crossed;button.setAttribute('aria-label',crossed?'Hình đã bớt đi':'Chạm hình để đếm');const art=thinkingSvg('svg',{viewBox:'0 0 50 50','aria-hidden':'true'});art.append(thinkingShape({shape:'circle',color:crossed?'red':'blue'},25,25,19));if(crossed)art.append(thinkingSvg('path',{d:'M8 8 42 42M42 8 8 42',stroke:'#a44f42','stroke-width':4,'stroke-linecap':'round'}));button.append(art);const badge=element('span','count-badge');if(turn.counted.has(id)){badge.textContent=turn.counted.get(id);button.classList.add('counted');}button.append(badge);button.addEventListener('click',()=>{if(!turn.counted.has(id))turn.counted.set(id,turn.counted.size+1);const value=turn.counted.get(id);badge.textContent=value;button.classList.add('counted');saveTurnDraft();trackPlay(`Đếm hình ${value}`);playLines([thinkingCountLines[value-1]],0,button);});group.append(button);}return group;}
function thinkingVisual(v,interactive=false){const box=element('span','thinking-visual');box.setAttribute('aria-hidden','true');if(!v)return box;
 if(v.kind==='reflection-grid'||v.kind==='equal-groups'){box.append(extraThinkingDiagram(v));return box;}
 if(['piece-target','piece-pair','cube-stack'].includes(v.kind))return worksheetVisual(v);
 if(['one-detail','accessory'].includes(v.kind))return oneDetailVisual(v);
 if(['number-story','story-count'].includes(v.kind))return numberStoryVisual(v);
 if(['order-row','swap-task','change-task','flag','robot'].includes(v.kind))return twoStepVisual(v);
 if(v.kind==='sprite'||v.kind==='event'){box.classList.add(v.kind==='sprite'?'thinking-sprite':'thinking-event');const cols=v.kind==='sprite'?4:3,rows=v.kind==='sprite'?3:1;box.style.backgroundPosition=`${(v.index%cols)/(cols-1)*100}% ${rows===1?0:Math.floor(v.index/cols)/(rows-1)*100}%`;return box;}
 if(['shape','tokens','number','tower','rings','position','arrangement','arrow','ticket'].includes(v.kind)){box.append(thinkingDiagram(v));return box;}
 if(v.kind==='matrix'||v.kind==='sequence'){box.classList.add(v.kind==='matrix'?'thinking-matrix':'thinking-sequence');if(v.kind==='sequence'&&v.items.length>4)box.classList.add('thinking-sequence-long');for(const cell of v.cells||v.items){const slot=element('span','thinking-cell');if(cell)slot.append(thinkingVisual(cell));else slot.append(element('span','thinking-question-mark','?'));box.append(slot);}return box;}
 if(v.kind==='addition'||v.kind==='subtract'){box.classList.add('thinking-operation');if(interactive){box.removeAttribute('aria-hidden');if(v.kind==='addition')box.append(thinkingCountGroup(v.left,'left'),element('span','thinking-op','+'),thinkingCountGroup(v.right,'right'));else box.append(thinkingCountGroup(v.left,'all',v.right));}else{box.append(thinkingVisual(tokens(v.left)),element('span','thinking-op',v.kind==='addition'?'+':'−'),thinkingVisual(tokens(v.right,'circle','red')));}return box;}
 if(v.kind==='chain'||v.kind==='equation'){box.classList.add('thinking-equation');const equation=element('span','thinking-equation-line');v.values.forEach((n,i)=>{if(i)equation.append(element('span','thinking-op',v.ops[i-1]));equation.append(n===null?element('span','thinking-question-mark','?'):thinkingVisual({kind:'number',n,large:true}));});if(v.kind==='chain')equation.append(element('span','thinking-op','='),element('span','thinking-question-mark','?'));box.append(equation);if(v.kind==='chain'&&interactive&&!v.grouped){box.removeAttribute('aria-hidden');const addition=v.ops[0]==='+';box.append(thinkingCountGroup(addition?v.total:v.values[0],'all',addition?0:v.values.slice(1).reduce((a,b)=>a+b,0)));}return box;}
 if(v.kind==='code'){box.classList.add('thinking-code');const legend=element('span','thinking-code-key');const shapes=['circle','square','triangle'];const codeShape=i=>{const art=thinkingVisual(shape(shapes[i],['red','blue','green'][i]));art.firstChild.setAttribute('viewBox','58 28 124 124');return art;};const codeDots=n=>{const art=thinkingVisual(tokens(n,'circle','purple'));art.firstChild.setAttribute('viewBox','40 20 160 160');return art;};v.values.forEach((n,i)=>{const item=element('span','thinking-key-item');item.append(codeShape(i),element('span','thinking-equals','='),codeDots(n));legend.append(item);});const expression=element('span','thinking-code-expression');v.terms.forEach((index,i)=>{if(i)expression.append(element('span','thinking-op',v.op==='+'?'+':'−'));expression.append(codeShape(index));});expression.append(element('span','thinking-op','='),element('span','thinking-question-mark','?'));box.append(legend,expression);}
 return box;}
function renderThinkingSample(){const {question,finished}=turn;if(question.skill==='sudoku'){ui.sample.replaceChildren();const filled=finished?question.model.holes.length:question.model.holes.filter(i=>turn.sudokuFilled?.[i]!==undefined).length;const status=element('p','sudoku-fill-progress',`Đã điền ${filled}/${question.model.holes.length} ô`);status.setAttribute('role','status');ui.sample.append(status,element('p','sudoku-select-note',finished?'':turn.sudokuCell===null?'Con chọn một ô để điền hoặc sửa nhé.':'Con chọn hình cho ô đang viền xanh nhé.'),renderSudokuGrid(question.model,finished));ui.sample.hidden=false;ui['answer-reveal'].replaceChildren();ui['answer-reveal'].hidden=true;return;}ui.sample.replaceChildren();ui.sample.hidden=finished||!question.model;if(!ui.sample.hidden)ui.sample.append(thinkingVisual(question.model,true));const reveal=ui['answer-reveal'];reveal.replaceChildren();reveal.hidden=!finished;if(finished){const correct=question.options.find(o=>o.text===question.answer);reveal.append(question.skill==='spatial-fit'?pieceFitResult(question):question.skill==='cube-count'?cubeStackVisual(question.model,true):question.skill==='one-detail'?oneDetailResult(question):thinkingVisual(correct.visual));}}
function renderThinkingKeepsakes(){ui.keepsakes.hidden=false;ui.keepsakes.append(element('p','keepsake-caption','Những điều con vừa khám phá'));const bed=element('div','keepsake-bed');for(const q of lesson.questions.slice(0,3)){const button=element('button','keepsake thinking-keepsake');button.type='button';button.setAttribute('aria-label',q.success);button.append(thinkingVisual(q.options.find(o=>o.text===q.answer).visual));button.addEventListener('click',()=>playLines([q.success],0,button));bed.append(button);}ui.keepsakes.append(bed);}
function thinkingLessonIcon(entry){if(entry.rhyme==='thinking-mirror')return thinkingVisual(mirrorPool[0].model);if(entry.rhyme==='thinking-balance')return thinkingVisual(balancePool[0].model);if(entry.rhyme==='thinking-odd-detail')return thinkingVisual(spotDifferencePool[0].options[0].visual);if(entry.rhyme==='thinking-piece-fit'){const icon=element('span','thinking-visual');icon.append(pieceFitResult(pieceFitPool[0]).querySelector('svg'));return icon;}if(entry.rhyme==='thinking-cube-count'){const icon=element('span','thinking-visual');icon.append(cubeStackVisual({heights:[[2,2],[1,1]]}).querySelector('svg'));return icon;}if(entry.rhyme==='thinking-one-detail')return oneDetailVisual({kind:'accessory',object:'hat',color:'red',bow:true,dots:false});if(entry.rhyme==='thinking-observe'){const box=element('span','thinking-visual'),art=thinkingSvg('svg',{viewBox:'0 0 160 160','aria-hidden':'true'});art.append(thinkingSvg('circle',{cx:65,cy:60,r:40,fill:'#e1f2c8',stroke:'#638847','stroke-width':12}),thinkingSvg('path',{d:'M95 92 136 136',stroke:'#986b42','stroke-width':22,'stroke-linecap':'round'}));box.append(art);return box;}if(entry.rhyme==='thinking-logic')return thinkingVisual(rings(['green','red','blue']));if(entry.rhyme==='thinking-sudoku')return sudokuIcon();if(entry.rhyme==='thinking-top-view')return thinkingVisual(rings(['green','red','blue','yellow','purple']));if(entry.rhyme==='thinking-number-stories')return numberStoryVisual({kind:'story-count',item:'strawberry',count:3});if(entry.rhyme.startsWith('thinking-arithmetic'))return thinkingVisual({kind:'number',n:entry.rhyme.endsWith('-30')?20:3});return thinkingVisual(shape('star','yellow'));}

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
 const phrase=element('span','word-join-phrase');phrase.append(element('span','',q.model.prefix),element('span',turn.finished?'word-filled':'word-gap',turn.finished?q.answer:'…'));box.append(phrase);ui.sample.append(box);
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
        for(let i=0;i<count;i++)svg.append(thinkingSvg('circle',{cx:start+(i%3)*13,cy:34+Math.floor(i/3)*15,r:5,fill:color,stroke:'#566455'}));
    };
    svg.append(thinkingSvg('rect',{x:4,y:14,width:100,height:71,rx:10,fill:'#eef4dc',stroke:'#9ab080'}),
        thinkingSvg('rect',{x:136,y:14,width:100,height:71,rx:10,fill:'#eef4dc',stroke:'#9ab080'}));
    model.groups.forEach((n,i)=>dots(n,model.groups.length===1?40:15+i*48,i?'#edbc63':'#72b7d1'));
    dots(model.rightPart,147,'#72b7d1');
    for(const [x,label] of [[120,'='],[189,'+'],[219,'?']])svg.append(thinkingSvg('text',{x,y:55,'text-anchor':'middle','font-size':20,'font-weight':900,fill:'#65472f'},label));
    return svg;
}

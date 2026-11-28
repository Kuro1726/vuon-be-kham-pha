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
const multiplicationPool=[[2,2],[3,2],[4,2],[3,3],[2,5],[4,3],[4,4]].map(([groups,perGroup])=>{
 const total=groups*perGroup;
 return tq(`multiply-${perGroup}x${groups}`,'multiplication','Có bao nhiêu quả dâu?',
  'Mỗi khay có số quả bằng nhau. Con đếm xem tất cả có bao nhiêu quả dâu nhé.',
  {kind:'multiplication-groups',groups,perGroup},[total,total-1,total+1].map(numeric),String(total),
  'Con đếm số quả trong một khay, rồi cộng số đó một lần cho mỗi khay nhé.',
  'Đúng rồi! Số quả mỗi khay nhân với số khay bằng số quả tất cả.');
});
function code(id,values,terms,op='+'){const ops=Array.isArray(op)?op:null,mainOp=ops?'-':op,total=terms.slice(1).reduce((a,idx,step)=>{const sym=ops?ops[step]:mainOp;return sym==='+'?a+values[idx]:a-values[idx];},values[terms[0]]);const prompt=mainOp==='+'?'Mỗi hình có số chấm riêng. Con cộng các hình ở dưới nhé.':'Mỗi hình có số chấm riêng. Con bớt theo các hình ở dưới nhé.';return tq(id,'symbols',mainOp==='+'?'Mật mã cộng hình':'Mật mã bớt hình',prompt,{kind:'code',values,terms,op:mainOp,...(ops?{ops}:{})},[total,Math.max(0,total-1),total+1].filter((n,i,a)=>a.indexOf(n)===i).map(numeric),String(total),'Con đếm chấm dưới từng hình, rồi tính theo dấu nhé.','Đúng rồi! Con đã giải được mật mã hình.');}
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
function missingQuestion(id,values,ops,answer){const sub=ops[0]==='−'||ops[0]==='-';return challenge(tq(id,sub?'subtraction':'addition','Điền số còn thiếu','Con tìm số hình còn thiếu để phép tính đúng nhé.',{kind:'equation',values,ops},[answer,Math.max(1,answer-1),answer+1].filter((n,i,a)=>a.indexOf(n)===i).map(numeric),String(answer),'Con đếm chấm dưới từng hình, rồi tính theo dấu nhé.',challengeSuccess));}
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
const arithmetic100Pool=[
 chainQuestion('100-add-24-15',[24,15],['+']),chainQuestion('100-add-37-26',[37,26],['+']),
 chainQuestion('100-add-48-35',[48,35],['+']),chainQuestion('100-add-25-15-18',[25,15,18],['+','+']),
 chainQuestion('100-sub-56-23',[56,23],['−']),chainQuestion('100-sub-64-18',[64,18],['−']),
 chainQuestion('100-sub-80-25-15',[80,25,15],['−','−']),
 chainQuestion('100-add-36-27-14',[36,27,14],['+','+']),
 chainQuestion('100-sub-95-38-17',[95,38,17],['−','−'])
].map(q=>({...q,model:{...q.model,grouped:true}}));
const missingNumbersPool=[
 missingQuestion('missing-14-29',[14,null,29],['+','='],15),
 missingQuestion('missing-18-35',[null,18,35],['+','='],17),
 missingQuestion('missing-24-50',[24,null,50],['+','='],26),
 missingQuestion('missing-19-45',[null,19,45],['+','='],26),
 missingQuestion('missing-32-17',[32,null,17],['−','='],15),
 missingQuestion('missing-45-19',[45,null,19],['−','='],26),
 missingQuestion('missing-13-22',[null,13,22],['−','='],35),
 missingQuestion('missing-38-75',[38,null,75],['+','='],37),
 missingQuestion('missing-82-36',[82,null,36],['−','='],46)
];
const code20Pool=[
 code('code20-add-1',[8,12,7],[0,1,2],'+'),code('code20-add-2',[14,9,11],[0,1,2],'+'),
 code('code20-add-3',[13,6,15],[0,0,2],'+'),code('code20-add-4',[16,14,8],[1,0,2],'+'),
 code('code20-mix-1',[15,12,8],[0,1,2],['+','-']),code('code20-mix-2',[18,9,14],[0,1,2],['-','+']),
 code('code20-sub-1',[28,9,7],[0,1,2],'-'),
 code('code20-mix-3',[24,15,9],[0,1,2],['+','-']),
 code('code20-mix-4',[32,14,8],[0,1,2],['-','+'])
].map(challenge);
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
function wordClueQuestion(id,title,prompt,hint,success,picture,prefix,answer,full,choices,joinTight=false){
 return {id,type:'word-complete',skill:'word-complete',title,prompt,spokenPrompt:prompt,sampleAudio:full,answerSpeech:full,answer,success,hint,model:{kind:'word-clue',picture,prefix,full,...(joinTight?{joinTight:true}:{})},options:choices.map(text=>({text}))};
}
const wordJoinPrompt='Con nhìn tranh, nghe tên rồi chọn từ điền vào chỗ trống nhé.';
const wordJoinSuccess='Đúng rồi! Con đã ghép được tên bức tranh.';
const wordJoinHint='Con nghe lại tên tranh rồi nhìn chữ còn thiếu nhé.';
[wordJoinPrompt,wordJoinSuccess,wordJoinHint].forEach(text=>thinkingSpeech.add(text));
const wordJoinPool=[
 ['papaya','đu','đủ',['đủ','gỗ','cá','cờ']],['cabinet','kệ','gỗ',['cờ','cá','gỗ','đủ']],
 ['fishpond','hồ','cá',['gỗ','đủ','cá','cờ']],['word-flag','lá','cờ',['cá','gỗ','đủ','cờ']],
 ['bowl','cái','bát',['bát','mèo','sen','sóc']],['fan','cái','quạt',['cá','quạt','sen','đủ']],
 ['lotus','bông','sen',['gỗ','cờ','sen','mèo']],['squirrel','con','sóc',['quạt','bát','đủ','sóc']]
].map(([picture,prefix,answer,choices],index)=>{const full=prefix+' '+answer;thinkingSpeech.add(full);return wordClueQuestion('words:complete-'+index,'Ghép từ theo tranh',wordJoinPrompt,wordJoinHint,wordJoinSuccess,picture,prefix,answer,full,choices);});
const rhymeJoinPrompt='Con nhìn tranh, nghe tên rồi chọn vần ghép thành tiếng nhé.';
const rhymeJoinSuccess='Đúng rồi! Con đã ghép được tiếng theo tranh.';
const rhymeJoinHint='Con nghe lại tên tranh rồi nhìn vần còn thiếu nhé.';
[rhymeJoinPrompt,rhymeJoinSuccess,rhymeJoinHint].forEach(text=>thinkingSpeech.add(text));
const rhymeJoinPool=[
 ['table','b','àn','bàn',['àn','am','en','át']],
 ['orange','c','am','cam',['am','an','on','im']],
 ['lamp','đ','èn','đèn',['èn','en','an','on']],
 ['bowl','b','át','bát',['át','at','út','ít']],
 ['hat','n','ón','nón',['ón','on','an','en']],
 ['bird','ch','im','chim',['im','em','am','om']],
 ['duck','v','ịt','vịt',['ịt','ít','út','át']],
 ['pen','b','út','bút',['út','ut','ít','át']],
 ['apple','t','áo','táo',['áo','ao','oi','ua']],
 ['elephant','v','oi','voi',['oi','ôi','ai','ao']]
].map(([picture,prefix,answer,full,choices],index)=>wordClueQuestion('words:rhyme-'+index,'Ghép vần thành tiếng',rhymeJoinPrompt,rhymeJoinHint,rhymeJoinSuccess,picture,prefix,answer,full,choices,true));
const wordLessons=[
 {rhyme:'words-picture-join',subject:'words',mapLabel:'Ghép từ',title:'Ghép từ theo tranh',intro:thinkingIntro,complete:thinkingComplete,words:[],questionPool:wordJoinPool,questions:wordJoinPool.slice(0,5)},
 {rhyme:'words-rhyme-join',subject:'words',mapLabel:'Ghép vần',title:'Ghép vần thành tiếng',intro:thinkingIntro,complete:thinkingComplete,words:[],questionPool:rhymeJoinPool,questions:rhymeJoinPool.slice(0,5)}
];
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

const balancePool = [[4,1,1],[5,1,2],[6,2,1],[7,2,2],[8,3,2],[9,4,1],[9,2,3],[11,5,4],[12,5,4]]
    .map(([total,leftPart,rightPart],index) => {
        const missing=total-rightPart;
        return tq('balance-'+index,'equal-groups','Hai bên bằng nhau',
            'Con chọn số chấm còn thiếu để hai bên có số chấm bằng nhau nhé.',
            {kind:'equal-groups',groups:index<2?[total]:[leftPart,total-leftPart],rightPart},
            [missing,missing-1,missing+1].map(numeric),String(missing),
            'Con đếm cả bên trái, rồi đếm tiếp từ số chấm đã có ở bên phải.',challengeSuccess);
    });
logicPool.push(
 matrixChallenge('matrix-3step','Ô nào còn thiếu?',[tokens(1,'triangle','green'),tokens(3,'triangle','green'),tokens(2,'star','yellow'),null],[sceneOption('bốn sao',tokens(4,'star','yellow')),sceneOption('ba sao',tokens(3,'star','yellow')),sceneOption('hai sao',tokens(2,'star','yellow'))],'bốn sao'),
 challenge(tq('pattern-abbc','pattern','Quy luật bốn hình',challengePrompt,{kind:'sequence',items:[circle,square,square,triangle,circle,square,square,null]},[sceneOption('tam giác',triangle),sceneOption('vuông',square),sceneOption('tròn',circle)],'tam giác','Con nhìn nhóm hình lặp lại nhé.',challengeSuccess))
);
numberStoryPool.push(
 numberStory('strawberries-hard-1','two-changes','Dâu trên đĩa lớn','strawberry',12,4,5,0,'Có tất cả mười hai quả dâu. Bé ăn bốn quả, rồi mẹ thêm năm quả. Cuối cùng có mấy quả dâu?'),
 numberStory('parking-hard-1','parking','Bãi xe buổi chiều','car',14,6,3,0,'Bãi có mười bốn xe. Sáu xe ra khỏi bãi, rồi ba xe mới vào. Cuối cùng bãi có mấy xe?')
);
twoStepPool.push(
 swapTask('swap-toys-c',['ball','car','teddy'],[['ball','teddy'],['car','teddy']],'Ban đầu là bóng, ô tô, gấu bông. Đổi bóng với gấu bông, rồi đổi ô tô với gấu bông. Con chọn hàng cuối cùng nhé.'),
 changeTask('robot-change-b','Robot đổi ba chi tiết',{kind:'robot',hat:'round',shirt:'red',bow:false},[{property:'hat',value:'square'},{property:'shirt',value:'green'},{property:'bow',value:true}],[{kind:'robot',hat:'square',shirt:'red',bow:true},{kind:'robot',hat:'round',shirt:'green',bow:true}],'Robot đổi mũ tròn sang mũ vuông, áo đỏ sang áo xanh lá và đeo thêm nơ. Con chọn robot sau khi thay nhé.')
);

const compareOpsPrompt='Con tính hai bên rồi chọn dấu lớn hơn, bé hơn hay bằng nhé.';
const compareOpsHint='Con tính kết quả bên trái trước, rồi tính bên phải và so sánh nhé.';
function evalExpr(expr){return expr.values.slice(1).reduce((n,v,i)=>expr.ops[i]==='+'?n+v:n-v,expr.values[0]);}
const compareOpsPool=[
 [[5,3],['+'],[9,2],['−']],
 [[4,6],['+'],[15,5],['−']],
 [[12,4],['−'],[5,5],['+']],
 [[14,7],['+'],[25,6],['−']],
 [[18,9],['+'],[30,3],['−']],
 [[26,8],['−'],[12,9],['+']],
 [[15,8,4],['+','+'],[32,7],['−']]
].map(([lv,lo,rv,ro],index)=>{
 const left={values:lv,ops:lo},right={values:rv,ops:ro},a=evalExpr(left),b=evalExpr(right);
 const sign=a>b?'>':a<b?'<':'=';
 return challenge(tq('compare-ops-'+index,'compare-ops','So sánh hai phép tính',compareOpsPrompt,{kind:'compare-ops',left,right},['<','=','>'].map(s=>sceneOption(s,{kind:'compare-sign',sign:s})),sign,compareOpsHint,challengeSuccess));
});

const patchPalette={r:'#ed7c79',b:'#67b7d7',y:'#f2ce69',g:'#8bc175',p:'#b19ada',t:'#59b9a8'};
const patchNames={r:'đỏ',b:'xanh dương',y:'vàng',g:'xanh lá',p:'tím',t:'ngọc'};
const patternPatchPrompt='Con nhìn quy luật màu của bảng rồi chọn mảnh ghép còn thiếu nhé.';
const patternPatchHint='Con nhìn từng hàng và từng cột xung quanh ô hỏi chấm để tìm màu đúng nhé.';
const patternPatchPool=[
 {cols:7,rows:5,hole:{r:1,c:3,w:3,h:2},fn:(r,c)=>['b','p','r'][(r+c)%3]},
 {cols:7,rows:5,hole:{r:2,c:3,w:3,h:2},fn:(r,c)=>['y','g','t'][(r+c)%3]},
 {cols:7,rows:5,hole:{r:1,c:2,w:3,h:2},fn:(r,c)=>['r','y','p'][(r*2+c)%3]},
 {cols:7,rows:5,hole:{r:2,c:2,w:3,h:2},fn:(r,c)=>['g','b','y','r'][(r+c)%4]},
 {cols:7,rows:5,hole:{r:1,c:3,w:3,h:2},fn:(r,c)=>['p','t','y'][(c+r*2)%3]},
 {cols:7,rows:5,hole:{r:2,c:3,w:3,h:2},fn:(r,c)=>['r','b','g','y'][(r*2+c)%4]},
 {cols:7,rows:5,hole:{r:1,c:2,w:3,h:2},fn:(r,c)=>['t','p','r','b'][(r+c*3)%4]}
].map((spec,index)=>{
 const grid=Array.from({length:spec.rows},(_,r)=>Array.from({length:spec.cols},(_,c)=>spec.fn(r,c)));
 const {r:hr,c:hc,w:hw,h:hh}=spec.hole;
 const target=grid.slice(hr,hr+hh).map(row=>row.slice(hc,hc+hw));
 const d1=target.map(row=>[row[1],row[2],row[0]]);
 const d2=[...target].reverse();
 const finalD2=JSON.stringify(d2)===JSON.stringify(target)||JSON.stringify(d2)===JSON.stringify(d1)?target.map(row=>[row[2],row[1],row[0]]):d2;
 const label=rows=>rows.map(row=>row.map(c=>patchNames[c]).join(' ')).join(' / ');
 const options=[target,d1,finalD2].map(rows=>sceneOption(label(rows),{kind:'patch-grid',rows}));
 return challenge(tq('pattern-patch-'+index,'pattern-patch','Mảnh ghép hoa văn',patternPatchPrompt,{kind:'pattern-patch',rows:grid,hole:spec.hole},options,options[0].text,patternPatchHint,challengeSuccess));
});

const waterReflectionPrompt='Con tìm bóng phản chiếu đúng của hình mẫu ở dưới mặt nước nhé.';
const waterReflectionHint='Bóng dưới nước bị lật ngược từ trên xuống dưới, nhưng bên trái và bên phải vẫn giữ nguyên nhé.';
const waterObjectLabels={house:'Ngôi nhà',sailboat:'Thuyền buồm',bus:'Xe buýt',tulip:'Bông hoa',fox:'Chú cáo',bird:'Chú chim',flag:'Lá cờ'};
const waterReflectionPool=['house','sailboat','bus','tulip','fox','bird','flag'].map((object,index)=>{
 const variants=[[false,true,'Bóng lật dọc'],[true,true,'Bóng lật ngược cả hai chiều'],[false,false,'Hình đứng thẳng']];
 const options=variants.map(([flipX,flipY,desc])=>sceneOption(`${waterObjectLabels[object]} - ${desc}`,{kind:'water-object',object,flipX,flipY}));
 return challenge(tq('water-reflection-'+index,'water-reflection','Phản chiếu bóng dưới nước',waterReflectionPrompt,{kind:'water-reflection',object},options,options[0].text,waterReflectionHint,challengeSuccess));
});

const numberSeqPrompt='Con tìm quy luật tăng hoặc giảm của dãy số rồi chọn số còn thiếu nhé.';
const numberSeqHint='Con xem hai số đứng cạnh nhau hơn kém nhau mấy đơn vị nhé.';
const numberSequencePool=[
 [[2,4,6,8,null],10],
 [[5,10,15,20,null],25],
 [[20,18,16,null,12],14],
 [[3,6,9,12,null],15],
 [[30,25,20,15,null],10],
 [[1,2,4,7,null],11],
 [[40,34,28,22,null],16],
 [[3,6,12,24,null],48],
 [[50,42,34,26,null],18]
].map(([items,answer],index)=>challenge(tq('number-seq-'+index,'number-sequence','Dãy số quy luật',numberSeqPrompt,{kind:'number-sequence',items},[answer,answer-2,answer+2].map(numeric),String(answer),numberSeqHint,challengeSuccess)));

const shadowPrompt='Bóng nào đúng là bóng của hình trên đây?';
const shadowHint='Con nhìn hướng quay và các nét nhô ra của hình mẫu nhé.';
const shadowSuccess='Đúng rồi, bóng khớp hoàn toàn với hình mẫu!';
const shadowMatchPool=[
 ['teapot',false],['snail',false],['duckling',false],['truck',false],
 ['whale',true],['shoe',true],['pitcher',true]
].map(([item,hard],index)=>{
 const q=tq('shadow-'+item,'shadow-match','Tìm bóng đúng',shadowPrompt,{kind:'shadow-object',item},[
  sceneOption('Mẫu bóng 1',{kind:'shadow-silhouette',item,variant:'match'}),
  sceneOption('Mẫu bóng 2',{kind:'shadow-silhouette',item,variant:'mirror'}),
  sceneOption('Mẫu bóng 3',{kind:'shadow-silhouette',item,variant:'alt'})
 ],'Mẫu bóng 1',shadowHint,hard?challengeSuccess:shadowSuccess);
 return hard?challenge(q):q;
});

const pathDirNames={R:'phải',L:'trái',U:'lên',D:'xuống'};
const pathLabel=dirs=>dirs.map(d=>pathDirNames[d]).join(', ');
const pathPrompt='Đường mũi tên nào đưa bạn nhỏ tới đích mà không đụng chướng ngại?';
const pathHint='Con đi từng bước theo mũi tên, tránh các ô có đá nhé.';
const pathGridPool=[
 ['path-1',3,3,[0,0],[2,2],[[0,1],[2,0]],'rabbit','carrot',['D','R','R','D'],['R','R','D','D'],['D','D','R','R'],false],
 ['path-2',3,3,[2,0],[0,2],[[1,0],[1,2]],'bee','flower',['R','U','U','R'],['U','U','R','R'],['R','R','U','U'],false],
 ['path-3',3,3,[0,2],[2,0],[[0,1],[2,1]],'puppy','bone',['D','L','L','D'],['L','L','D','D'],['D','D','L','L'],false],
 ['path-4',3,3,[1,0],[1,2],[[1,1],[0,2]],'duck','pond',['D','R','R','U'],['R','R'],['U','R','R','D'],false],
 ['path-5',4,4,[0,0],[3,3],[[0,1],[2,1],[1,3],[3,2]],'rabbit','carrot',['D','R','R','D','R','D'],['R','R','D','D','R','D'],['D','D','R','R','R','D'],true],
 ['path-6',4,4,[3,0],[0,3],[[2,0],[1,1],[2,3],[0,1]],'bee','flower',['R','R','U','U','U','R'],['U','U','R','R','R','U'],['R','R','R','U','U','U'],true],
 ['path-7',4,4,[0,3],[3,0],[[0,2],[2,1],[2,3],[3,1]],'puppy','bone',['D','L','L','L','D','D'],['L','L','L','D','D','D'],['D','D','L','L','L','D'],true]
].map(([id,rows,cols,start,goal,blocks,startIcon,goalIcon,good,bad1,bad2,hard])=>{
 const q=tq(id,'path-grid','Tìm đường đi',pathPrompt,{kind:'path-grid',rows,cols,start,goal,blocks,startIcon,goalIcon},[
  sceneOption(pathLabel(good),{kind:'path-arrows',dirs:good}),
  sceneOption(pathLabel(bad1),{kind:'path-arrows',dirs:bad1}),
  sceneOption(pathLabel(bad2),{kind:'path-arrows',dirs:bad2})
 ],pathLabel(good),pathHint,hard?challengeSuccess:shadowSuccess);
 return hard?challenge(q):q;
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
 ['pattern-patch','Hoa văn','Mảnh ghép hoa văn',patternPatchPool,4,'observe-shapes'],
 ['water-reflection','Bóng nước','Phản chiếu bóng dưới nước',waterReflectionPool,4,'observe-shapes'],
 ['shadow-match','Tìm bóng','Tìm đúng bóng của hình',shadowMatchPool,4,'observe-shapes'],
 ['arithmetic','Cộng trừ','Cộng trừ và số còn thiếu',arithmeticPool,6,'numbers'],
 ['number-stories','Chuyện số','Suy luận qua câu chuyện',numberStoryPool,4,'numbers'],
 ['cube-count','Đếm khối','Đếm khối lập phương',cubeCountPool,4,'numbers'],
 ['arithmetic-30','Dưới 30','Cộng trừ dưới 30',arithmetic30Pool,5,'numbers'],
 ['balance','Cân bằng','Hai bên bằng nhau',balancePool,4,'numbers'],
 ['arithmetic-100','Dưới 100','Cộng trừ dưới 100',arithmetic100Pool,5,'numbers'],
 ['missing-numbers','Tìm số ẩn','Tìm số còn thiếu',missingNumbersPool,5,'numbers'],
 ['compare-ops','So sánh','So sánh hai phép tính',compareOpsPool,5,'numbers'],
 ['multiply','Phép nhân','Làm quen với phép nhân',multiplicationPool,4,'numbers'],
 ['codes','Mật mã','Mật mã hình',codePool,5,'reasoning'],
 ['two-step','Hai bước','Thử thách hai bước',twoStepPool,4,'reasoning'],
 ['codes-advanced','Mật mã khó','Mật mã nâng cao',codeAdvancedPool,4,'reasoning'],
 ['codes-20','Mật mã lớn','Mật mã phép tính lớn',code20Pool,4,'reasoning'],
 ['number-sequence','Dãy số','Dãy số quy luật',numberSequencePool,5,'reasoning'],
 ['path-grid','Đường đi','Tìm đường đi trên lưới',pathGridPool,4,'reasoning'],
 ['sudoku','Sudoku','Sudoku hình 5 × 5',sudokuPool,3,'reasoning']
].map(([id,mapLabel,title,pool,roundSize,section])=>({rhyme:`thinking-${id}`,subject:'math',mapLabel,title,roundSize,section,intro:thinkingIntro,complete:thinkingComplete,words:[],questionPool:pool,legacyQuestions:pool.slice(0,7),questions:pool.slice(0,roundSize)}));
thinkingSpeech.add(thinkingHelp);
const ROUND_PICKERS={
 'thinking-piece-fit':(pool,size,pick)=>[pick(pool.slice(0,2)),pick(pool.slice(2,4)),pick(pool.slice(4,6)),pool[6]],
 'thinking-cube-count':(pool,size,pick)=>[pick(pool.slice(0,2)),pick(pool.slice(2,4)),pick(pool.slice(4,6)),pool[6]],
 'thinking-mirror':(pool,size,pick)=>[pick(pool.slice(0,2)),pick(pool.slice(2,4)),pick(pool.slice(4,6)),pool[6]],
 'thinking-multiply':(pool,size,pick)=>[pool[0],pick(pool.slice(1,3)),pick(pool.slice(3,5)),pick(pool.slice(5))],
 'thinking-odd-detail':pool=>[...shuffled(pool.slice(0,2)),...shuffled(pool.slice(2)).slice(0,3)],
 'thinking-balance':(pool,size,pick)=>[pick(pool.slice(0,2)),pick(pool.slice(2,4)),pick(pool.slice(4,7)),pick(pool.slice(7))],
 'thinking-compare-ops':(pool,size,pick)=>{const chosen=['<','=','>'].map(s=>pick(pool.filter(q=>q.answer===s)));return [...chosen,...shuffled(pool.filter(q=>!chosen.includes(q))).slice(0,size-chosen.length)];},
 'thinking-one-detail':pool=>['hat','bag'].flatMap(object=>shuffled(pool.filter(q=>q.model.object===object)).slice(0,2)),
 'thinking-sudoku':(pool,size,pick)=>[pick(pool.filter(q=>q.model.holes.length===5)),pick(pool.filter(q=>[6,7].includes(q.model.holes.length))),pick(pool.filter(q=>q.model.holes.length>=8))],
 'thinking-top-view':(pool,size,pick)=>[pick(pool.filter(q=>q.model.colors.length===2)),pick(pool.filter(q=>q.model.colors.length===3)),pick(pool.filter(q=>q.model.colors.length===4)),...shuffled(pool.filter(q=>q.model.colors.length===5))],
 'thinking-number-stories':(pool,size,pick)=>['two-changes','parking','hidden-balls','hidden-coins'].map(f=>pick(pool.filter(q=>q.model.family===f))),
 'thinking-two-step':(pool,size,pick)=>[pick(pool.filter(q=>q.model.kind==='swap-task'&&q.model.initial.includes('ball'))),pick(pool.filter(q=>q.model.kind==='swap-task'&&q.model.initial.includes('rabbit'))),pick(pool.filter(q=>q.model.kind==='change-task'&&q.model.initial.kind==='flag')),pick(pool.filter(q=>q.model.kind==='change-task'&&q.model.initial.kind==='robot'))],
 'thinking-logic':(pool,size,pick)=>{const available=pool.filter(q=>q.model?.kind!=='tower');const chosen=[['matrix'],['pattern'],['position','size']].map(skills=>pick(available.filter(q=>skills.includes(q.skill))));return [...chosen,...shuffled(available.filter(q=>!chosen.includes(q))).slice(0,size-chosen.length)];}
};
function chooseThinkingRound(entry,previous=[]){
 const size=entry.roundSize,pool=entry.questionPool,pick=items=>shuffled(items)[0];
 let chosen;
 if(ROUND_PICKERS[entry.rhyme])chosen=ROUND_PICKERS[entry.rhyme](pool,size,pick);
 else if(entry.rhyme.startsWith('thinking-arithmetic')||entry.rhyme==='thinking-missing-numbers'){const hard=pool.filter(q=>q.difficulty==='challenge'),available=hard.length>=size?hard:pool,adds=3;chosen=[...shuffled(available.filter(q=>q.skill==='addition')).slice(0,adds),...shuffled(available.filter(q=>q.skill==='subtraction')).slice(0,size-adds)];}
 else if(entry.rhyme.startsWith('thinking-codes')){const adds=size===4?2:3;chosen=[...shuffled(pool.filter(q=>q.model.op==='+')).slice(0,adds),...shuffled(pool.filter(q=>q.model.op!=='+')).slice(0,size-adds)];}
 else{const hard=pool.filter(q=>q.difficulty==='challenge');chosen=[...shuffled(hard).slice(0,Math.min(3,size)),...shuffled(pool.filter(q=>q.difficulty!=='challenge')).slice(0,Math.max(0,size-3))];if(chosen.length<size)chosen.push(...shuffled(pool.filter(q=>!chosen.includes(q))).slice(0,size-chosen.length));}
if(['thinking-sudoku','thinking-top-view','thinking-multiply'].includes(entry.rhyme))return chosen;
 chosen=shuffled(chosen);
 if(chosen.length>1&&chosen.every((q,i)=>q.id===previous[i]))[chosen[0],chosen[1]]=[chosen[1],chosen[0]];
 return chosen;
}

const thinkingWelcome='Cùng Thỏ chơi toán nhé! Con chạm vào một luống cây để bắt đầu.';
const phonicsWelcome='Cùng Thỏ học vần nhé! Con chạm vào một luống cây để bắt đầu.';
const thinkingCountLines=['Một.','Hai.','Ba.','Bốn.','Năm.','Sáu.','Bảy.','Tám.','Chín.'];
[thinkingWelcome,phonicsWelcome,...thinkingCountLines].forEach(text=>thinkingSpeech.add(text));
const nextEventQuestion=tq('ball-next','cause','Điều gì xảy ra tiếp?','Quả bóng đang lăn tới mép bàn. Con chọn chuyện có thể xảy ra tiếp nhé.',{kind:'event',index:0},[sceneOption('rơi xuống',{kind:'event',index:1}),sceneOption('bay lên',{kind:'event',index:2})],'rơi xuống','Bóng lăn ra khỏi mép bàn thì sẽ rơi xuống nhé.','Đúng rồi! Quả bóng rơi xuống dưới.');
observePool.push(nextEventQuestion);

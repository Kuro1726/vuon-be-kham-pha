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
 chainQuestion('100-sub-80-25-15',[80,25,15],['−','−'])
].map(q=>({...q,model:{...q.model,grouped:true}}));
const missingNumbersPool=[
 missingQuestion('missing-14-29',[14,null,29],['+','='],15),
 missingQuestion('missing-18-35',[null,18,35],['+','='],17),
 missingQuestion('missing-24-50',[24,null,50],['+','='],26),
 missingQuestion('missing-19-45',[null,19,45],['+','='],26),
 missingQuestion('missing-32-17',[32,null,17],['−','='],15),
 missingQuestion('missing-45-19',[45,null,19],['−','='],26),
 missingQuestion('missing-13-22',[null,13,22],['−','='],35)
];
const code20Pool=[
 code('code20-add-1',[8,12,7],[0,1,2],'+'),code('code20-add-2',[14,9,11],[0,1,2],'+'),
 code('code20-add-3',[13,6,15],[0,0,2],'+'),code('code20-add-4',[16,14,8],[1,0,2],'+'),
 code('code20-mix-1',[15,12,8],[0,1,2],['+','-']),code('code20-mix-2',[18,9,14],[0,1,2],['-','+']),
 code('code20-sub-1',[28,9,7],[0,1,2],'-')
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
 [[40,34,28,22,null],16]
].map(([items,answer],index)=>challenge(tq('number-seq-'+index,'number-sequence','Dãy số quy luật',numberSeqPrompt,{kind:'number-sequence',items},[answer,answer-2,answer+2].map(numeric),String(answer),numberSeqHint,challengeSuccess)));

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
 ['arithmetic','Cộng trừ','Cộng trừ và số còn thiếu',arithmeticPool,6,'numbers'],
 ['number-stories','Chuyện số','Suy luận qua câu chuyện',numberStoryPool,4,'numbers'],
 ['cube-count','Đếm khối','Đếm khối lập phương',cubeCountPool,4,'numbers'],
 ['arithmetic-30','Dưới 30','Cộng trừ dưới 30',arithmetic30Pool,5,'numbers'],
 ['balance','Cân bằng','Hai bên bằng nhau',balancePool,4,'numbers'],
 ['arithmetic-100','Dưới 100','Cộng trừ dưới 100',arithmetic100Pool,5,'numbers'],
 ['missing-numbers','Tìm số ẩn','Tìm số còn thiếu',missingNumbersPool,5,'numbers'],
 ['compare-ops','So sánh','So sánh hai phép tính',compareOpsPool,5,'numbers'],
 ['codes','Mật mã','Mật mã hình',codePool,5,'reasoning'],
 ['two-step','Hai bước','Thử thách hai bước',twoStepPool,4,'reasoning'],
 ['codes-advanced','Mật mã khó','Mật mã nâng cao',codeAdvancedPool,4,'reasoning'],
 ['codes-20','Mật mã lớn','Mật mã phép tính lớn',code20Pool,4,'reasoning'],
 ['number-sequence','Dãy số','Dãy số quy luật',numberSequencePool,5,'reasoning'],
 ['sudoku','Sudoku','Sudoku hình 5 × 5',sudokuPool,3,'reasoning']
].map(([id,mapLabel,title,pool,roundSize,section])=>({rhyme:`thinking-${id}`,subject:'math',mapLabel,title,roundSize,section,intro:thinkingIntro,complete:thinkingComplete,words:[],questionPool:pool,legacyQuestions:pool.slice(0,7),questions:pool.slice(0,roundSize)}));
thinkingSpeech.add(thinkingHelp);
const ROUND_PICKERS={
 'thinking-piece-fit':(pool,size,pick)=>[pick(pool.slice(0,2)),pick(pool.slice(2,4)),pick(pool.slice(4,6)),pool[6]],
 'thinking-cube-count':(pool,size,pick)=>[pick(pool.slice(0,2)),pick(pool.slice(2,4)),pick(pool.slice(4,6)),pool[6]],
 'thinking-mirror':(pool,size,pick)=>[pick(pool.slice(0,2)),pick(pool.slice(2,4)),pick(pool.slice(4,6)),pool[6]],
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
if(['thinking-sudoku','thinking-top-view'].includes(entry.rhyme))return chosen;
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
 if(v.kind==='reflection-grid'||v.kind==='equal-groups'){box.append(extraThinkingDiagram(v));return box;}
 if(['compare-ops','compare-sign'].includes(v.kind))return compareOpsVisual(v);
 if(['pattern-patch','patch-grid'].includes(v.kind))return patternPatchVisual(v);
 if(['water-reflection','water-object'].includes(v.kind))return waterReflectionVisual(v);
 if(v.kind==='number-sequence')return numberSequenceVisual(v);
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
function renderThinkingSample(){const {question,finished}=turn;if(question.skill==='sudoku'){ui.sample.replaceChildren();const filled=finished?question.model.holes.length:question.model.holes.filter(i=>turn.sudokuFilled?.[i]!==undefined).length;const status=element('p','sudoku-fill-progress',`Đã điền ${filled}/${question.model.holes.length} ô`);status.setAttribute('role','status');ui.sample.append(status,element('p','sudoku-select-note',finished?'':turn.sudokuCell===null?'Con chọn một ô để điền hoặc sửa nhé.':'Con chọn hình cho ô đang viền xanh nhé.'),renderSudokuGrid(question.model,finished));ui.sample.hidden=false;ui['answer-reveal'].replaceChildren();ui['answer-reveal'].hidden=true;return;}ui.sample.replaceChildren();ui.sample.hidden=finished||!question.model;if(!ui.sample.hidden)ui.sample.append(thinkingVisual(question.model,true));const reveal=ui['answer-reveal'];reveal.replaceChildren();reveal.hidden=!finished;if(finished){const correct=question.options.find(o=>o.text===question.answer);reveal.append(question.skill==='spatial-fit'?pieceFitResult(question):question.skill==='cube-count'?cubeStackVisual(question.model,true):question.skill==='one-detail'?oneDetailResult(question):thinkingVisual(correct.visual));}}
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
 'thinking-missing-numbers':()=>thinkingIconSvg(art=>art.append(thinkingSvg('rect',{x:25,y:25,width:110,height:110,rx:22,fill:'#e2efd5',stroke:'#638847','stroke-width':10}),thinkingSvg('text',{x:80,y:107,'text-anchor':'middle','font-size':80,'font-weight':900,fill:'#65472f'},'?'))),
 'thinking-codes-20':()=>thinkingVisual(shape('diamond','purple')),
 'thinking-pattern-patch':()=>patternPatchVisual({kind:'patch-grid',rows:[['b','p','r'],['y','g','t']]}),
 'thinking-water-reflection':()=>waterReflectionVisual({kind:'water-reflection',object:'sailboat'}),
 'thinking-compare-ops':()=>compareOpsVisual({kind:'compare-sign',sign:'≷'}),
 'thinking-number-sequence':()=>thinkingVisual({kind:'number',n:24})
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

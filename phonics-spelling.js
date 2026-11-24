// Only played after a correct answer, never as a pre-answer clue.
const spellingPlans={
 ai:['a','i','ai'],tai:['a','i','ai','tờ','ai','tai'],chai:['a','i','ai','chờ','ai','chai'],
 an:['a','nờ','an'], am:['a','mờ','am'], en:['e','nờ','en'], at:['a','tờ','at'], on:['o','nờ','on'],
 'bàn':['a','nờ','an','bờ','an','ban','huyền','bàn'],
 'đàn':['a','nờ','an','đờ','an','đan','huyền','đàn'],
 cam:['a','mờ','am','cờ','am','cam'],
 'thảm':['a','mờ','am','thờ','am','tham','hỏi','thảm'],
 'đèn':['e','nờ','en','đờ','en','đen','huyền','đèn'],
 sen:['e','nờ','en','sờ','en','sen'],
 'bát':['a','tờ','at','bờ','at','bát'],
 'quạt':['a','tờ','at','quờ','at','quát','nặng','quạt'],
 'nón':['o','nờ','on','nờ','on','non','sắc','nón'],
 lon:['o','nờ','on','lờ','on','lon'],
 im:['i','mờ','im'],it:['i','tờ','it'],ut:['u','tờ','ut'],uc:['u','cờ','uc'],oc:['o','cờ','oc'],
 chim:['i','mờ','im','chờ','im','chim'],tim:['i','mờ','im','tờ','im','tim'],
 'vịt':['i','tờ','it','vờ','it','vít','nặng','vịt'],
 'mít':['i','tờ','it','mờ','it','mít'],
 'bút':['u','tờ','ut','bờ','ut','bút'],'nút':['u','tờ','ut','nờ','ut','nút'],
 'cúc':['u','cờ','uc','cờ','uc','cúc'],'trúc':['u','cờ','uc','trờ','uc','trúc'],
 'cóc':['o','cờ','oc','cờ','oc','cóc'],'sóc':['o','cờ','oc','sờ','oc','sóc'],
 ao:['a','o','ao'],'táo':['a','o','ao','tờ','ao','tao','sắc','táo'],'cáo':['a','o','ao','cờ','ao','cao','sắc','cáo'],
 oi:['o','i','oi'],voi:['o','i','oi','vờ','oi','voi'],'còi':['o','i','oi','cờ','oi','coi','huyền','còi'],
 ua:['u','a','ua'],cua:['u','a','ua','cờ','ua','cua'],'rùa':['u','a','ua','rờ','ua','rua','huyền','rùa'],
 em:['e','mờ','em'],kem:['e','mờ','em','kờ','em','kem'],tem:['e','mờ','em','tờ','em','tem'],
};
function spellingTargets(){
 if(lesson.subject==='math')return [];
 const q=turn.question;
 const words=q.type==='pair'?q.correctTexts:[q.answerSpeech??q.sampleAudio??q.answer];
 return [...new Set(words)].filter(word=>lesson.words.some(item=>item.text===word)&&spellingPlans[word]);
}
function spellingLines(){return turn.finished?spellingTargets().map(word=>'spell:'+word):[];}
function renderSpellingResult(){
 const box=document.getElementById('spelling-result'),targets=spellingTargets();box.replaceChildren();
 box.hidden=lesson.subject==='math'||!turn.finished||targets.length===0;if(box.hidden)return;
 box.append(element('p','spelling-caption','Cùng Thỏ đánh vần'));
 for(const word of targets){const line=element('p','spelling-line');line.append(element('strong','',word),element('span','',spellingPlans[word].join(' · ')));box.append(line);}
 ui.sample.hidden=true;ui['answer-reveal'].hidden=true;ui.repeat.textContent='Nghe Thỏ đánh vần';
}

const learningSpeech=new Set([questionInstructions.sort,questionInstructions.pair,questionInstructions['read-word'],questionInstructions.memory]);

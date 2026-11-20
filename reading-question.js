'use strict';
// Browser-managed recognition. No saved audio, transcript log, paid API or accuracy score.
let readWordSession=null;
function normalizeReadWord(text){return String(text??'').normalize('NFC').toLocaleLowerCase('vi').replace(/[^\p{L}\p{M}\s]/gu,' ').trim().replace(/\s+/g,' ');}
function stopReadWord(){const session=readWordSession;if(!session)return;readWordSession=null;clearTimeout(session.timer);try{session.recognizer.abort();}catch{}if(session.button?.isConnected){session.button.disabled=false;session.button.setAttribute('aria-pressed','false');session.button.textContent='Bấm để đọc';}}
document.addEventListener('learning-screen-change',stopReadWord);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReadWord();});
window.addEventListener('pagehide',stopReadWord);
function useReadingPicture(){
 stopReadWord();if(stage!=='question'||turn.finished||turn.question.type!=='read-word')return;
 const q=lesson.questionPool.find(q=>!q.retired&&q.type==='word-picture'&&q.answer===turn.question.answer);if(!q)return;
 const base=lesson.questions[questionIndex];writeRun(lesson,lesson.questions,bloomed,{questionId:base.id,practiceQuestionId:q.id,optionOrder:q.options.map((_,i)=>i),selected:[],misses:turn.misses,needsIndependentTry:turn.needsIndependentTry===true});
 openQuestion();ui.feedback.textContent='Máy chưa nghe được. Con tìm tranh thay thế nhé.';
}
function renderReadWordQuestion(){
 stopReadWord();ui.choices.replaceChildren();ui.choices.hidden=true;ui.sample.replaceChildren();ui.sample.hidden=false;ui.primary.hidden=true;ui['answer-instruction'].hidden=true;
 ui.repeat.textContent='Nghe từ mẫu';ui.repeat.hidden=false;ui.help.disabled=false;
 const box=element('div','reading-question'),image=element('span','reading-word-picture');image.append(artwork(turn.question.modelPicture));
 const target=element('strong','reading-word-target',turn.question.answer),mic=element('button','reading-word-mic','Bấm để đọc');mic.type='button';mic.disabled=turn.answerLocked===true;mic.setAttribute('aria-pressed','false');
 const status=element('p','reading-word-status','Con đọc một từ giống trong tranh nhé.');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const fallback=element('button','reading-word-fallback','Tìm tranh thay thế');fallback.type='button';fallback.hidden=true;fallback.addEventListener('click',useReadingPicture);
 const note=element('p','reading-word-note','Nhận giọng của trình duyệt, có thể xử lý qua mạng. Thỏ có thể nghe nhầm.');box.append(image,target,mic,status,fallback,note);ui.sample.append(box);
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Recognition){mic.disabled=true;status.textContent='Trình duyệt này chưa hỗ trợ nghe từ. Con tìm tranh thay thế nhé.';fallback.hidden=false;return;}
 mic.addEventListener('click',()=>{
  if(readWordSession){stopReadWord();status.textContent='Đã dừng nghe. Con có thể bấm để đọc lại.';return;}
  if(stage!=='question'||turn.finished)return;
  stopAudio();childFeedbackAudio.pause();buttonTap.pause();
  const current=turn;let recognizer;try{recognizer=new Recognition();}catch{status.textContent='Máy chưa bật được nhận giọng. Con tìm tranh thay thế nhé.';fallback.hidden=false;return;}const session={recognizer,button:mic,turn:current,heard:false,timer:null};readWordSession=session;
  const active=()=>readWordSession===session&&turn===current&&stage==='question'&&!turn.finished&&!document.hidden;
  const end=()=>{if(readWordSession===session)stopReadWord();};
  recognizer.lang='vi-VN';recognizer.continuous=false;recognizer.interimResults=false;recognizer.maxAlternatives=1;
  mic.setAttribute('aria-pressed','true');mic.textContent='Dừng nghe';status.textContent='Đang mở micro…';
  recognizer.onstart=()=>{if(!active())return;clearTimeout(session.timer);status.textContent='Thỏ đang nghe con đọc…';session.timer=setTimeout(()=>{if(!active())return;end();status.textContent='Thỏ chưa nghe rõ. Con bấm để đọc lại nhé.';fallback.hidden=false;},9000);};
  recognizer.onresult=event=>{
   if(!active())return;
   const result=event.results?.[event.resultIndex??0];if(!result?.isFinal)return;
   session.heard=true;const heard=normalizeReadWord(result[0]?.transcript);end();
   if(!heard){status.textContent='Thỏ chưa nghe rõ. Con thử đọc lại nhé.';return;}
   if(heard===normalizeReadWord(current.question.answer)){
    trackPlay('Tập đọc: Thỏ nghe đúng từ');checkAnswer(current.options[0]);return;
   }
   // A transcript mismatch asks for another try; it is not a diagnosis of pronunciation.
   current.misses++;current.needsIndependentTry=true;saveTurnDraft();
   status.textContent=heard.split(' ').length<=4?`Thỏ nghe “${heard}”. Con thử đọc lại từ trong tranh nhé.`:'Thỏ chưa nghe rõ một từ. Con thử lại nhé.';
   trackPlay('Tập đọc: thử lại từ');
  };
  recognizer.onerror=event=>{
   if(!active())return;session.heard=true;end();
   if(['not-allowed','service-not-allowed'].includes(event.error))status.textContent='Máy chưa cho phép dùng micro. Con có thể tìm tranh thay thế.';
   else if(event.error==='no-speech')status.textContent='Thỏ chưa nghe thấy. Con bấm micro để đọc lại nhé.';
   else status.textContent='Máy chưa nghe được lúc này. Con thử lại hoặc tìm tranh thay thế nhé.';
   fallback.hidden=false;
  };
  recognizer.onend=()=>{if(!active())return;const heard=session.heard;end();if(!heard){status.textContent='Thỏ chưa nghe rõ. Con bấm để đọc lại nhé.';fallback.hidden=false;}};
  try{recognizer.start();session.timer=setTimeout(()=>{if(!active())return;end();status.textContent='Thỏ chưa nghe rõ. Con bấm để đọc lại nhé.';fallback.hidden=false;},20000);}catch{end();status.textContent='Máy chưa bật được micro. Con tìm tranh thay thế nhé.';fallback.hidden=false;}
 });
}

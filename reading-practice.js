// Local recording only. No speech service, upload, transcript storage or background capture.
let readingCapture=null,readingStream=null,readingTimer=null,readingUrl=null,readingSession=0;
const readingPlayback=new Audio();
function clearReadingPractice(){readingSession++;if(readingCapture)gardenMusic.setDucked(false);clearTimeout(readingTimer);readingPlayback.pause();if(readingCapture&&readingCapture.state!=='inactive')readingCapture.stop();readingCapture=null;readingStream?.getTracks().forEach(t=>t.stop());readingStream=null;if(readingUrl)URL.revokeObjectURL(readingUrl);readingUrl=null;document.getElementById('reading-practice').hidden=true;}
document.addEventListener('learning-screen-change',clearReadingPractice);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearReadingPractice();else if(typeof turn!=='undefined'&&turn?.finished&&stage==='question')renderReadingPractice();});
window.addEventListener('pagehide',clearReadingPractice);
function renderReadingPractice(){
 const box=document.getElementById('reading-practice');box.replaceChildren();box.hidden=lesson.subject==='math'||!turn.finished;if(box.hidden)return;
 const word=spellingTargets().find(w=>lesson.words.some(item=>item.text===w))||lesson.words[0]?.text;if(!word){box.hidden=true;return;}
 box.append(element('p','reading-target',`Con đọc lại: “${word}”`));
 const actions=element('div','reading-actions'),record=element('button','reading-record','Thu giọng con'),replay=element('button','reading-play','Nghe giọng con'),status=element('p','reading-status','Chỉ ghi âm trên thiết bị.');status.setAttribute('role','status');record.type=replay.type='button';replay.disabled=true;actions.append(record,replay);box.append(actions,status);
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){record.disabled=true;status.textContent='Thiết bị này chưa hỗ trợ ghi âm. Con vẫn có thể đọc cùng Thỏ nhé.';return;}
 record.addEventListener('click',async()=>{
  if(readingCapture&&readingCapture.state==='recording'){readingCapture.stop();return;}
  const request=++readingSession;readingPlayback.pause();if(readingUrl)URL.revokeObjectURL(readingUrl);readingUrl=null;replay.disabled=true;record.disabled=true;stopAudio();childFeedbackAudio.pause();status.textContent='Đang xin quyền micro…';
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false});if(request!==readingSession){stream.getTracks().forEach(t=>t.stop());return;}readingStream=stream;
   const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t));const recorder=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);readingCapture=recorder;const chunks=[];
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
   const finish=()=>{clearTimeout(readingTimer);stream.getTracks().forEach(t=>t.stop());if(readingCapture===recorder){readingCapture=null;readingStream=null;}if(request===readingSession){gardenMusic.setScene(stage==='question'&&turn?.finished?'success':stage);gardenMusic.setDucked(false);}};
   recorder.onerror=()=>{finish();if(request===readingSession){record.disabled=false;record.textContent='Thu giọng con';status.textContent='Chưa ghi âm được. Con thử lại cùng người lớn nhé.';}};
   recorder.onstop=()=>{finish();if(request!==readingSession)return;record.disabled=false;record.textContent='Ghi âm lại';record.removeAttribute('aria-pressed');if(!chunks.length){status.textContent='Chưa có bản ghi. Con thử lại nhé.';return;}readingUrl=URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType||mime||'audio/webm'}));readingPlayback.src=readingUrl;replay.disabled=false;status.textContent='Đã ghi âm trên máy. Bấm Nghe giọng con để nghe lại nhé.';};
   recorder.start(200);record.disabled=false;record.textContent='Dừng ghi âm';record.setAttribute('aria-pressed','true');status.textContent='Đang nghe con đọc…';gardenMusic.setScene('question');gardenMusic.setDucked(true);trackPlay('Ghi âm tập đọc trên thiết bị');readingTimer=setTimeout(()=>{if(recorder.state==='recording')recorder.stop();},6000);
  }catch{if(request!==readingSession)return;record.disabled=false;record.textContent='Thu giọng con';status.textContent='Micro chưa được cho phép. Con vẫn nghe và đọc cùng Thỏ được nhé.';}
 });
 replay.addEventListener('click',()=>{if(!readingUrl)return;stopAudio();readingPlayback.volume=voiceVolume;readingPlayback.currentTime=0;readingPlayback.play().catch(()=>{status.textContent='Chưa nghe lại được. Con thử bấm lại nhé.';});});
}

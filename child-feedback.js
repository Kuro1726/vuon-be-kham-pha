const childFeedbackAudio=new Audio();
function playChildFeedback(kind){if(!soundOn||document.hidden)return;childFeedbackAudio.pause();childFeedbackAudio.src=audioFile(kind==='retry'?'cue:try-again':'cue:applause');childFeedbackAudio.volume=speaker.paused?.55:.28;childFeedbackAudio.play().catch(()=>{});}
document.addEventListener('learning-screen-change',()=>{childFeedbackAudio.pause();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)childFeedbackAudio.pause();});

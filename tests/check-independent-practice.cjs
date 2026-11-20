const assert=require('node:assert/strict');
const path=require('node:path');
const puppeteer=require(require.resolve('puppeteer-core',{paths:[process.cwd(),path.join(process.cwd(),'.tools/hyperframes')]}));
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',headless:true});
 try{
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:390,height:844});await page.goto(process.env.GAME_URL||'http://127.0.0.1:4174',{waitUntil:'networkidle0'});
  await page.evaluate(()=>{
   soundOn=false;localStorage.clear();sessionRuns.clear();sessionProgress.clear();sessionCompleted.clear();
   window.solveAttempt=()=>{const current=turn;let guard=0;while(turn===current&&!turn.finished&&guard++<12){let options=turn.options.filter(optionIsCorrect);if(turn.question.type==='memory')options=options.filter(o=>!turn.memoryOpen.includes(turn.options.indexOf(o)));if(turn.question.type==='pair')options=options.filter(o=>!turn.selected?.includes(o));choose(options[0]);}if(guard>=12)throw Error('stuck '+current.question.id);};
  });
  const cases=await page.evaluate(()=>allLessons().flatMap(e=>e.questionPool.filter(q=>!q.retired&&q.skill!=='sudoku'&&q.type!=='read-word').map(q=>({rhyme:e.rhyme,id:q.id}))));
  let transfers=0;
  for(const item of cases){
   const changed=await page.evaluate(({rhyme,id})=>{
    const e=allLessons().find(e=>e.rhyme===rhyme),q=e.questionPool.find(q=>q.id===id);
    lesson={...e,questions:[q,...e.questionPool.filter(x=>x!==q&&!x.retired).slice(0,e.subject==='math'?e.roundSize-1:4)]};
    questionIndex=bloomed=0;writeRun(lesson,lesson.questions,0);openQuestion();
    if(q.type==='pair'||q.type==='memory')choose(turn.options.find(optionIsCorrect));
    choose(turn.options.find(o=>!optionIsCorrect(o)));
    if(turn.finished||bloomed!==0||!turn.needsIndependentTry)throw Error('guess rewarded '+id);
    if(document.querySelector('.choice.tried,.choice.guided'))throw Error('elimination hint '+id);
    if(q.type==='pair'&&turn.selected.length)throw Error('pair correctness oracle');
    const oldOrder=turn.options.map(o=>o.text),isTarget=text=>q.type==='pair'?q.correctTexts.includes(text):text===(q.type==='build'?q.answer[0]:q.answer);
    solveAttempt();if(turn.finished||bloomed)throw Error('assisted answer rewarded '+id);
    if(turn.question.id===id&&turn.options.every((o,i)=>isTarget(o.text)===isTarget(oldOrder[i])))throw Error('target position unchanged '+id);
    const different=turn.question.id!==id;
    if(readRun(lesson).ids[0]!==id)throw Error('deck replaced '+id);
    solveAttempt();if(!turn.finished||bloomed!==1)throw Error('independent pass failed '+id);
    return different;
   },item);if(changed)transfers++;
  }
  // Store a transfer question and resume exactly the same prompt/order after reload.
  const expected=await page.evaluate(()=>{const e=thinkingLessons.find(e=>e.rhyme==='thinking-arithmetic-30');enterLesson(e,true);choose(turn.options.find(o=>!optionIsCorrect(o)));solveAttempt();if(turn.question.id===lesson.questions[0].id)throw Error('no transfer');return {id:turn.question.id,order:turn.options.map(o=>o.text),deck:readRun(lesson).ids};});
  await page.reload({waitUntil:'networkidle0'});assert.deepEqual(await page.evaluate(()=>{soundOn=false;enterLesson(thinkingLessons.find(e=>e.rhyme==='thinking-arithmetic-30'));return {id:turn.question.id,order:turn.options.map(o=>o.text),deck:readRun(lesson).ids};}),expected);
  await page.evaluate(()=>{choose(turn.options.find(o=>!optionIsCorrect(o)));if(!turn.needsIndependentTry)throw Error('practice miss untracked');});
  await page.reload({waitUntil:'networkidle0'});assert.equal(await page.evaluate(()=>{soundOn=false;enterLesson(thinkingLessons.find(e=>e.rhyme==='thinking-arithmetic-30'));return turn.needsIndependentTry&&bloomed===0&&!turn.finished;}),true);
  // Actual DOM taps: a rapid sweep across all answers cannot claim a flower.
  await page.evaluate(()=>{enterLesson(thinkingLessons.find(e=>e.rhyme==='thinking-arithmetic-30'),true);const wrong=turn.options.findIndex(o=>!optionIsCorrect(o));ui.choices.children[wrong].click();for(let k=0;k<12;k++)for(const b of ui.choices.children)b.click();if(turn.finished||bloomed||!turn.needsIndependentTry||!turn.answerLocked)throw Error('tap burst bypassed');});
  await page.waitForFunction(()=>!turn.answerLocked);assert.equal(await page.$$eval('#choices button',bs=>bs.every(b=>!b.disabled)),true);
  // A timer from an abandoned question cannot touch a newly opened level.
  await page.evaluate(()=>{ui.choices.children[turn.options.findIndex(o=>!optionIsCorrect(o))].click();enterLesson(lessons[0],true);window.freshTurn=turn;});await new Promise(r=>setTimeout(r,750));assert.equal(await page.evaluate(()=>turn===freshTurn&&!turn.answerLocked&&!turn.finished),true);
  assert.deepEqual(errors,[]);console.log(`PASS ${cases.length} non-Sudoku questions, ${transfers} different-question transfers, no pair/elimination oracle, draft reload, DOM tap bursts and stale timers`);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

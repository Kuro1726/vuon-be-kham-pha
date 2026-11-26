'use strict';

function readStore(key, fallback = null) {
    try { const value = localStorage.getItem(key); return value === null ? fallback : value; } catch { return fallback; }
}
function writeStore(key, value) {
    try { localStorage.setItem(key, value); } catch {}
}

const sessionProgress = new Map();
const sessionCompleted = new Set();
const sessionRuns = new Map();

function roundSize(entry) { return entry.subject === 'math' ? (entry.roundSize??7) : entry.subject === 'words' ? 5 : 7; }
function runKey(entry) { return `vuon-van:round-v2:${entry.rhyme}`; }
function readRun(entry) {
    let saved = sessionRuns.get(entry.rhyme);
    try { saved = JSON.parse(readStore(runKey(entry), 'null')) ?? saved; } catch { /* Optional storage. */ }
    const size=roundSize(entry);
    if (!saved || saved.version !== 2 || !Array.isArray(saved.ids) ||
        !(entry.subject==='math'?[3,4,5,6,7]:entry.subject==='words'?[5]:[5,7]).includes(saved.ids.length) || new Set(saved.ids).size !== saved.ids.length ||
        !Number.isInteger(saved.done) || saved.done < 0 || saved.done > saved.ids.length ||
        saved.ids.some(id => !entry.questionPool.some(q => q.id === id))) return null;
    return saved;
}
function writeRun(entry, questions, done, draft = null) {
    const run = { version: 2, ids: questions.map(q => q.id), done, draft };
    sessionRuns.set(entry.rhyme, run);
    writeStore(runKey(entry), JSON.stringify(run));
    return run;
}


function saveTurnDraft() {
    if (stage !== 'question' || !turn || turn.finished) return;
    const chosen = Array.isArray(turn.selected) ? turn.selected : turn.selected ? [turn.selected] : [];
    writeRun(lesson, lesson.questions, bloomed, {
        questionId: lesson.questions[questionIndex].id,
        practiceQuestionId: turn.question.id === lesson.questions[questionIndex].id ? null : turn.question.id,
        optionOrder: turn.options.map(option => turn.question.options.indexOf(option)),
        selected: chosen.map(option => turn.options.indexOf(option)),
        letters: turn.letters, misses: turn.misses, guided: turn.guided,
        memoryOpen: turn.memoryOpen, tried: [...turn.tried],
        counted: turn.counted ? [...turn.counted] : [],
        sudokuFilled:turn.sudokuFilled, sudokuCell:turn.sudokuCell, boardNeedsReview:turn.boardNeedsReview===true, needsIndependentTry:turn.needsIndependentTry===true,
    });
}
function restoreTurnDraft() {
    const draft = readRun(lesson)?.draft;
    const options = turn.question.options;
    if(turn.question.retired)return;
    if (!draft || draft.questionId !== lesson.questions[questionIndex].id || !Array.isArray(draft.optionOrder) || draft.optionOrder.length !== options.length ||
        new Set(draft.optionOrder).size !== options.length || draft.optionOrder.some(i=>!Number.isInteger(i)||i<0||i>=options.length)) return;
    turn.options = draft.optionOrder.map(i=>options[i]);
    if (turn.question.type==='build' && typeof draft.letters==='string' && turn.question.answer.startsWith(draft.letters) && draft.letters.length<2) turn.letters=draft.letters;
    if (turn.question.type === 'thinking' && Array.isArray(draft.counted)) turn.counted = new Map(draft.counted.filter(pair=>Array.isArray(pair)&&/^(left|right|all)-[0-8]$/.test(pair[0])&&Number.isInteger(pair[1])&&pair[1]>0&&pair[1]<=9).slice(0,9));
    if(turn.question.skill==='sudoku'){const m=turn.question.model;turn.sudokuFilled={};if(draft.sudokuFilled&&typeof draft.sudokuFilled==='object')for(const i of m.holes)if(Number.isInteger(draft.sudokuFilled[i])&&draft.sudokuFilled[i]>=0&&draft.sudokuFilled[i]<5)turn.sudokuFilled[i]=draft.sudokuFilled[i];turn.sudokuCell=m.holes.includes(draft.sudokuCell)?draft.sudokuCell:null;turn.boardNeedsReview=draft.boardNeedsReview===true;}
    turn.misses=Number.isInteger(draft.misses)&&draft.misses>=0&&draft.misses<100?draft.misses:0;
    turn.guided=draft.guided===true;
    turn.needsIndependentTry=draft.needsIndependentTry===true||turn.misses>0||turn.guided;
    const validIndices = values => Array.isArray(values) ? [...new Set(values.filter(i=>Number.isInteger(i)&&i>=0&&i<options.length))].slice(0,2) : [];
    const selected=validIndices(draft.selected).map(i=>turn.options[i]);
    turn.selected=['pair','memory'].includes(turn.question.type)?selected:selected[0]??null;
    turn.memoryOpen=validIndices(draft.memoryOpen);
    turn.tried=new Set(Array.isArray(draft.tried)?draft.tried.filter(text=>options.some(o=>o.text===text)):[]);
}

function completionKey(rhyme) {
    return `vuon-van:${rhyme}:completed`;
}

function progressKey(rhyme) {
    return `vuon-van:${rhyme}:progress`;
}

function lessonProgress(entry) {
    const fallback = sessionProgress.get(entry.rhyme) ?? 0;
    const saved = readStore(progressKey(entry.rhyme));
    if (saved === null) return fallback;
    const count = Number(saved);
    return Number.isInteger(count) && count >= 0 && count <= (entry.subject==='words'?5:7) ? count : fallback;
}

function saveLessonProgress(entry, count) {
    const progress = Math.max(lessonProgress(entry), Math.min(entry.questions.length, count));
    sessionProgress.set(entry.rhyme, progress);
    writeRun(entry, entry.questions, count);
    if(count===entry.questions.length)sessionCompleted.add(entry.rhyme);
    writeStore(progressKey(entry.rhyme), String(progress));
    if (count === entry.questions.length) writeStore(completionKey(entry.rhyme), 'yes');
}

function wasCompleted(rhyme) {
    if(sessionCompleted.has(rhyme))return true;
    const remember=()=>{sessionCompleted.add(rhyme);return true;};
    if(readStore(completionKey(rhyme))==='yes')return remember();
    const entry=allLessons().find(item=>item.rhyme===rhyme);if(!entry)return false;
    // Old terminal counts prove a past flower, even during a replay; shorter new goals do not.
    const savedRun=readRun(entry);
    // Phonics decks grew from 5 to 7: a raw count of 5 only proves an old flower when no longer deck is saved.
    if(lessonProgress(entry)===(entry.subject==='math'?7:5)&&(entry.subject!=='phonics'&&entry.subject!=='rhyme'&&entry.subject!==undefined||!savedRun||savedRun.ids.length===5))return remember();
    if(entry.subject!=='math'&&entry.subject!=='words'&&lessonProgress(entry)===7)return remember();
    const run=savedRun;
    if(run&&run.done===run.ids.length)return remember();
    return false;
}

function bindProgressReset() {
    const resetProgressButton=document.getElementById('reset-all-progress');
    const resetProgressConfirm=document.getElementById('reset-progress-confirm');
    const resetProgressStatus=document.getElementById('reset-progress-status');
    function closeProgressReset(){resetProgressConfirm.hidden=true;resetProgressButton.setAttribute('aria-expanded','false');}
    resetProgressButton.addEventListener('click',()=>{
        resetProgressStatus.textContent='';resetProgressConfirm.hidden=false;
        resetProgressButton.setAttribute('aria-expanded','true');
        document.getElementById('reset-progress-cancel').focus();
    });
    document.getElementById('reset-progress-cancel').addEventListener('click',()=>{closeProgressReset();resetProgressButton.focus();});
    document.getElementById('audio-settings').addEventListener('toggle',event=>{if(!event.currentTarget.open)closeProgressReset();});
    document.getElementById('reset-progress-apply').addEventListener('click',()=>{
        const keys=new Set(allLessons().flatMap(entry=>[runKey(entry),progressKey(entry.rhyme),completionKey(entry.rhyme)]));
        keys.add('vuon-van:garden-page');keys.add('vuon-van:math-page');
        let storageFailed=false;
        try{
            for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(/^vuon-van:(?:round-v\d+:|[^:]+:(?:completed|progress)$)/.test(key))keys.add(key);}
            for(const key of keys)localStorage.removeItem(key);
            if (typeof resetStickers === 'function') resetStickers();
        }catch{storageFailed=true;}
        sessionRuns.clear();sessionProgress.clear();sessionCompleted.clear();
        gardenPositions.phonics=gardenPositions.math=gardenPage=0;
        turn=null;lesson=undefined;questionIndex=bloomed=0;
        closeProgressReset();openGarden();
        resetProgressStatus.textContent=storageFailed?'Đã reset trong phiên này. Trình duyệt chưa cho phép xóa dữ liệu đã lưu.':'Đã reset toàn bộ level ở cả hai khu.';
        resetProgressButton.focus();
        trackPlay('Reset toàn bộ tiến độ học vần và toán');
    });
}

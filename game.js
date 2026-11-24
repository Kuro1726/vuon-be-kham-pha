'use strict';

const ui = Object.fromEntries(
    ['garden', 'sound', 'sound-label', 'flower', 'panel', 'step', 'repeat', 'title', 'prompt', 'sample',
        'choices', 'feedback', 'answer-instruction', 'primary', 'secondary', 'answer-reveal', 'progress',
        'music', 'music-label', 'sound-icon', 'trail', 'celebration', 'help', 'rest', 'keepsakes', 'garden-pages']
        .map((id) => [id, document.getElementById(id)]),
);
let petals = [...ui.flower.querySelectorAll('.petals i')];
const flowerCenter = ui.flower.querySelector('.flower-center');
const speaker = new Audio();
let voiceVolume = 1;
let voiceRegion = 'bac';
let currentLineIsCue = false;
try {
    const region = localStorage.getItem('vuon-van:voice-region');
    if (region === 'bac' || (region === 'nam' && !document.querySelector('#voice-region option[value="nam"]').disabled)) voiceRegion = region;
    const saved = localStorage.getItem('vuon-van:voice-volume');
    if (saved !== null && saved.trim() !== '' && Number.isFinite(Number(saved))) {
        voiceVolume = Math.max(0, Math.min(1, Number(saved)));
    }
} catch { /* The game works without saved preferences. */ }
speaker.volume = voiceVolume;
const buttonTap = new Audio(audioFile('cue:button-tap'));
buttonTap.preload = 'auto';
const helpIntroLine = 'Nếu con cần giúp, chạm vào Thỏ nhé!';
let rabbitIntroduced = false;
const retryLine = 'Không sao đâu, con thử lại cùng Thỏ nhé!';
const modelLine = 'Thỏ làm mẫu nè! Con chạm vào thẻ có viền xanh nhé.';
const entryCue = 'cue:entry';
const pageCue = 'cue:page';
const successCue = 'cue:reward-pop';
const bloomCue = 'cue:reward-bloom';
const finishCue = 'cue:reward-finish';
const letterCue = 'cue:letter-place';
const rewardPraises = ['Giỏi lắm, con ơi!', 'Con làm được rồi!', 'Hay quá, con làm được rồi!', 'Tuyệt vời, con giỏi lắm!'];
const southernPraises = ['Giỏi lắm, con ơi!', 'Con làm được rồi!'];
function activePraises() { return voiceRegion === 'nam' ? southernPraises : rewardPraises; }
const samplePause = 550;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const gameSurface = document.querySelector('.game');
let audioOwner = null;
let lesson;
let stage = 'garden';
let soundOn = true;
let playback = 0;
let playbackTimer;
let questionIndex = 0;
let bloomed = 0;
let turn;
let praiseCursor = 0;
const sessionProgress = new Map();
const sessionCompleted = new Set();
const sessionRuns = new Map();
let gardenSubject = 'phonics';
try { if (localStorage.getItem('vuon-van:subject') === 'math') gardenSubject = 'math'; } catch {}
const gardenPositions = {phonics:0,math:0};
function getMapLessons() { return gardenSubject === 'math' ? thinkingLessons : [...lessons,...wordLessons]; }
function allLessons() { return [...lessons,...wordLessons,...thinkingLessons]; }
let gardenPage = 0;
try { const savedPage=Number(localStorage.getItem(gardenSubject === 'math' ? 'vuon-van:math-page' : 'vuon-van:garden-page')); if (Number.isInteger(savedPage) && savedPage >= 0) gardenPage=savedPage; } catch { /* Optional preference. */ }

function roundSize(entry) { return entry.subject === 'math' ? (entry.roundSize??7) : entry.subject === 'words' ? 5 : 7; }
function runKey(entry) { return `vuon-van:round-v2:${entry.rhyme}`; }
function readRun(entry) {
    let saved = sessionRuns.get(entry.rhyme);
    try { saved = JSON.parse(localStorage.getItem(runKey(entry)) ?? 'null') ?? saved; } catch { /* Optional storage. */ }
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
    try { localStorage.setItem(runKey(entry), JSON.stringify(run)); } catch { /* Keep the in-session deck. */ }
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
    try {
        const saved = localStorage.getItem(progressKey(entry.rhyme));
        if (saved === null) return fallback;
        const count = Number(saved);
        return Number.isInteger(count) && count >= 0 && count <= (entry.subject==='math'||entry.subject!=='words'?7:5) ? count : fallback;
    } catch {
        return fallback;
    }
}

function saveLessonProgress(entry, count) {
    const progress = Math.max(lessonProgress(entry), Math.min(entry.questions.length, count));
    sessionProgress.set(entry.rhyme, progress);
    writeRun(entry, entry.questions, count);
    if(count===entry.questions.length)sessionCompleted.add(entry.rhyme);
    try {
        localStorage.setItem(progressKey(entry.rhyme), String(progress));
        if (count === entry.questions.length) localStorage.setItem(completionKey(entry.rhyme), 'yes');
    } catch {
        // Session progress still works when persistent storage is unavailable.
    }
}

function wasCompleted(rhyme) {
    if(sessionCompleted.has(rhyme))return true;
    const remember=()=>{sessionCompleted.add(rhyme);return true;};
    try { if(localStorage.getItem(completionKey(rhyme))==='yes')return remember(); } catch {}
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

function enterLesson(entry, restart = false, startImmediately = true) {
    gardenSubject = entry.subject === 'math' ? 'math' : 'phonics';
    let run = readRun(entry);
    const legacy = lessonProgress(entry);
    if(wasCompleted(entry.rhyme)){try{localStorage.setItem(completionKey(entry.rhyme),'yes');}catch{}}
    if(!run&&!wasCompleted(entry.rhyme)&&legacy>0&&legacy<(entry.subject==='math'?7:5))run=writeRun(entry,entry.legacyQuestions??entry.questions,legacy);
    if (!restart && run && run.done < run.ids.length) {
        lesson = { ...entry, questions: run.ids.map(id => entry.questionPool.find(q => q.id === id)) };
        questionIndex = bloomed = run.done;
        openQuestion();
    } else {
        const questions = entry.subject === 'math' ? chooseThinkingRound(entry, run?.ids ?? []) : entry.subject==='words'?chooseWordRound(entry,run?.ids??[]):chooseRound(entry, run?.ids ?? []);
        lesson = { ...entry, questions };
        writeRun(entry, questions, 0);
        if(startImmediately){questionIndex=bloomed=0;openQuestion();}
        else openIntro();
    }
}

function audioFile(text) {
    // Stable filenames for the Vietnamese audio clips, including punctuation and accents.
    let hash = 2166136261;
    for (const character of text) {
        hash = Math.imul(hash ^ character.codePointAt(0), 16777619);
    }
    const filename = `${(hash >>> 0).toString(16)}.wav`;
    if(text.startsWith('spell:'))return `audio/spelling/${voiceRegion}/${filename}?v=spelling-1`;
    if(learningSpeech.has(text))return `audio/learning/${voiceRegion}/${filename}?v=single-tap-1`;
    if (thinkingSpeech.has(text)) return `audio/thinking/${voiceRegion}/${filename}?v=thinking-1`;
    if (text.startsWith('cue:')) return `audio/${filename}?v=voice-eef3b246`;
    return `audio/${voiceRegion === 'nam' ? 'nam' : 'bac'}/${filename}?v=garden-voice-2`;
}

function playButtonTap(soft = false, volumeScale = 1) {
    if (!soundOn || document.hidden) return;
    buttonTap.volume = (soft || !speaker.paused ? 0.25 : 0.65) * volumeScale;
    buttonTap.currentTime = 0;
    buttonTap.play().catch(() => { /* A fast second click can replace the first tap. */ });
}

document.addEventListener('click', (event) => {
    if (event.target.closest('#choices') && ui.choices.dataset.dragged === 'true') return;
    const button = event.target.closest('.game button, .masthead button, .game summary, #lesson-home, #lesson-reset, #subject-switch button, #math-sections button');
    if(button?.matches('.reading-record,.reading-play,.reading-word-mic'))return;
    if (!button) {
        // A completed tap on empty scenery gets one sound; dragging controls and links stay native.
        if (event.button === 0 && !event.target.closest('button, summary, input, select, textarea, a, label')) playButtonTap(false, 0.25);
        return;
    }
    if (button.disabled || button.matches('[data-farm-effect]') || (button === ui.help && stage === 'garden') || (button === ui.sound && soundOn)) return;
    playButtonTap(button.id === 'repeat' || button.matches('.answer-picture, .sorting-model, .model, .thinking-count-token') || Boolean(button.closest('#choices')));
}, { capture: true });

function stopAudio() {
    playback++;
    clearTimeout(playbackTimer);
    speaker.pause();
    speaker.onended = null;
    speaker.onerror = null;
    clearSpeaking();
}

function clearSpeaking() {
    audioOwner?.classList.remove('is-speaking');
    audioOwner?.removeAttribute('aria-busy');
    audioOwner = null;
    syncConfirmation();
    gardenMusic.setDucked(false);
}

function playLines(lines, pause = 0, owner = ui.repeat) {
    stopReadWord();
    stopAudio();
    if (!soundOn || lines.length === 0) return;

    const request = playback;
    audioOwner = owner;
    audioOwner.classList.add('is-speaking');
    audioOwner.setAttribute('aria-busy', 'true');
    syncConfirmation();
    gardenMusic.setDucked(true);
    let index = 0;
    const playNext = () => {
        if (request !== playback || index === lines.length) return;
        const line = lines[index++];
        currentLineIsCue = line.startsWith('cue:');
        speaker.volume = currentLineIsCue ? 1 : voiceVolume;
        speaker.preservesPitch=true;
        if('webkitPreservesPitch' in speaker)speaker.webkitPreservesPitch=true;
        speaker.defaultPlaybackRate=currentLineIsCue?1:.82;
        speaker.src = audioFile(line);
        speaker.playbackRate=currentLineIsCue?1:.82;
        speaker.onended = () => {
            if (request !== playback) return;
            if (index === lines.length) { clearSpeaking(); return; }
            if (pause > 0 && index === lines.length - 1) playbackTimer = setTimeout(playNext, pause);
            else if(!currentLineIsCue)playbackTimer=setTimeout(playNext,160);
            else playNext();
        };
        const onFailure = () => {
            if (request !== playback) return;
            stopAudio();
            ui.feedback.textContent = 'Chưa nghe được. Con chạm nút nghe để thử lại nhé.';
        };
        speaker.onerror = onFailure;
        speaker.play().catch(onFailure);
    };
    playNext();
}

function shuffled(options) {
    const result = [...options];
    for (let index = result.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
}

function element(tag, className, text = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
}

function artwork(name, className = '') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('artwork');
    if (className) svg.classList.add(className);
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `assets/garden-art.svg?v=ten-more-rhymes-1#${name}`);
    svg.append(use);
    return svg;
}

function icon(name) {
    const image = document.createElement('img');
    image.src = `assets/icons/${name}.svg`;
    image.alt = '';
    image.className = 'icon';
    return image;
}

function rhymeModel(interactive = true) {
    const model = element(interactive ? 'button' : 'span', interactive ? 'model' : 'model reference-model');
    if(!interactive){model.setAttribute('aria-label',`Thẻ mẫu vần ${lesson.rhyme}`);return model;}
    model.type='button';
    model.setAttribute('aria-label', `Nghe vần ${lesson.rhyme}`);
    model.addEventListener('click',()=>{trackPlay(`Nghe thẻ mẫu ${lesson.rhyme}`);playLines([lesson.rhyme],0,model);});
    return model;
}

function nextPraise(explanation) {
    const praises = activePraises();
    let praise;
    do { praise = praises[praiseCursor++ % praises.length]; }
    while (explanation.startsWith(praise));
    return praise;
}

function clearRewardFlights() {
    document.querySelectorAll('.reward-flight').forEach((tile) => {
        tile.getAnimations().forEach((animation) => animation.cancel());
        tile.remove();
    });
}

function flyReward(origin) {
    const destination = flowerCenter.getBoundingClientRect();
    const x = origin.x + origin.width / 2;
    const y = origin.y + origin.height / 2;
    const dx = destination.x + destination.width / 2 - x;
    const dy = destination.y + destination.height / 2 - y;
    const colors = ['#ff617d', '#ffa24d', '#ffdb4d', '#57d890', '#51baf3'];
    for (let index = 0; index < 5; index++) {
        const tile = element('i', 'reward-flight');
        tile.setAttribute('aria-hidden', 'true');
        tile.style.left = `${x}px`;
        tile.style.top = `${y}px`;
        tile.style.backgroundColor = colors[index];
        document.body.append(tile);
        const animation = tile.animate([
            { opacity: 0, transform: 'translate(0, 0) scale(.4) rotate(0)' },
            { opacity: 1, transform: `translate(${(index - 2) * 23}px, -30px) scale(1) rotate(${index * 35}deg)`, offset: .25 },
            { opacity: 1, transform: `translate(${dx}px, ${dy}px) scale(.5) rotate(${index * 90}deg)`, offset: .9 },
            { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(.2) rotate(${index * 90}deg)` },
        ], { duration: 780, delay: index * 35, easing: 'cubic-bezier(.2,.65,.3,1)' });
        animation.onfinish = () => tile.remove();
    }
}

function celebrate(origin = null) {
    if (reducedMotion.matches) return;
    const colors = ['#ff617d', '#ffa24d', '#ffdb4d', '#57d890', '#51baf3', '#7b72e8', '#bd73e8'];
    const count = stage === 'finish' ? 42 : 26;
    if (origin) flyReward(origin);
    for (let i = 0; i < count; i++) {
        const petal = element('i', '');
        petal.style.setProperty('--particle-color', colors[i % colors.length]);
        ui.celebration.append(petal);
        const x = (i % 2 ? 1 : -1) * (35 + (i % 6) * 28);
        const animation = petal.animate([
            { opacity: 0, transform: 'translate(0, 0) rotate(0)' },
            { opacity: 1, transform: `translate(${x * .6}px, -45px) rotate(${i * 25}deg)`, offset: .35 },
            { opacity: 0, transform: `translate(${x}px, 140px) rotate(${i * 40}deg)` },
        ], { duration: 1050, delay: (i % 3) * 45, easing: 'cubic-bezier(.2,.65,.4,1)' });
        animation.onfinish = () => petal.remove();
    }
    ui.flower.getAnimations().forEach((animation) => animation.cancel());
    ui.flower.animate([
        { scale: 1 },
        { scale: 1.12, offset: .45 },
        { scale: 1 },
    ], { duration: 540, easing: 'ease-out' });
    document.querySelector('.celebration-mark').animate([
        { transform: 'scale(.65)', opacity: 0 },
        { transform: 'scale(1.12)', opacity: 1, offset: .65 },
        { transform: 'scale(1)', opacity: 1 },
    ], { duration: 420, easing: 'ease-out' });
    document.querySelector('.rabbit').animate([
        { transform: 'translateY(0) rotate(0)' },
        { transform: 'translateY(-9px) rotate(-4deg)', offset: .45 },
        { transform: 'translateY(0) rotate(0)' },
    ], { duration: 520, easing: 'ease-out' });
}

function showScreen(title, prompt, presentation = '') {
    clearRewardFlights();
    ui.panel.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    ui.celebration.replaceChildren();
    gameSurface.dataset.stage = stage;
    gameSurface.dataset.subject = gardenSubject;
    document.body.dataset.subject=gardenSubject;
    document.documentElement.dataset.subject=gardenSubject;
    document.querySelector('meta[name="theme-color"]').content=gardenSubject==='math'?'#79ba9e':'#98c70d';
    gardenMusic.setScene(presentation === 'success' ? 'success' : stage);
    if (!reducedMotion.matches && stage !== 'garden') ui.panel.animate([
        { opacity: 0, transform: 'translateY(9px)' },
        { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 240, easing: 'cubic-bezier(.16,1,.3,1)' });
    ui.panel.dataset.presentation = presentation;
    document.getElementById('math-sections').hidden=stage!=='garden'||gardenSubject!=='math';
    ui.title.textContent = title;
    ui.prompt.textContent = prompt;
    ui.feedback.textContent = '';
    ui.feedback.removeAttribute('data-kind');
    document.getElementById('spelling-result').hidden=true;
    document.dispatchEvent(new Event('learning-screen-change'));
    ui.help.disabled = stage !== 'intro';
    ui.help.classList.remove('needs-help');
    ui.help.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    ui.rest.hidden = true;
    ui.keepsakes.hidden = true;
    ui.keepsakes.replaceChildren();
    ui['answer-instruction'].hidden = true;
    ui['answer-reveal'].hidden = true;
    ui['answer-reveal'].replaceChildren();
    ui.sample.replaceChildren();
    if (typeof resetFarmExplore === 'function') resetFarmExplore();
    ui.choices.replaceChildren();
    ui.choices.className = 'choices';
    delete ui.choices.dataset.touchGuide;
    ui.choices.removeAttribute('aria-label');
    ui['garden-pages'].hidden = true;
    ui['garden-pages'].replaceChildren();
    gameSurface.dataset.type = '';
    delete gameSurface.dataset.onboarding;
    if(stage==='question'&&lesson.subject!=='math'&&questionIndex<2)gameSurface.dataset.onboarding='true';
    ui.panel.insertBefore(document.getElementById('actions'),document.getElementById(presentation==='success'?'listening-tools':'spelling-result'));
    ui.sample.hidden = true;
    ui.choices.hidden = true;
    ui.step.hidden = true;
    delete ui.step.dataset.mode;
    ui.repeat.hidden = true;
    ui.repeat.textContent = 'Nghe lại';
    ui.primary.hidden = false;
    ui.primary.disabled = false;
    ui.primary.classList.remove('is-listening','next-play');
    ui.secondary.hidden = true;
    delete ui.primary.dataset.nextLesson;
    delete ui.secondary.dataset.action;
    ui.secondary.textContent = 'Về vườn';
    ui.title.focus({ preventScroll: true });
    window.scrollTo({top:0,left:0,behavior:'instant'});
}

function drawFlower() {
    const size=stage==='garden'?5:lesson.questions.length;
    if(petals.length!==size){const bed=ui.flower.querySelector('.petals');bed.replaceChildren(...Array.from({length:size},()=>element('i','')));petals=[...bed.children];}
    petals.forEach((petal, index) => petal.classList.toggle('bloom', index < bloomed));
    flowerCenter.textContent = stage === 'garden' ? '' : lesson.subject === 'math' ? '★' : lesson.subject==='words'?'abc':lesson.rhyme;
    ui.trail.replaceChildren();
    if (stage !== 'garden') for (let index = 0; index < lesson.questions.length; index++) {
        const item = element('li', index < bloomed ? 'complete' : '', String(index + 1));
        item.setAttribute('aria-label', `Câu ${index + 1}${index < bloomed ? ': đã xong' : ''}`);
        if (stage === 'question' && !turn.finished && index === questionIndex) {
            item.classList.add('current');
            item.setAttribute('aria-current', 'step');
        }
        ui.trail.append(item);
    }
    ui.progress.textContent = stage === 'garden' ? '' : `${bloomed}/${lesson.questions.length} cánh hoa`;
}

function renderMathSections(){
 const nav=document.getElementById('math-sections');nav.replaceChildren();if(gardenSubject!=='math')return;
 for(const section of thinkingSections){const button=element('button','');button.type='button';button.dataset.section=section.id;button.setAttribute('aria-label',section.title);button.append(element('span','math-section-symbol',section.symbol),element('span','',section.label));button.addEventListener('click',()=>{const view=ui.choices,index=thinkingLessons.findIndex(e=>e.section===section.id);view.scrollTo({left:Math.max(0,farmNodeX(index)-view.clientWidth/2),behavior:reducedMotion.matches?'instant':'smooth'});});nav.append(button);}
}
function syncMathSections(index){const section=thinkingLessons[index]?.section;document.querySelectorAll('#math-sections button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.section===section)));}

function openGarden() {
    stopAudio();
    stage = 'garden'; bloomed = 0;
    ui.help.setAttribute('aria-label','Chạm Thỏ để chào và xem Thỏ nhảy');ui.help.title='Chạm Thỏ để chào và xem Thỏ nhảy';
    showScreen('Trang trại của con', 'Chạm cây để cùng Thỏ chơi nhé!');
    ui.primary.hidden = true;
    ui.choices.hidden = false;
    ui.choices.classList.add('garden-map');
    const entries = getMapLessons();
    renderMathSections();
    document.querySelectorAll('#subject-switch button[data-subject]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.subject===gardenSubject)));
    const pages = entries.length;
    gardenPage = Math.max(0, Math.min(gardenPage, pages - 1));
    const trail = createFarmTrail(entries.length);
    ui.choices.append(trail);
    for (const [entryIndex, entry] of entries.entries()) {
        const completed = wasCompleted(entry.rhyme);
        const run = readRun(entry);
        const hasRun=run&&run.done<run.ids.length;
        const goal=hasRun?run.ids.length:roundSize(entry);
        const saved=hasRun?run.done:completed?goal:Math.min(goal,lessonProgress(entry));
        const inProgress=Boolean(hasRun)||(saved>0&&saved<goal);
        const card = element('button', `choice lesson-choice garden-plant ${completed ? 'is-complete' : inProgress ? 'is-in-progress' : 'is-new'}`);
        card.type = 'button'; card.dataset.rhyme = entry.rhyme;
        card.style.left = `${farmNodeX(entryIndex)}px`;
        card.style.top = `${entryIndex % 2 ? 27 : 70}%`;
        card.append(element('span', 'farm-level-number', String(entryIndex + 1)));
        const art = artwork(completed ? 'flower' : 'seedling', 'plant-art');
        const cropRow=element('span','crop-row');cropRow.setAttribute('aria-hidden','true');
        for(let i=0;i<3;i++)cropRow.append(artwork('seedling'));
        const sign = element('span', 'plant-sign', entry.mapLabel || entry.rhyme);
        if (entry.subject === 'math') {card.classList.add('thinking-node');const picture=thinkingLessonIcon(entry);picture.classList.add('thinking-node-picture');card.append(picture);}
        const state = completed ? inProgress ? `Chơi tiếp ${saved}/${goal}` : 'Hoa đã nở' : inProgress ? `Chơi tiếp ${saved}/${goal}` : 'Mầm mới';
        const status = element('span', 'plant-status', state);
        if (completed) status.prepend(icon('check-circle'));
        const progress = element('span', 'lesson-petals'); progress.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < goal; i++) progress.append(element('i', i < saved ? 'earned' : ''));
        card.append(cropRow, art, sign, status, progress);
        if(entry.subject==='math'){card.dataset.section=entry.section;sign.dataset.sectionLabel=thinkingSections.find(s=>s.id===entry.section).label;card.append(element('span','math-round-size',`${goal} ${entry.rhyme==='thinking-sudoku'?'bảng':'câu'}`));}
        card.setAttribute('aria-label', `${entry.subject === 'math'||entry.subject==='words' ? entry.title : 'Vần '+entry.rhyme}. ${state}. ${inProgress ? 'Chơi tiếp' : completed ? 'Chơi lượt mới' : 'Bắt đầu'}`);
        card.addEventListener('click', () => { trackPlay(`${inProgress ? 'Chơi tiếp' : 'Chọn'} vần ${entry.rhyme}`); enterLesson(entry); });
        trail.append(card);
    }
    const nav = ui['garden-pages']; nav.hidden = pages <= 1;
    const previous = element('button', 'garden-arrow', '←'); previous.type = 'button'; previous.id = 'garden-previous'; previous.disabled = gardenPage === 0; previous.setAttribute('aria-label', 'Vườn phía trước');
    const next = element('button', 'garden-arrow', '→'); next.type = 'button'; next.id = 'garden-next'; next.disabled = gardenPage === pages - 1; next.setAttribute('aria-label', 'Sang vườn bên cạnh');
    const position = element('span', 'garden-position', `Vườn ${gardenPage + 1}/${pages}`);
    previous.addEventListener('click', () => moveFarmRegion(-1));
    next.addEventListener('click', () => moveFarmRegion(1));
    nav.append(previous, position, next);
    const hint = element('span', 'farm-swipe-hint');
    hint.append(ui.help.querySelector('.rabbit-touch svg').cloneNode(true));
    const swipeArrow=icon('arrow-right');hint.append(swipeArrow, element('span', '', 'Kéo để khám phá'));
    hint.setAttribute('aria-hidden', 'true'); ui.panel.append(hint);
    if (typeof setupFarmExplore === 'function') setupFarmExplore();
    ui.help.disabled = false;
    drawFlower();
    ui.progress.replaceChildren(icon('plant'), element('span', '', `${entries.filter(entry => wasCompleted(entry.rhyme)).length}/${entries.length} hoa`));
}

function openIntro() {
    stage = 'intro';
    questionIndex = 0;
    bloomed = 0;
    showScreen(lesson.subject === 'math'||lesson.subject==='words' ? lesson.title : `Cùng Thỏ học vần ${lesson.rhyme}!`, lesson.intro, 'intro');
    ui.sample.hidden = false;
    if (lesson.subject === 'math') ui.sample.append(thinkingLessonIcon(lesson));
    else {const introModel=rhymeModel();introModel.textContent=lesson.rhyme;ui.sample.append(introModel);}
    ui.repeat.hidden = false;
    ui.primary.textContent = 'Chơi câu đầu →';
    drawFlower();
    playLines([entryCue, ...introduceRabbit(), ...(lesson.subject === 'math'||lesson.subject==='words' ? [] : [lesson.rhyme]), lesson.intro], samplePause);
}

function openQuestion(turnPage = false) {
    stage = 'question';
    const baseQuestion = lesson.questions[questionIndex];
    const draft = readRun(lesson)?.draft;
    const practice = draft?.questionId === baseQuestion.id ? lesson.questionPool.find(q => q.id === draft.practiceQuestionId && !q.retired) : null;
    const question = practice ?? baseQuestion;
    turn = {
        question,
        options: shuffled(question.options),
        audible: ['listen','picture','word-picture','sort','water','pair'].includes(question.type),
        selected: null,
        letters: '',
        misses: 0,
        guided: false,
        tried: new Set(),
        memoryOpen: [],
        finished: false,
    };

    restoreTurnDraft();
    showScreen(question.title, question.prompt, turnPage ? 'page' : '');
    gameSurface.dataset.type = question.type;
    ui.choices.dataset.touchGuide=String(lesson.subject!=='math'&&questionIndex<2);
    gameSurface.dataset.skill = question.skill || '';
    ui.step.hidden = false;
    ui.step.textContent = `${question.skill==='sudoku'?'Bảng':'Câu'} ${questionIndex + 1}/${lesson.questions.length}`;
    ui.step.dataset.mode=practice?'practice':'';
    ui.repeat.hidden = false;
    ui.help.disabled = false;
    ui.help.setAttribute('aria-label','Chạm vào Thỏ để được giúp');ui.help.title='Chạm vào Thỏ để được giúp';
    ui.choices.hidden = false;
    for (const [index, option] of (question.type==='read-word'?[]:turn.options).entries()) {
        const button = makeOption(option, index);
        ui.choices.append(button);
    }
    refreshQuestion();
    drawFlower();
    saveTurnDraft();
    const prompt = question.spokenPrompt ?? question.prompt;
    // Start with the task itself; a separate spoken welcome delays the first action.
    waveRabbit();
    const lines = [...(turnPage ? [pageCue] : []), prompt];
    if (question.type !== 'thinking') lines.push(question.sampleAudio ?? lesson.rhyme);
    playLines(lines, samplePause);
}

function makeOption(option, index) {
    const button = element('button', 'choice'); button.type = 'button';
    const type = turn.question.type;
    if (type === 'thinking') {
        button.classList.add('thinking-choice');button.append(thinkingVisual(option.visual));button.setAttribute('aria-label',option.text);
    } else if (type === 'memory') {
        button.classList.add('memory-card');
        const back = element('span', 'memory-back'); back.append(icon('plant'));
        button.append(back, element('span', 'memory-face', option.text));
    } else if (type === 'water') {
        button.classList.add('flower-choice'); button.append(artwork('flower'), element('span', 'flower-word', option.text));
        button.setAttribute('aria-label', `Chọn hoa ${index + 1}: ${option.text}`);
    } else if (type === 'sort') {
        button.classList.add('house-choice'); button.append(element('span', 'house-word', option.text));
        button.setAttribute('aria-label', `Chọn nhà ${index + 1}: ${option.text}`);
    } else if (turn.audible) {
        const speakerIcon = element('span', 'speaker-icon'); speakerIcon.setAttribute('aria-hidden', 'true');
        if (option.picture) {
            button.classList.add('picture'); const content = element('span', 'picture-art'); content.append(artwork(option.picture)); button.append(content);
        } else button.append(speakerIcon, element('span', 'choice-caption', `Loa ${index + 1}`));
        button.setAttribute('aria-label',`${option.picture?'Chọn tranh':'Chọn thẻ'} ${index+1}`);
    } else button.textContent = option.text;
    button.addEventListener('click', () => {
        if(stage!=='question'||turn.finished||turn.answerLocked||!turn.options.includes(option)||performance.now()-lastAnswerTap<300)return;
        lastAnswerTap=performance.now();choose(option);
    });
    return button;
}
function optionIsCorrect(option) {
    if(turn.question.skill==='sudoku')return option.value===turn.question.model.solution[turn.sudokuCell];
    return turn.question.type === 'pair' ? turn.question.correctTexts.includes(option.text) : option.text === expected();
}

function expected() {
    return turn.question.type === 'build' ? turn.question.answer[turn.letters.length] : turn.question.answer;
}

function syncConfirmation(){if(stage!=='question'||!turn||turn.finished)return;ui.primary.hidden=true;ui['answer-instruction'].hidden=true;}


function refreshQuestion() {
    const { question, options, selected, guided } = turn;
    if(question.type==='read-word'){renderReadWordQuestion();return;}
    if(question.skill==='sudoku')ensureSudokuTurn();
    ui.help.classList.toggle('needs-help', guided || turn.misses > 0);
    for (const [index, button] of [...ui.choices.children].entries()) {
        const option = options[index];
        const isSelected = Array.isArray(selected) ? selected.includes(option) : selected === option;
        button.classList.toggle('selected', isSelected);
        // Feedback describes the attempt without crossing out distractors for elimination.
        button.classList.remove('tried');
        button.classList.toggle('guided', question.skill!=='sudoku' && guided && !isSelected && optionIsCorrect(option));
        if (question.type === 'memory') {
            const open = true;
            button.classList.toggle('memory-open', open);
            button.setAttribute('aria-label', `Chọn thẻ ${index+1}: ${option.text}`);button.setAttribute('aria-pressed',String(isSelected));
        }
        button.disabled=turn.answerLocked===true||(question.skill==='sudoku'&&turn.sudokuCell===null);
        if (turn.audible) button.setAttribute('aria-pressed', String(isSelected));
    }
    ui.primary.hidden = true;
    ui.primary.disabled = selected === null;
    ui.primary.textContent = '✓ Chọn đáp án';
    ui.repeat.textContent = question.type==='thinking'?'Nghe lại đề':'Nghe mẫu';
    const instruction = ui['answer-instruction'];
    instruction.hidden = true;
    if (!instruction.hidden) {
        instruction.textContent = selected ? 'Bấm ✓ để chọn' : 'Chạm ' + (question.type === 'picture' ? 'tranh' : 'loa') + ' để nghe';
    }
    renderSample();
    syncConfirmation();
}

function renderSample() {
    if(turn.question.type==='word-complete'){renderWordJoinSample();return;}
    if (turn.question.type === 'thinking') {renderThinkingSample();return;}
    const { question, finished, letters, misses, guided } = turn;
    ui.sample.replaceChildren();
    const showsModel = ['match','build','missing','memory','water','sort'].includes(question.type);
    const showAnswer = finished && turn.audible;
    const answerReveal = ui['answer-reveal'];
    ui.sample.hidden = !showsModel;
    answerReveal.hidden = !showAnswer;
    answerReveal.replaceChildren();

    if (question.type === 'pair' && !finished) {
        ui.sample.hidden=false;
        const basket=element('span','pair-basket'); basket.setAttribute('aria-label', 'Chọn hai tranh');
        for (let i=0;i<2;i++) { const word=turn.selected?.[i];const slot=element('span',`basket-slot${word?' filled':''}`); slot.setAttribute('aria-label',word?`Giỏ ${i+1}: ${word.text}`:`Giỏ ${i+1}: còn trống`);if(word)slot.append(artwork(word.picture));basket.append(slot); }
        ui.sample.append(basket);
    }
    if (question.type === 'sort') {
        const picture = element('button', 'sorting-model'); picture.type='button'; picture.setAttribute('aria-label','Nghe lại tên bức tranh của Thỏ'); picture.append(artwork(question.modelPicture),icon('speaker-high')); picture.addEventListener('click',()=>{trackPlay('Nghe lại tên tranh của Thỏ');playLines([question.sampleAudio],0,picture);}); ui.sample.append(picture);
    }
    if (showsModel && question.type !== 'sort') {
        const model = rhymeModel(finished);
        const row = element('span', 'model-text');
        const highlight = question.type === 'build' ? letters.length : lesson.rhyme.length - 1;
        for (const [index, character] of [...lesson.rhyme].entries()) {
            const tag = !finished && (misses > 0 || guided) && index === highlight ? 'mark' : 'span';
            row.append(element(tag, '', character));
        }
        model.append(row);
        const group = element('span', 'sample-group');
        group.append(element('span', 'sample-caption', 'Thẻ của Thỏ'), model);
        ui.sample.append(group);
    }
    if (question.type === 'build' || question.type === 'missing') {
        const group = element('span', 'sample-group');
        const slots = element('span', 'slot-row');
        group.append(element('span', 'sample-caption', 'Con ghép ở đây'), slots);
        const filled = question.type === 'missing' ? (finished ? lesson.rhyme : lesson.rhyme[0]) : letters;
        for (const index of [...lesson.rhyme].keys()) {
            const slot = element('span', index === filled.length ? 'slot current' : 'slot', filled[index]);
            slot.setAttribute('aria-label', `Ô ${index + 1}: ${filled[index] ?? 'trống'}`);
            slot.dataset.position = String(index + 1);
            slots.append(slot);
        }
        ui.sample.append(group);
    }
    if (showAnswer) {
        const pictures = question.type === 'pair' ? question.options.filter(o=>question.correctTexts.includes(o.text))
            : ['picture','word-picture','sort'].includes(question.type) ? question.options.filter(o=>o.text===question.answer && o.picture) : [];
        for (const option of pictures) {
            const preview=element('button','answer-picture');preview.type='button';preview.setAttribute('aria-label',`Nghe lại ${option.text}`);preview.append(artwork(option.picture));
            preview.addEventListener('click',()=>{trackPlay(`Nghe đáp án ${option.text}`);playLines([option.text],0,preview);});answerReveal.append(preview);
        }
        if (['picture','word-picture'].includes(question.type)) {
            const word = element('span', 'reveal');
            const wordText = element('span', 'model-text', question.answer.slice(0, -lesson.rhyme.length));
            wordText.append(element('mark', '', question.answer.slice(-lesson.rhyme.length)));
            word.append(wordText);
            answerReveal.append(word);
        }
        const answerModel=rhymeModel();answerModel.textContent=lesson.rhyme;answerReveal.append(answerModel);
    }
}

function trackPlay(action) {
    const context = stage === 'question' ? `${lesson.subject === 'math'||lesson.subject==='words' ? lesson.title : 'Vần '+lesson.rhyme}, câu ${questionIndex + 1} · ` : '';
    recordObservation(`${context}${action}`);
}

// Briefly absorb the rest of a tap burst; never wait for the whole spoken prompt.
let lastAnswerTap=-Infinity;
function settleAnswerInput(){
    const current=turn;current.answerLocked=true;refreshQuestion();
    setTimeout(()=>{if(turn!==current||stage!=='question'||turn.finished)return;current.answerLocked=false;refreshQuestion();},650);
}

function chooseIndependentQuestion(entry,current){
    let candidates=entry.questionPool.filter(q=>q!==current&&!q.retired&&q.skill!=='sudoku');
    if(entry.subject==='math'){
        candidates=candidates.filter(q=>q.skill===current.skill&&q.model?.kind===current.model?.kind);
        if(current.model?.kind==='one-detail')candidates=candidates.filter(q=>q.model.object===current.model.object);
        if(current.model?.family)candidates=candidates.filter(q=>q.model.family===current.model.family);
        if(current.model?.kind==='swap-task')candidates=candidates.filter(q=>q.model.initial.includes('rabbit')===current.model.initial.includes('rabbit'));
        if(current.model?.kind==='change-task')candidates=candidates.filter(q=>q.model.initial.kind===current.model.initial.kind);
        if(current.model?.kind==='tower')candidates=candidates.filter(q=>q.model.colors.length===current.model.colors.length);
        if(current.model?.kind==='code')candidates=candidates.filter(q=>q.model.op===current.model.op&&q.model.terms.length===current.model.terms.length);
        candidates=candidates.filter(q=>(q.prompt!==current.prompt||JSON.stringify(q.model)!==JSON.stringify(current.model))&&(current.difficulty==='challenge'||q.difficulty!=='challenge'));
    }else{
        const types=['match','water'].includes(current.type)?['match','water']:[current.type];
        candidates=candidates.filter(q=>types.includes(q.type));
    }
    if(!candidates.length)return current;
    const differentAnswer=candidates.filter(q=>q.answer!==current.answer);
    return shuffled(differentAnswer.length?differentAnswer:candidates)[0];
}

function choose(option) {
    if (stage!=='question'||!turn||turn.finished||turn.question.type==='read-word'||!turn.options.includes(option)) return;
    if(turn.question.skill==='sudoku'){chooseSudoku(option);return;}
    if(['pair','memory'].includes(turn.question.type)){
        const selected=turn.selected??[];if(selected.includes(option))selected.splice(selected.indexOf(option),1);else selected.push(option);
        turn.selected=selected;if(turn.question.type==='memory')turn.memoryOpen=selected.map(o=>turn.options.indexOf(o));refreshQuestion();saveTurnDraft();
        if(selected.length===2){const currentTurn=turn;checkAnswer(selected);if(turn===currentTurn&&!turn.finished){turn.selected=[];turn.memoryOpen=[];refreshQuestion();saveTurnDraft();}}
        return;
    }
    if(turn.audible){turn.selected=option;checkAnswer(option);return;}
    const label = turn.question.type === 'build' ? 'Chạm chữ' : 'Chọn thẻ';
    trackPlay(`${label} ${option.text} (${option.text === expected() ? 'đúng' : 'sai'})`);
    checkAnswer(option);
}

function checkAnswer(option) {
    const correct = Array.isArray(option) ? option.length === 2 && option.every(optionIsCorrect) : optionIsCorrect(option);
    if (!correct) {
        turn.misses++;
        turn.needsIndependentTry=true;
        for (const tried of (Array.isArray(option) ? option : [option])) if (!optionIsCorrect(tried)) turn.tried.add(tried.text);
        // Hints are requested through Rabbit, never revealed automatically after guessing.
        turn.selected = null;
        ui.feedback.dataset.kind='retry';
        playChildFeedback('retry');
        ui.feedback.textContent = turn.guided ? (turn.question.type === 'thinking' ? turn.question.hint : modelLine) : retryLine;
        refreshQuestion();
        saveTurnDraft();
        settleAnswerInput();
        waveRabbit();
        if (turn.guided) playLines([turn.question.type === 'thinking' ? turn.question.hint : modelLine], 0, ui.help);
        else if (turn.audible) playLines([retryLine, turn.question.sampleAudio ?? lesson.rhyme], samplePause);
        else playLines([retryLine]);
        return;
    }

    const rewardOption = Array.isArray(option) ? option[option.length - 1] : option;
    const answerBounds = (turn.question.type==='read-word'?ui.sample:ui.choices.children[turn.options.indexOf(rewardOption)]).getBoundingClientRect();
    if (turn.question.type === 'build') {
        turn.letters += option.text;
        turn.misses = 0;
        turn.guided = false;
        turn.tried.clear();
        if (turn.letters !== turn.question.answer) {
            ui.feedback.textContent = '';
            refreshQuestion();
            saveTurnDraft();
            playLines([letterCue], 0, ui.sample);
            if (!reducedMotion.matches) ui.sample.querySelectorAll('.slot')[turn.letters.length - 1].animate([
                { transform: 'scale(.85)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' },
            ], { duration: 250, easing: 'ease-out' });
            return;
        }
    }
    if(turn.question.skill!=='sudoku'&&turn.needsIndependentTry){
        trackPlay('Làm lại độc lập sau trợ giúp');
        const oldOrder=turn.options,oldQuestion=turn.question;
        const practice=chooseIndependentQuestion(lesson,oldQuestion);
        const base=lesson.questions[questionIndex];
        writeRun(lesson,lesson.questions,bloomed,practice.id===base.id?null:{questionId:base.id,practiceQuestionId:practice.id});openQuestion();
        if(practice===oldQuestion){
            const isTarget=o=>practice.type==='pair'?practice.correctTexts.includes(o.text):o.text===(practice.type==='build'?practice.answer[0]:practice.answer);
            // Change the target positions too, not merely the distractor order.
            for(let i=0;i<turn.options.length&&turn.options.every((o,j)=>isTarget(o)===isTarget(oldOrder[j]));i++)turn.options.push(turn.options.shift());
            refreshQuestion();saveTurnDraft();
        }
        ui.step.dataset.mode='practice';
        ui.feedback.dataset.kind='practice';
        ui.feedback.textContent=practice===oldQuestion?independentTryLine:'Con thử một câu tương tự nhé.';
        settleAnswerInput();
        const lines=[...(practice===oldQuestion?[independentTryLine]:[]),turn.question.spokenPrompt??turn.question.prompt];
        if(lesson.subject!=='math')lines.push(turn.question.sampleAudio??lesson.rhyme);
        playLines(lines,samplePause);return;
    }
    turn.finished = true;
    bloomed++;
    saveLessonProgress(lesson, bloomed);
    turn.praise = nextPraise(turn.question.success);
    showScreen(turn.praise, turn.question.success, 'success');
    ui.step.hidden = false;
    ui.step.textContent = bloomed === lesson.questions.length ? `Đủ ${lesson.questions.length} cánh hoa rồi!` : `Thêm một cánh hoa · ${bloomed}/${lesson.questions.length}`;
    ui.repeat.hidden = false;
    ui.primary.replaceChildren(icon('arrow-right'),element('span','',bloomed===lesson.questions.length?'Xem vườn hoa':'Chơi tiếp'));
    ui.primary.classList.add('next-play');
    renderSample();
    drawFlower();
    celebrate(answerBounds);
    renderSpellingResult();
    playSuccess(true);
}

function playSuccess(withCue = false) {
    const lines=[...(withCue?['cue:applause',turn.praise]:[]),turn.question.success];
    if(lesson.subject==='words')lines.push(turn.question.sampleAudio);else if(lesson.subject!=='math')lines.push(...spellingLines());
    playLines(lines, samplePause);
}

function openFinish() {
    stage = 'finish';
    try {
        localStorage.setItem(completionKey(lesson.rhyme), 'yes');
    } catch {
        // The lesson is playable even when the browser blocks storage.
    }
    showScreen('Con đã làm hoa nở!', lesson.complete, 'finish');
    const nextLesson = getMapLessons().find((entry) => entry.rhyme !== lesson.rhyme && !wasCompleted(entry.rhyme));
    ui.primary.textContent = nextLesson ? `${nextLesson.subject === 'math'||nextLesson.subject==='words' ? nextLesson.mapLabel : 'Học vần '+nextLesson.rhyme} →` : 'Chơi lại ↻';
    if (nextLesson) {
        ui.primary.dataset.nextLesson = nextLesson.rhyme;
        ui.secondary.textContent = 'Chơi lại';
        ui.secondary.dataset.action = 'replay';
    }
    ui.secondary.hidden = !nextLesson;
    ui.repeat.hidden = false;
    drawFlower();
    renderKeepsakes();
    ui.rest.hidden = false;
    celebrate();
    playLines([finishCue, voiceRegion === 'nam' ? southernPraises[0] : rewardPraises[2], lesson.complete]);
}

// A small, explorable reminder of real lesson content, with no new rewards to chase.
function renderKeepsakes() {
    if(lesson.subject==='words'){renderWordKeepsakes();return;}
    if (lesson.subject === 'math') {renderThinkingKeepsakes();return;}
    ui.keepsakes.hidden = false;
    ui.keepsakes.append(element('p', 'keepsake-caption', 'Hoa của con biết nói! Chạm hoa để nghe lại nhé.'));
    const bed = element('div', 'keepsake-bed');
    const words = [{ text: lesson.rhyme, picture: 'flower' }];
    for (const word of lesson.words) if (!words.some(item=>item.text===word.text)) words.push(word);
    for (const word of words) {
        const flower = element('button', 'keepsake');
        flower.type = 'button';
        flower.setAttribute('aria-label', `Nghe lại ${word.text}`);
        flower.append(artwork(word.picture), element('span', 'keepsake-word', word.text), icon('speaker-high'));
        flower.addEventListener('click', () => {
            trackPlay(`Nghe hoa ${word.text}`);
            playLines([word.text], 0, flower);
            flower.getAnimations().forEach((animation) => animation.cancel());
            if (!reducedMotion.matches) flower.animate([
                { transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' },
            ], { duration: 320, easing: 'ease-out' });
        });
        bed.append(flower);
    }
    ui.keepsakes.append(bed);
}

function waveRabbit() {
    const body = ui.help.querySelector('.rabbit-body');
    body.getAnimations().forEach((animation) => animation.cancel());
    if (reducedMotion.matches || document.hidden) return;
    body.animate([
        { transform: 'rotate(0)' }, { transform: 'rotate(-6deg)' },
        { transform: 'rotate(5deg)' }, { transform: 'rotate(0)' },
    ], { duration: 620, easing: 'ease-out' });
}

function introduceRabbit() {
    if (rabbitIntroduced) return [];
    rabbitIntroduced = true;
    waveRabbit();
    return [helpIntroLine];
}

function askRabbit() {
    if (stage === 'garden') { reactFarm(ui.help, 'rabbit'); return; }
    if (stage === 'intro') {
        trackPlay('Chạm Thỏ ở màn chào');
        waveRabbit();
        playLines([helpIntroLine], 0, ui.help);
        return;
    }
    if (stage !== 'question' || turn.finished) return;
    stopReadWord();
    trackPlay('Nhờ Thỏ giúp');
    turn.guided = true;
    turn.needsIndependentTry=true;
    turn.selected = null;
    if (turn.question.type === 'memory') turn.memoryOpen=[];
    ui.feedback.textContent = turn.question.type === 'thinking' ? turn.question.hint : modelLine;
    refreshQuestion();
    saveTurnDraft();
    waveRabbit();
    playLines([turn.question.type === 'thinking' ? turn.question.hint : modelLine], 0, ui.help);
}
ui.help.addEventListener('click', askRabbit);
ui.rest.addEventListener('click', returnToGarden);

function replay() {
    if (stage === 'intro') playLines([lesson.intro]);
    if (stage === 'finish') playLines([lesson.complete]);
    if (stage === 'question') {
        stopReadWord();
        if (turn.finished) playSuccess();
        else playLines([turn.question.type === 'thinking' ? turn.question.spokenPrompt : turn.question.sampleAudio ?? lesson.rhyme]);
    }
}

ui.primary.addEventListener('click', () => {
    if (stage === 'garden') return;
    if (stage === 'finish') {
        const nextLesson = allLessons().find((entry) => entry.rhyme === ui.primary.dataset.nextLesson);
        trackPlay(nextLesson ? `Học tiếp vần ${nextLesson.rhyme}` : `Chơi lại vần ${lesson.rhyme}`);
        enterLesson(nextLesson ?? lesson, !nextLesson);
    } else if (stage === 'intro') {
        trackPlay(`Vào câu đầu của vần ${lesson.rhyme}`);
        openQuestion();
    } else if (turn.finished) {
        trackPlay('Tiếp tục');
        questionIndex++;
        if (questionIndex === lesson.questions.length) openFinish();
        else openQuestion(true);
    } else if (turn.audible && turn.selected) {
        trackPlay(`Xác nhận ${Array.isArray(turn.selected) ? turn.selected.map(o=>o.text).join(', ') : turn.selected.text} (${(Array.isArray(turn.selected) ? turn.selected.length === 2 && turn.selected.every(optionIsCorrect) : optionIsCorrect(turn.selected)) ? 'đúng' : 'sai'})`);
        checkAnswer(turn.selected);
    }
});
function returnToGarden() {
    trackPlay('Về vườn');
    openGarden();
}

ui.garden.addEventListener('click', returnToGarden);
document.getElementById('lesson-home').addEventListener('click',returnToGarden);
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
    }catch{storageFailed=true;}
    sessionRuns.clear();sessionProgress.clear();sessionCompleted.clear();
    gardenPositions.phonics=gardenPositions.math=gardenPage=0;
    turn=null;lesson=undefined;questionIndex=bloomed=0;
    closeProgressReset();openGarden();
    resetProgressStatus.textContent=storageFailed?'Đã reset trong phiên này. Trình duyệt chưa cho phép xóa dữ liệu đã lưu.':'Đã reset toàn bộ level ở cả hai khu.';
    resetProgressButton.focus();
    trackPlay('Reset toàn bộ tiến độ học vần và toán');
});

document.getElementById('lesson-reset').addEventListener('click',()=>{
    if(stage==='garden')return;
    trackPlay('Chơi lại bài từ câu đầu');
    enterLesson(lesson,true,true);
});
document.querySelectorAll('#subject-switch button[data-subject]').forEach(button=>button.addEventListener('click',()=>{
    if(stage !== 'garden' || gardenSubject === button.dataset.subject)return;
    gardenPositions[gardenSubject]=gardenPage;gardenSubject=button.dataset.subject;
    let saved=gardenPositions[gardenSubject];try{const raw=localStorage.getItem(gardenSubject==='math'?'vuon-van:math-page':'vuon-van:garden-page');if(raw!==null)saved=Number(raw);localStorage.setItem('vuon-van:subject',gardenSubject);}catch{}
    gardenPage=Number.isInteger(saved)&&saved>=0?saved:0;openGarden();
    trackPlay(gardenSubject==='math'?'Chọn khu Toán tư duy':'Chọn khu Học vần');
    playLines([gardenSubject==='math'?thinkingWelcome:phonicsWelcome]);
}));
ui.secondary.addEventListener('click', () => {
    if (ui.secondary.dataset.action === 'replay') {
        trackPlay(`Chơi lại vần ${lesson.rhyme}`);
        enterLesson(lesson, true);
    } else returnToGarden();
});
ui.repeat.addEventListener('click', () => {
    trackPlay(stage === 'question' && turn.audible && !turn.finished ? 'Bấm nghe mẫu' : 'Bấm nghe lại');
    if (!soundOn) toggleSound();
    else replay();
});

function toggleSound() {
    soundOn = !soundOn;
    ui.sound.setAttribute('aria-pressed', String(soundOn));
    document.getElementById('voice-volume-panel').hidden = !soundOn;
    ui['sound-label'].textContent = soundOn ? 'Âm thanh' : 'Tắt tiếng';
    ui.sound.setAttribute('aria-label', soundOn ? 'Giọng và hiệu ứng: đang bật. Tắt tiếng' : 'Giọng và hiệu ứng: đang tắt. Bật tiếng');
    ui['sound-icon'].src = `assets/icons/${soundOn ? 'speaker-high' : 'speaker-slash'}.svg`;
    if (soundOn) {
        playButtonTap(true);
        replay();
    } else {
        stopAudio();
        childFeedbackAudio.pause();stopReadWord();
        farmSounds.stop();
        buttonTap.pause();
        buttonTap.currentTime = 0;
    }
}

ui.sound.addEventListener('click', () => {
    trackPlay(soundOn ? 'Tắt tiếng' : 'Bật tiếng');
    toggleSound();
});
const voiceRegionControl = document.getElementById('voice-region');
const voicePreview = document.getElementById('voice-preview');
voiceRegionControl.value = voiceRegion;
function previewVoice() {
    if (!soundOn) {
        childFeedbackAudio.pause();stopReadWord();
        ui.feedback.textContent = 'Âm thanh đang tắt. Bật âm thanh để nghe thử giọng nhé.';
        return;
    }
    playButtonTap(true);
    playLines([listenPrompt], 0, voicePreview);
}
voicePreview.addEventListener('click', previewVoice);
voiceRegionControl.addEventListener('change', () => {
    const region = voiceRegionControl.value;
    if (region !== 'bac' && region !== 'nam') return;
    stopAudio();
    voiceRegion = region;
    try { localStorage.setItem('vuon-van:voice-region', region); } catch { /* Optional preference. */ }
    trackPlay(`Chọn giọng miền ${region === 'nam' ? 'Nam' : 'Bắc'}`);
    // Changing the preference is silent; preview or the next explicit playback uses the new voice.
});

const voiceVolumeControl = document.getElementById('voice-volume');
const voiceVolumeValue = document.getElementById('voice-volume-value');
voiceVolumeControl.value = String(Math.round(voiceVolume * 100));
voiceVolumeValue.value = `${voiceVolumeControl.value}%`;
voiceVolumeControl.addEventListener('input', () => {
    voiceVolume = Number(voiceVolumeControl.value) / 100;
    voiceVolumeValue.value = `${voiceVolumeControl.value}%`;
    if (!currentLineIsCue) speaker.volume = voiceVolume;
    try { localStorage.setItem('vuon-van:voice-volume', String(voiceVolume)); } catch { /* Optional preference. */ }
    syncConfirmation();
});

const musicVolume = document.getElementById('music-volume');
const musicVolumeValue = document.getElementById('music-volume-value');
musicVolume.value = String(Math.round(gardenMusic.volume * 100));
musicVolumeValue.value = `${musicVolume.value}%`;
musicVolume.addEventListener('input', () => {
    gardenMusic.setVolume(Number(musicVolume.value) / 100);
    musicVolumeValue.value = `${musicVolume.value}%`;
});
function syncMusicControls() {
    const enabled = gardenMusic.enabled;
    const waiting = enabled && gardenMusic.context?.state === 'suspended';
    document.getElementById('music-volume-panel').hidden = !enabled;
    ui.music.setAttribute('aria-pressed', String(enabled));
    ui.music.setAttribute('aria-label', enabled ? 'Nhạc nền: đang bật. Tắt nhạc nền' : 'Nhạc nền: đang tắt. Bật nhạc nền');
    ui.music.title = waiting ? 'Nhạc đã bật và sẽ phát khi con chạm màn hình. Bấm để tắt nhạc.' : enabled ? 'Tắt nhạc nền' : 'Bật nhạc nền';
    ui['music-label'].textContent = enabled ? 'Tắt nhạc' : 'Bật nhạc';
    document.getElementById('music-icon').src=`assets/icons/${enabled?'music-notes':'music-notes-slash'}.svg`;
}
gardenMusic.onStateChange = syncMusicControls;
syncMusicControls();

ui.music.addEventListener('click', async () => {
    const requested = !gardenMusic.enabled;
    const enabled = await gardenMusic.setEnabled(requested);
    if (requested && !enabled) ui.feedback.textContent = 'Máy chưa bật được nhạc nền. Con vẫn nghe Thỏ và chơi được nhé.';
    syncMusicControls();
    trackPlay(enabled ? 'Bật nhạc nền' : 'Tắt nhạc nền');
});
reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    gameSurface.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    ui.celebration.replaceChildren();
    clearRewardFlights();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { stopAudio(); buttonTap.pause(); clearRewardFlights(); } });
openGarden();
// Attempt autoplay where permitted; a blocked context resumes on the first real gesture.
void gardenMusic.setEnabled(true).then(syncMusicControls);

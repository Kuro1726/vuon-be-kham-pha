'use strict';

const ui = Object.fromEntries(
    ['garden', 'sound', 'sound-label', 'flower', 'panel', 'step', 'repeat', 'title', 'prompt', 'sample',
        'choices', 'feedback', 'answer-instruction', 'primary', 'secondary', 'answer-reveal', 'progress',
        'music', 'music-label', 'sound-icon', 'trail', 'celebration', 'help', 'rest', 'keepsakes']
        .map((id) => [id, document.getElementById(id)]),
);
const petals = [...ui.flower.querySelectorAll('.petals i')];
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
const rewardPraises = ['Hay quá!', 'Giỏi lắm, con ơi!', 'Tuyệt vời!', 'Con làm được rồi!'];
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
        return Number.isInteger(count) && count >= 0 && count <= entry.questions.length ? count : fallback;
    } catch {
        return fallback;
    }
}

function saveLessonProgress(entry, count) {
    const progress = Math.max(lessonProgress(entry), Math.min(entry.questions.length, count));
    sessionProgress.set(entry.rhyme, progress);
    try {
        localStorage.setItem(progressKey(entry.rhyme), String(progress));
        if (progress === entry.questions.length) localStorage.setItem(completionKey(entry.rhyme), 'yes');
    } catch {
        // Session progress still works when persistent storage is unavailable.
    }
}

function wasCompleted(rhyme) {
    const entry = lessons.find((item) => item.rhyme === rhyme);
    if (entry && lessonProgress(entry) === entry.questions.length) return true;
    try {
        return localStorage.getItem(completionKey(rhyme)) === 'yes';
    } catch {
        return false;
    }
}

function enterLesson(entry, restart = false) {
    lesson = entry;
    const saved = lessonProgress(entry);
    if (!restart && !wasCompleted(entry.rhyme) && saved > 0 && saved < entry.questions.length) {
        questionIndex = saved;
        bloomed = saved;
        openQuestion();
    } else {
        openIntro();
    }
}

function audioFile(text) {
    // Stable filenames for the Vietnamese audio clips, including punctuation and accents.
    let hash = 2166136261;
    for (const character of text) {
        hash = Math.imul(hash ^ character.codePointAt(0), 16777619);
    }
    const filename = `${(hash >>> 0).toString(16)}.wav`;
    if (!text.startsWith('cue:') && voiceRegion === 'nam') return `audio/nam/${filename}?v=south-1`;
    return `audio/${filename}?v=voice-eef3b246`;
}

function playButtonTap(soft = false, volumeScale = 1) {
    if (!soundOn || document.hidden) return;
    buttonTap.volume = (soft || !speaker.paused ? 0.25 : 0.65) * volumeScale;
    buttonTap.currentTime = 0;
    buttonTap.play().catch(() => { /* A fast second click can replace the first tap. */ });
}

document.addEventListener('click', (event) => {
    const button = event.target.closest('.game button, .masthead button, .game summary');
    if (!button) {
        // A completed tap on empty scenery gets one sound; dragging controls and links stay native.
        if (event.button === 0 && !event.target.closest('button, summary, input, select, textarea, a, label')) playButtonTap(false, 0.25);
        return;
    }
    if (button.disabled || (button === ui.sound && soundOn)) return;
    playButtonTap(button.id === 'repeat' || Boolean(button.closest('#choices')));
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
        speaker.src = audioFile(line);
        speaker.onended = () => {
            if (request !== playback) return;
            if (index === lines.length) { clearSpeaking(); return; }
            if (pause > 0 && index === lines.length - 1) playbackTimer = setTimeout(playNext, pause);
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
    use.setAttribute('href', `assets/garden-art.svg#${name}`);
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
    const count = stage === 'finish' ? 20 : 12;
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
    gardenMusic.setScene(presentation === 'success' ? 'success' : stage);
    if (!reducedMotion.matches) ui.panel.animate([
        { opacity: 0, transform: 'translateY(9px)' },
        { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 240, easing: 'cubic-bezier(.16,1,.3,1)' });
    ui.panel.dataset.presentation = presentation;
    ui.title.textContent = title;
    ui.prompt.textContent = prompt;
    ui.feedback.textContent = '';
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
    ui.choices.replaceChildren();
    ui.sample.hidden = true;
    ui.choices.hidden = true;
    ui.step.hidden = true;
    ui.repeat.hidden = true;
    ui.repeat.textContent = 'Nghe lại';
    ui.primary.hidden = false;
    ui.primary.disabled = false;
    ui.primary.classList.remove('is-listening');
    ui.secondary.hidden = true;
    delete ui.primary.dataset.nextLesson;
    delete ui.secondary.dataset.action;
    ui.secondary.textContent = 'Về vườn';
    ui.title.focus({ preventScroll: true });
}

function drawFlower() {
    petals.forEach((petal, index) => petal.classList.toggle('bloom', index < bloomed));
    flowerCenter.textContent = stage === 'garden' ? '' : lesson.rhyme;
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

function openGarden() {
    stopAudio();
    stage = 'garden';
    bloomed = 0;
    showScreen('Cùng Thỏ trồng hoa!', 'Con chọn mầm cây để học. Hoa nở là bài con đã học xong!');
    ui.primary.hidden = true;
    ui.choices.hidden = false;
    for (const entry of lessons) {
        const card = element('button', 'choice lesson-choice');
        card.type = 'button';
        const completed = wasCompleted(entry.rhyme);
        const saved = completed ? entry.questions.length : lessonProgress(entry);
        const inProgress = !completed && saved > 0;
        card.classList.add(completed ? 'is-complete' : inProgress ? 'is-in-progress' : 'is-new');
        const label = completed ? 'Đã học xong' : inProgress ? `Đang học ${saved}/${entry.questions.length}` : 'Chưa học xong';
        const top = element('span', 'lesson-topline', 'Vần');
        const hero = element('span', 'lesson-hero');
        const art = artwork(completed ? 'flower' : 'seedling', 'lesson-art');
        hero.append(element('span', 'lesson-letter', entry.rhyme), art);
        const status = element('span', 'lesson-status', label);
        status.prepend(icon(completed ? 'check-circle' : inProgress ? 'arrow-right' : 'plant'));
        const petalProgress = element('span', 'lesson-petals');
        petalProgress.setAttribute('aria-label', `${saved}/${entry.questions.length} cánh hoa`);
        for (let index = 0; index < entry.questions.length; index++) petalProgress.append(element('i', index < saved ? 'earned' : ''));
        const actionLabel = completed ? 'Chơi lại' : inProgress ? 'Chơi tiếp' : 'Cùng học';
        const action = element('span', 'lesson-action', actionLabel);
        action.append(icon('arrow-right'));
        card.append(top, hero, status, petalProgress, action);
        card.setAttribute('aria-label', `Vần ${entry.rhyme}, ${label}. ${actionLabel}`);
        card.addEventListener('click', () => {
            trackPlay(`${inProgress ? 'Chơi tiếp' : 'Chọn'} vần ${entry.rhyme}`);
            enterLesson(entry);
        });
        ui.choices.append(card);
    }
    drawFlower();
}

function openIntro() {
    stage = 'intro';
    questionIndex = 0;
    bloomed = 0;
    showScreen(`Cùng Thỏ học vần ${lesson.rhyme}!`, lesson.intro, 'intro');
    ui.sample.hidden = false;
    ui.sample.append(element('span', 'model', lesson.rhyme));
    ui.repeat.hidden = false;
    ui.primary.textContent = 'Chơi câu đầu →';
    drawFlower();
    playLines([entryCue, ...introduceRabbit(), lesson.intro], 100);
}

function openQuestion(turnPage = false) {
    stage = 'question';
    const question = lesson.questions[questionIndex];
    turn = {
        question,
        options: shuffled(question.options),
        audible: question.type === 'listen' || question.type === 'picture',
        selected: null,
        letters: '',
        misses: 0,
        guided: false,
        tried: new Set(),
        finished: false,
    };

    showScreen(question.title, question.prompt, turnPage ? 'page' : '');
    ui.step.hidden = false;
    ui.step.textContent = `Câu ${questionIndex + 1}/${lesson.questions.length}`;
    ui.repeat.hidden = false;
    ui.help.disabled = false;
    ui.choices.hidden = false;
    for (const [index, option] of turn.options.entries()) {
        const button = makeOption(option, index);
        ui.choices.append(button);
    }
    refreshQuestion();
    drawFlower();
    const prompt = question.spokenPrompt ?? question.prompt;
    const lines = [...(turnPage ? [pageCue] : []), ...introduceRabbit(), prompt];
    if (turn.audible) lines.push(lesson.rhyme);
    playLines(lines, turn.audible ? samplePause : 0);
}

function makeOption(option, index) {
    const button = element('button', 'choice');
    button.type = 'button';
    if (turn.audible) {
        const speakerIcon = element('span', 'speaker-icon');
        speakerIcon.setAttribute('aria-hidden', 'true');
        if (option.picture) {
            button.classList.add('picture');
            const content = element('span', 'picture-art');
            content.append(artwork(option.picture));
            button.append(content, speakerIcon);
        } else {
            button.append(speakerIcon, element('span', 'choice-caption', `Loa ${index + 1}`));
        }
        button.setAttribute('aria-label', `${option.picture ? 'Tranh' : 'Loa'} ${index + 1}. Chạm để nghe`);
    } else {
        button.textContent = option.text;
    }
    button.addEventListener('click', () => choose(option));
    return button;
}

function expected() {
    return turn.question.type === 'build' ? turn.question.answer[turn.letters.length] : turn.question.answer;
}

function syncConfirmation() {
    if (stage !== 'question' || !turn || turn.finished || !turn.audible) return;
    const hearingChoice = soundOn && voiceVolume > 0 && audioOwner !== null && ui.choices.contains(audioOwner);
    ui.primary.disabled = turn.selected === null || hearingChoice;
    ui.primary.textContent = hearingChoice ? 'Đang nghe…' : '✓ Chọn đáp án';
    ui.primary.classList.toggle('is-listening', hearingChoice);
    ui['answer-instruction'].textContent = hearingChoice ? 'Con nghe hết tiếng rồi chọn nhé.'
        : turn.selected ? 'Bấm dấu tích để chọn' : `Chạm ${turn.question.type === 'picture' ? 'tranh' : 'loa'} để nghe`;
    renderListeningSteps();
}

function renderListeningSteps() {
    if (stage !== 'question' || !turn.audible || turn.finished) return;
    const instruction = ui['answer-instruction'];
    const text = instruction.textContent;
    instruction.replaceChildren();
    const path = element('span', 'listening-path');
    path.setAttribute('aria-hidden', 'true');
    const ready = turn.selected && !(soundOn && voiceVolume > 0 && audioOwner && ui.choices.contains(audioOwner));
    for (const [index, name] of ['rabbit', 'speaker-high', 'check'].entries()) {
        if (index) path.append(element('span', '', '→'));
        const step = element('span', index === (ready ? 2 : 1) ? 'path-step active' : 'path-step');
        step.append(name === 'rabbit' ? artwork('rabbit') : icon(name));
        path.append(step);
    }
    instruction.append(path, element('span', '', text));
}

function refreshQuestion() {
    const { question, options, selected, guided } = turn;
    ui.help.classList.toggle('needs-help', guided || turn.misses > 0);
    for (const [index, button] of [...ui.choices.children].entries()) {
        const option = options[index];
        const isSelected = selected === option;
        button.classList.toggle('selected', isSelected);
        button.classList.toggle('tried', turn.tried.has(option.text));
        button.classList.toggle('guided', guided && !isSelected && option.text === expected());
        if (turn.audible) button.setAttribute('aria-pressed', String(isSelected));
    }
    ui.primary.hidden = !turn.audible;
    ui.primary.disabled = selected === null;
    ui.primary.textContent = '✓ Chọn đáp án';
    ui.repeat.textContent = turn.audible ? 'Nghe mẫu' : 'Nghe lại';
    const instruction = ui['answer-instruction'];
    instruction.hidden = !turn.audible;
    if (!instruction.hidden) {
        instruction.textContent = selected ? 'Bấm ✓ để chọn' : 'Chạm ' + (question.type === 'picture' ? 'tranh' : 'loa') + ' để nghe';
    }
    renderSample();
    syncConfirmation();
}

function renderSample() {
    const { question, finished, letters, misses, guided } = turn;
    ui.sample.replaceChildren();
    const showsModel = question.type === 'match' || question.type === 'build';
    const showAnswer = finished && turn.audible;
    const answerReveal = ui['answer-reveal'];
    ui.sample.hidden = !showsModel;
    answerReveal.hidden = !showAnswer;
    answerReveal.replaceChildren();

    if (showsModel) {
        const model = element('span', 'model');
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
    if (question.type === 'build') {
        const group = element('span', 'sample-group');
        const slots = element('span', 'slot-row');
        group.append(element('span', 'sample-caption', 'Con ghép ở đây'), slots);
        for (const index of [...question.answer].keys()) {
            const slot = element('span', index === letters.length ? 'slot current' : 'slot', letters[index]);
            slot.setAttribute('aria-label', `Ô ${index + 1}: ${letters[index] ?? 'trống'}`);
            slot.dataset.position = String(index + 1);
            slots.append(slot);
        }
        ui.sample.append(group);
    }
    if (showAnswer) {
        if (question.type === 'picture') {
            const word = element('span', 'reveal');
            const wordText = element('span', 'model-text', question.answer.slice(0, -lesson.rhyme.length));
            wordText.append(element('mark', '', question.answer.slice(-lesson.rhyme.length)));
            word.append(wordText);
            answerReveal.append(word);
        }
        answerReveal.append(element('span', 'model', lesson.rhyme));
    }
}

function trackPlay(action) {
    const context = stage === 'question' ? `Vần ${lesson.rhyme}, câu ${questionIndex + 1} · ` : '';
    recordObservation(`${context}${action}`);
}

function choose(option) {
    if (turn.finished) return;
    if (turn.audible) {
        const label = option.picture ? 'Tranh' : 'Loa';
        trackPlay(`${label} ${turn.options.indexOf(option) + 1} (${option.text})`);
        turn.selected = option;
        refreshQuestion();
        playLines([option.text], 0, ui.choices.children[turn.options.indexOf(option)]);
        return;
    }
    const label = turn.question.type === 'build' ? 'Chạm chữ' : 'Chọn thẻ';
    trackPlay(`${label} ${option.text} (${option.text === expected() ? 'đúng' : 'sai'})`);
    checkAnswer(option);
}

function checkAnswer(option) {
    if (option.text !== expected()) {
        turn.misses++;
        turn.tried.add(option.text);
        turn.guided = turn.guided || turn.misses >= 2;
        turn.selected = null;
        ui.feedback.textContent = turn.guided ? modelLine : `${retryLine} ${turn.question.hint}`;
        refreshQuestion();
        waveRabbit();
        if (turn.guided) playLines([modelLine], 0, ui.help);
        else if (turn.audible) playLines([retryLine, lesson.rhyme], samplePause);
        else playLines([retryLine, turn.question.hint]);
        return;
    }

    const answerBounds = ui.choices.children[turn.options.indexOf(option)].getBoundingClientRect();
    if (turn.question.type === 'build') {
        turn.letters += option.text;
        turn.misses = 0;
        turn.guided = false;
        turn.tried.clear();
        if (turn.letters !== turn.question.answer) {
            ui.feedback.textContent = '';
            refreshQuestion();
            playLines([letterCue], 0, ui.sample);
            if (!reducedMotion.matches) ui.sample.querySelectorAll('.slot')[turn.letters.length - 1].animate([
                { transform: 'scale(.85)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' },
            ], { duration: 250, easing: 'ease-out' });
            return;
        }
    }
    turn.finished = true;
    bloomed++;
    saveLessonProgress(lesson, bloomed);
    turn.praise = nextPraise(turn.question.success);
    showScreen(turn.praise, turn.question.success, 'success');
    ui.step.hidden = false;
    ui.step.textContent = bloomed === lesson.questions.length ? 'Đủ 5 cánh hoa rồi!' : `Thêm một cánh hoa · ${bloomed}/${lesson.questions.length}`;
    ui.repeat.hidden = false;
    ui.primary.textContent = bloomed === lesson.questions.length ? 'Xem vườn hoa →' : 'Câu tiếp theo →';
    renderSample();
    drawFlower();
    celebrate(answerBounds);
    playSuccess(true);
}

function playSuccess(withCue = false) {
    const cue = bloomed >= 3 ? bloomCue : successCue;
    const lines = [...(withCue ? [cue, turn.praise] : []), turn.question.success];
    const isBuild = turn.question.type === 'build';
    if (isBuild) lines.push(lesson.rhyme);
    playLines(lines, isBuild ? samplePause : 0);
}

function openFinish() {
    stage = 'finish';
    try {
        localStorage.setItem(completionKey(lesson.rhyme), 'yes');
    } catch {
        // The lesson is playable even when the browser blocks storage.
    }
    showScreen('Vườn hoa nở rồi!', lesson.complete, 'finish');
    const nextLesson = lessons.find((entry) => entry !== lesson && !wasCompleted(entry.rhyme));
    ui.primary.textContent = nextLesson ? `Học vần ${nextLesson.rhyme} →` : 'Chơi lại ↻';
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
    ui.keepsakes.hidden = false;
    ui.keepsakes.append(element('p', 'keepsake-caption', 'Hoa của con biết nói! Chạm hoa để nghe lại nhé.'));
    const bed = element('div', 'keepsake-bed');
    const words = [{ text: lesson.rhyme, picture: 'flower' }];
    for (const question of lesson.questions) {
        if (question.type !== 'picture') continue;
        const answer = question.options.find((option) => option.text === question.answer);
        if (answer && !words.some((word) => word.text === answer.text)) words.push(answer);
    }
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
    if (stage === 'intro') {
        trackPlay('Chạm Thỏ ở màn chào');
        waveRabbit();
        playLines([helpIntroLine], 0, ui.help);
        return;
    }
    if (stage !== 'question' || turn.finished) return;
    trackPlay('Nhờ Thỏ giúp');
    turn.guided = true;
    turn.selected = null;
    ui.feedback.textContent = modelLine;
    refreshQuestion();
    waveRabbit();
    playLines([modelLine], 0, ui.help);
}
ui.help.addEventListener('click', askRabbit);
ui.rest.addEventListener('click', returnToGarden);

function replay() {
    if (stage === 'intro') playLines([lesson.intro]);
    if (stage === 'finish') playLines([lesson.complete]);
    if (stage === 'question') {
        if (turn.finished) playSuccess();
        else if (turn.audible) playLines([lesson.rhyme]);
        else playLines([turn.guided ? modelLine : turn.question.prompt]);
    }
}

ui.primary.addEventListener('click', () => {
    if (stage === 'garden') return;
    if (stage === 'finish') {
        const nextLesson = lessons.find((entry) => entry.rhyme === ui.primary.dataset.nextLesson);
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
        trackPlay(`Bấm ✓ chọn ${turn.selected.text} (${turn.selected.text === expected() ? 'đúng' : 'sai'})`);
        checkAnswer(turn.selected);
    }
});
function returnToGarden() {
    trackPlay('Về vườn');
    openGarden();
}

ui.garden.addEventListener('click', returnToGarden);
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

'use strict';

const ui = Object.fromEntries(
    ['garden', 'sound', 'sound-label', 'flower', 'panel', 'step', 'repeat', 'title', 'prompt', 'sample',
        'choices', 'feedback', 'answer-instruction', 'primary', 'secondary', 'answer-reveal', 'progress']
        .map((id) => [id, document.getElementById(id)]),
);
const petals = [...ui.flower.querySelectorAll('.petals i')];
const flowerCenter = ui.flower.querySelector('.flower-center');
const speaker = new Audio();
const retryLine = 'Không sao đâu, con thử lại cùng Thỏ nhé!';
const modelLine = 'Thỏ làm mẫu nè! Con chạm vào thẻ có viền xanh nhé.';
const entryCue = 'cue:entry';
const pageCue = 'cue:page';
const successCue = 'cue:success';
const samplePause = 550;
const pictures = { cat: '🐈', guitar: '🎸', orange: '🍊', crab: '🦀', rabbit: '🐇' };
let lesson;
let stage = 'garden';
let soundOn = true;
let playback = 0;
let playbackTimer;
let questionIndex = 0;
let bloomed = 0;
let turn;

function completionKey(rhyme) {
    return `vuon-van:${rhyme}:completed`;
}

function wasCompleted(rhyme) {
    try {
        return localStorage.getItem(completionKey(rhyme)) === 'yes';
    } catch {
        return false;
    }
}

function audioFile(text) {
    // Stable filenames for the Vietnamese audio clips, including punctuation and accents.
    let hash = 2166136261;
    for (const character of text) {
        hash = Math.imul(hash ^ character.codePointAt(0), 16777619);
    }
    return `audio/${(hash >>> 0).toString(16)}.wav`;
}

function stopAudio() {
    playback++;
    clearTimeout(playbackTimer);
    speaker.pause();
    speaker.onended = null;
    speaker.onerror = null;
}

function playLines(lines, pause = 0) {
    stopAudio();
    if (!soundOn || lines.length === 0) return;

    const request = playback;
    let index = 0;
    const playNext = () => {
        if (request !== playback || index === lines.length) return;
        speaker.src = audioFile(lines[index++]);
        speaker.onended = () => {
            if (request !== playback || index === lines.length) return;
            if (pause > 0 && index === lines.length - 1) playbackTimer = setTimeout(playNext, pause);
            else playNext();
        };
        speaker.onerror = null;
        speaker.play().catch(() => {
            if (request !== playback) return;
            ui.feedback.textContent ||= 'Bấm nút nghe để thử lại.';
        });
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

function showScreen(title, prompt, presentation = '') {
    ui.panel.dataset.presentation = presentation;
    ui.title.textContent = title;
    ui.prompt.textContent = prompt;
    ui.feedback.textContent = '';
    ui['answer-instruction'].hidden = true;
    ui['answer-reveal'].hidden = true;
    ui['answer-reveal'].replaceChildren();
    ui.sample.replaceChildren();
    ui.choices.replaceChildren();
    ui.sample.hidden = true;
    ui.choices.hidden = true;
    ui.step.hidden = true;
    ui.repeat.hidden = true;
    ui.repeat.textContent = '↻ Nghe lại';
    ui.primary.hidden = false;
    ui.primary.disabled = false;
    ui.primary.classList.remove('awaiting-selection');
    ui.secondary.hidden = true;
    ui.title.focus({ preventScroll: true });
}

function drawFlower() {
    petals.forEach((petal, index) => petal.classList.toggle('bloom', index < bloomed));
    flowerCenter.textContent = stage === 'garden' ? '✿' : lesson.rhyme;
    ui.progress.textContent = stage === 'garden' ? '' : `${bloomed}/${lesson.questions.length} cánh hoa`;
}

function openGarden() {
    stopAudio();
    stage = 'garden';
    bloomed = 0;
    showScreen('Cùng Thỏ trồng hoa!', 'Chọn một vần để bắt đầu. Mỗi vần có 5 câu chơi.');
    ui.primary.hidden = true;
    ui.choices.hidden = false;
    for (const entry of lessons) {
        const card = element('button', 'choice lesson-choice');
        card.type = 'button';
        const label = wasCompleted(entry.rhyme) ? '✓ Đã chơi' : 'Bắt đầu';
        card.append(element('span', '', entry.rhyme), element('span', 'lesson-status', label));
        card.setAttribute('aria-label', `Vần ${entry.rhyme}, ${label.replace('✓ ', '')}`);
        card.addEventListener('click', () => {
            lesson = entry;
            trackPlay(`Chọn vần ${entry.rhyme}`);
            openIntro();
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
    playLines([entryCue, lesson.intro], 100);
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
        finished: false,
    };

    showScreen(question.title, question.prompt, turnPage ? 'page' : '');
    ui.step.hidden = false;
    ui.step.textContent = `Câu ${questionIndex + 1}/${lesson.questions.length}`;
    ui.repeat.hidden = false;
    ui.choices.hidden = false;
    for (const [index, option] of turn.options.entries()) {
        const button = makeOption(option, index);
        ui.choices.append(button);
    }
    refreshQuestion();
    drawFlower();
    const prompt = question.spokenPrompt ?? question.prompt;
    const lines = [...(turnPage ? [pageCue] : []), prompt];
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
            const content = element('span', 'picture-art', pictures[option.picture] ?? '');
            if (!content.textContent) content.append(element('span', `${option.picture}-art`));
            button.append(content, speakerIcon);
        } else {
            button.append(speakerIcon);
        }
        button.setAttribute('aria-label', `${option.picture ? 'Tranh' : 'Loa'} ${index + 1}`);
    } else {
        button.textContent = option.text;
    }
    button.addEventListener('click', () => choose(option));
    return button;
}

function expected() {
    return turn.question.type === 'build' ? turn.question.answer[turn.letters.length] : turn.question.answer;
}

function refreshQuestion() {
    const { question, options, selected, guided } = turn;
    for (const [index, button] of [...ui.choices.children].entries()) {
        const option = options[index];
        const isSelected = selected === option;
        button.classList.toggle('selected', isSelected);
        button.classList.toggle('guided', guided && !isSelected && option.text === expected());
        if (turn.audible) button.setAttribute('aria-pressed', String(isSelected));
    }
    ui.primary.hidden = !turn.audible;
    ui.primary.disabled = selected === null;
    ui.primary.classList.toggle('awaiting-selection', turn.audible && ui.primary.disabled);
    ui.primary.textContent = '✓ Chọn đáp án';
    ui.repeat.textContent = turn.audible ? '🔊 Nghe mẫu' : '↻ Nghe lại';
    const instruction = ui['answer-instruction'];
    instruction.hidden = !turn.audible;
    if (!instruction.hidden) {
        instruction.textContent = selected ? 'Bấm ✓ để chọn' : 'Chạm ' + (question.type === 'picture' ? 'tranh' : 'loa') + ' để nghe';
    }
    renderSample();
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
        ui.sample.append(model);
    }
    if (question.type === 'build') {
        for (const index of [...question.answer].keys()) {
            const slot = element('span', index === letters.length ? 'slot current' : 'slot', letters[index]);
            slot.setAttribute('aria-label', `Ô ${index + 1}: ${letters[index] ?? 'trống'}`);
            ui.sample.append(slot);
        }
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
        playLines([option.text]);
        return;
    }
    const label = turn.question.type === 'build' ? 'Chạm chữ' : 'Chọn thẻ';
    trackPlay(`${label} ${option.text} (${option.text === expected() ? 'đúng' : 'sai'})`);
    checkAnswer(option);
}

function checkAnswer(option) {
    if (option.text !== expected()) {
        turn.misses++;
        turn.guided = turn.misses >= 2;
        turn.selected = null;
        ui.feedback.textContent = turn.guided ? modelLine : `${retryLine} ${turn.question.hint}`;
        refreshQuestion();
        if (turn.guided) playLines([modelLine]);
        else if (turn.audible) playLines([retryLine, lesson.rhyme], samplePause);
        else playLines([retryLine, turn.question.hint]);
        return;
    }

    if (turn.question.type === 'build') {
        turn.letters += option.text;
        turn.misses = 0;
        turn.guided = false;
        if (turn.letters !== turn.question.answer) {
            ui.feedback.textContent = '';
            refreshQuestion();
            return;
        }
    }
    turn.finished = true;
    bloomed++;
    showScreen('Đúng rồi, con ơi!', turn.question.success, 'success');
    ui.step.hidden = false;
    ui.step.textContent = `Đã xong ${bloomed}/${lesson.questions.length} câu`;
    ui.repeat.hidden = false;
    ui.primary.textContent = bloomed === lesson.questions.length ? 'Xem vườn hoa →' : 'Câu tiếp theo →';
    renderSample();
    drawFlower();
    playSuccess(true);
}

function playSuccess(withCue = false) {
    const lines = [...(withCue ? [successCue] : []), turn.question.success];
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
    ui.primary.textContent = 'Chơi lại ↻';
    ui.secondary.hidden = false;
    ui.repeat.hidden = false;
    drawFlower();
    playLines([lesson.complete]);
}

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
        trackPlay(`Chơi lại vần ${lesson.rhyme}`);
        openIntro();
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
ui.secondary.addEventListener('click', returnToGarden);
ui.repeat.addEventListener('click', () => {
    trackPlay(stage === 'question' && turn.audible && !turn.finished ? 'Bấm nghe mẫu' : 'Bấm nghe lại');
    if (!soundOn) toggleSound();
    else replay();
});

function toggleSound() {
    soundOn = !soundOn;
    ui.sound.setAttribute('aria-pressed', String(soundOn));
    ui['sound-label'].textContent = soundOn ? 'Có tiếng' : 'Tắt tiếng';
    if (soundOn) replay();
    else stopAudio();
}

ui.sound.addEventListener('click', () => {
    trackPlay(soundOn ? 'Tắt tiếng' : 'Bật tiếng');
    toggleSound();
});
openGarden();

'use strict';

const speaker = new Audio();
let voiceVolume = 1;
let voiceRegion = 'bac';
let currentLineIsCue = false;
const savedRegion = readStore('vuon-van:voice-region');
if (savedRegion === 'bac' || (savedRegion === 'nam' && !document.querySelector('#voice-region option[value="nam"]').disabled)) voiceRegion = savedRegion;
const savedVolume = readStore('vuon-van:voice-volume');
if (savedVolume !== null && savedVolume.trim() !== '' && Number.isFinite(Number(savedVolume))) {
    voiceVolume = Math.max(0, Math.min(1, Number(savedVolume)));
}
speaker.volume = voiceVolume;
const buttonTap = new Audio(audioFile('cue:button-tap'));
buttonTap.preload = 'auto';
let audioOwner = null;
let soundOn = true;
let playback = 0;
let playbackTimer;
let voiceUnlockTimer;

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

function unlockVoicePrompt() {
    clearTimeout(voiceUnlockTimer);
    if (!turn || !turn.voiceLocked) return;
    turn.voiceLocked = false;
    refreshQuestion();
    const mic = document.querySelector('.reading-word-mic');
    if (mic && !turn.answerLocked) mic.disabled = false;
}

function clearSpeaking() {
    audioOwner?.classList.remove('is-speaking');
    audioOwner?.removeAttribute('aria-busy');
    audioOwner = null;
    unlockVoicePrompt();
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

let voiceRegionControl;
let voicePreview;
function previewVoice() {
    if (!soundOn) {
        childFeedbackAudio.pause();stopReadWord();
        ui.feedback.textContent = 'Âm thanh đang tắt. Bật âm thanh để nghe thử giọng nhé.';
        return;
    }
    playButtonTap(true);
    playLines([listenPrompt], 0, voicePreview);
}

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

function initAudioControls() {
    document.getElementById('sound') && ui.sound.addEventListener('click', () => {
        trackPlay(soundOn ? 'Tắt tiếng' : 'Bật tiếng');
        toggleSound();
    });
    voiceRegionControl = document.getElementById('voice-region');
    voicePreview = document.getElementById('voice-preview');
    voiceRegionControl.value = voiceRegion;
    voicePreview.addEventListener('click', previewVoice);
    voiceRegionControl.addEventListener('change', () => {
        const region = voiceRegionControl.value;
        if (region !== 'bac' && region !== 'nam') return;
        stopAudio();
        voiceRegion = region;
        writeStore('vuon-van:voice-region', region);
        trackPlay(`Chọn giọng miền ${region === 'nam' ? 'Nam' : 'Bắc'}`);
    });

    const voiceVolumeControl = document.getElementById('voice-volume');
    const voiceVolumeValue = document.getElementById('voice-volume-value');
    voiceVolumeControl.value = String(Math.round(voiceVolume * 100));
    voiceVolumeValue.value = `${voiceVolumeControl.value}%`;
    voiceVolumeControl.addEventListener('input', () => {
        voiceVolume = Number(voiceVolumeControl.value) / 100;
        voiceVolumeValue.value = `${voiceVolumeControl.value}%`;
        if (!currentLineIsCue) speaker.volume = voiceVolume;
        writeStore('vuon-van:voice-volume', String(voiceVolume));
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

    gardenMusic.onStateChange = syncMusicControls;
    syncMusicControls();

    ui.music.addEventListener('click', async () => {
        const requested = !gardenMusic.enabled;
        const enabled = await gardenMusic.setEnabled(requested);
        if (requested && !enabled) ui.feedback.textContent = 'Máy chưa bật được nhạc nền. Con vẫn nghe Thỏ và chơi được nhé.';
        syncMusicControls();
        trackPlay(enabled ? 'Bật nhạc nền' : 'Tắt nhạc nền');
    });
}

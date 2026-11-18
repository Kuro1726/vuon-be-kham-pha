'use strict';

const observer = document.getElementById('observer');
const observerToggle = document.getElementById('observer-toggle');
const observerClear = document.getElementById('observer-clear');
const observerStatus = document.getElementById('observer-status');
const observerEvents = document.getElementById('observer-events');
const observerKey = 'vuon-van:observation-log';
const observerLimit = 200;
const observerTime = new Intl.DateTimeFormat('vi-VN', { timeStyle: 'medium' });
let recording = false;
let storedOnDevice = true;
let observationLog = readObservationLog();

function readObservationLog() {
    try {
        const saved = JSON.parse(localStorage.getItem(observerKey) ?? '[]');
        return Array.isArray(saved) ? saved.slice(0, observerLimit).filter((entry) => (
            typeof entry?.description === 'string' && typeof entry?.time === 'number'
            && Number.isFinite(new Date(entry.time).getTime())
        )) : [];
    } catch {
        return [];
    }
}

function recordObservation(description) {
    if (!recording) return;
    if (storedOnDevice) observationLog = readObservationLog();
    observationLog.unshift({ time: Date.now(), description });
    observationLog.length = Math.min(observationLog.length, observerLimit);
    try {
        localStorage.setItem(observerKey, JSON.stringify(observationLog));
    } catch {
        storedOnDevice = false;
    }
    if (observer.open) renderObservationLog();
}

function renderObservationLog() {
    const state = recording ? 'Đang ghi' : 'Đang tắt';
    const storage = storedOnDevice ? '' : ' Trình duyệt chưa lưu được. Nhật ký hiện chỉ có trong trang này.';
    observerStatus.textContent = `${state}. ${observationLog.length} lượt gần nhất.${storage}`;
    observerToggle.setAttribute('aria-pressed', String(recording));
    observerToggle.textContent = recording ? 'Dừng ghi' : 'Bật ghi lượt bấm';
    observerClear.disabled = observationLog.length === 0;
    observerEvents.replaceChildren(...observationLog.map(({ time, description }) => {
        const row = document.createElement('li');
        row.textContent = `${observerTime.format(time)} · ${description}`;
        return row;
    }));
}

observerToggle.addEventListener('click', () => {
    recording = !recording;
    renderObservationLog();
});
observerClear.addEventListener('click', () => {
    try {
        localStorage.removeItem(observerKey);
        observationLog = [];
        renderObservationLog();
    } catch {
        observerStatus.textContent = 'Trình duyệt chưa cho phép xóa nhật ký.';
    }
});
observer.addEventListener('toggle', () => {
    if (!observer.open) return;
    if (storedOnDevice) observationLog = readObservationLog();
    renderObservationLog();
});

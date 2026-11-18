'use strict';

const observer = document.getElementById('observer');
const observerToggle = document.getElementById('observer-toggle');
const observerExport = document.getElementById('observer-export');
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
    observerExport.disabled = observationLog.length === 0;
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

function csvCell(value) {
    const text = /^[\s\u0000-\u001f\ufeff]*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(value) ? `'${value}` : value;
    return `"${text.replaceAll('"', '""')}"`;
}

observerExport.addEventListener('click', () => {
    if (storedOnDevice) observationLog = readObservationLog();
    if (observationLog.length === 0) {
        renderObservationLog();
        return;
    }

    const exportedAt = new Date().toISOString();
    const rows = [['Thời điểm (UTC)', 'Thao tác'], ...[...observationLog].reverse().map(({ time, description }) => [
        new Date(time).toISOString(), description,
    ])];
    const csv = rows.map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
    const download = document.createElement('a');
    download.href = url;
    download.download = `vuon-van-nhat-ky-${exportedAt.slice(0, 19).replaceAll(':', '-')}.csv`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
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

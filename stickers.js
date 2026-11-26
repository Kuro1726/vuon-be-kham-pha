'use strict';

const STICKER_KEY_OWNED = 'vuon-van:stickers-owned';
const STICKER_KEY_BOARD = 'vuon-van:stickers-board';
const STICKER_CATALOG = [
  ['flower', 'Hoa hồng'], ['rabbit', 'Bạn Thỏ'], ['cat', 'Mèo con'], ['bird', 'Chim xanh'],
  ['duck', 'Vịt vàng'], ['squirrel', 'Bạn Sóc'], ['seat-fox', 'Bạn Cáo'], ['seat-bear', 'Gấu nhỏ'],
  ['turtle', 'Rùa xanh'], ['elephant', 'Voi con'], ['bee', 'Ong mật'], ['strawberry', 'Dâu tây'],
  ['apple', 'Táo đỏ'], ['icecream', 'Que kem'], ['lotus', 'Hoa sen'], ['daisy', 'Hoa cúc'],
  ['train', 'Tàu hỏa'], ['toy-car', 'Ô tô'], ['toy-ball', 'Quả bóng'], ['guitar', 'Đàn gỗ'],
  ['orange', 'Quả cam'], ['papaya', 'Đu đủ'], ['cake', 'Bánh kem'], ['watermelon', 'Dưa hấu']
].map(([id, label]) => ({ id, label }));

let selectedSticker = null;

function readStickerOwned() {
  try {
    const raw = JSON.parse(localStorage.getItem(STICKER_KEY_OWNED) ?? '[]');
    return Array.isArray(raw) ? raw.filter(id => STICKER_CATALOG.some(s => s.id === id)) : [];
  } catch { return []; }
}

function writeStickerOwned(list) {
  try { localStorage.setItem(STICKER_KEY_OWNED, JSON.stringify([...new Set(list)])); } catch {}
}

function readStickerBoard() {
  try {
    const raw = JSON.parse(localStorage.getItem(STICKER_KEY_BOARD) ?? '[]');
    return Array.isArray(raw) ? raw.filter(p => p && STICKER_CATALOG.some(s => s.id === p.id) && Number.isFinite(p.x) && Number.isFinite(p.y)) : [];
  } catch { return []; }
}

function writeStickerBoard(items) {
  try { localStorage.setItem(STICKER_KEY_BOARD, JSON.stringify(items.slice(0, 40))); } catch {}
}

function unlockLessonSticker(rhyme) {
  const owned = readStickerOwned();
  let hash = 0;
  for (const ch of rhyme) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
  let pick = STICKER_CATALOG[hash % STICKER_CATALOG.length];
  if (owned.includes(pick.id)) {
    const missing = STICKER_CATALOG.find(s => !owned.includes(s.id));
    if (missing) pick = missing;
  }
  const isNew = !owned.includes(pick.id);
  if (isNew) {
    owned.push(pick.id);
    writeStickerOwned(owned);
  }
  syncStickerCount();
  return { sticker: pick, isNew };
}

function syncStickerCount() {
  const count = document.getElementById('sticker-count');
  if (count) count.textContent = `${readStickerOwned().length}/${STICKER_CATALOG.length}`;
}

function renderStickerBook() {
  const tray = document.getElementById('sticker-tray');
  const board = document.getElementById('sticker-board');
  const hint = document.getElementById('sticker-hint');
  if (!tray || !board) return;
  const owned = readStickerOwned();
  tray.replaceChildren();
  for (const item of STICKER_CATALOG) {
    const unlocked = owned.includes(item.id);
    const btn = element('button', `sticker-item${unlocked ? '' : ' is-locked'}${selectedSticker === item.id ? ' is-selected' : ''}`);
    btn.type = 'button';
    btn.disabled = !unlocked;
    btn.setAttribute('aria-label', unlocked ? `Chọn sticker ${item.label}` : `Sticker ${item.label} chưa mở`);
    if (unlocked) btn.append(artwork(item.id));
    else btn.append(element('span', 'sticker-lock', '?'));
    btn.addEventListener('click', () => {
      selectedSticker = selectedSticker === item.id ? null : item.id;
      playButtonTap?.(true);
      renderStickerBook();
    });
    tray.append(btn);
  }
  const active = STICKER_CATALOG.find(s => s.id === selectedSticker);
  if (hint) {
    hint.textContent = owned.length === 0
      ? 'Hoàn thành 1 bài học để mở khóa sticker đầu tiên nhé!'
      : active ? `Chạm vào khu vườn bên dưới để dán ${active.label}!` : 'Chạm một sticker ở trên rồi chạm vào vườn để dán.';
  }
  board.replaceChildren();
  const placed = readStickerBoard();
  placed.forEach((entry, index) => {
    const pin = element('button', 'placed-sticker');
    pin.type = 'button';
    pin.style.left = `${entry.x}%`;
    pin.style.top = `${entry.y}%`;
    const meta = STICKER_CATALOG.find(s => s.id === entry.id);
    pin.setAttribute('aria-label', `Gỡ ${meta?.label || 'sticker'}`);
    pin.append(artwork(entry.id));
    pin.addEventListener('click', event => {
      event.stopPropagation();
      const next = readStickerBoard();
      next.splice(index, 1);
      writeStickerBoard(next);
      playButtonTap?.(true);
      renderStickerBook();
    });
    board.append(pin);
  });
}

function openStickerBook() {
  const modal = document.getElementById('sticker-modal');
  if (!modal) return;
  modal.hidden = false;
  renderStickerBook();
}

function closeStickerBook() {
  const modal = document.getElementById('sticker-modal');
  if (modal) modal.hidden = true;
}

function resetStickers() {
  selectedSticker = null;
  try { localStorage.removeItem(STICKER_KEY_OWNED); localStorage.removeItem(STICKER_KEY_BOARD); } catch {}
  syncStickerCount();
}

document.addEventListener('DOMContentLoaded', () => {
  syncStickerCount();
  document.getElementById('sticker-open')?.addEventListener('click', openStickerBook);
  document.getElementById('sticker-close')?.addEventListener('click', closeStickerBook);
  document.getElementById('sticker-clear')?.addEventListener('click', () => {
    writeStickerBoard([]);
    renderStickerBook();
  });
  document.getElementById('sticker-board')?.addEventListener('click', event => {
    if (!selectedSticker) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(12, Math.min(88, ((event.clientY - rect.top) / rect.height) * 100));
    const items = readStickerBoard();
    items.push({ id: selectedSticker, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 });
    writeStickerBoard(items);
    playButtonTap?.();
    renderStickerBook();
  });
});

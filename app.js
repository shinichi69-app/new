import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
  onSnapshot,
  collection,
  query,
  orderBy,
  limit,
  addDoc,
  deleteDoc,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

// =========================================================
// DATA CATALOG (Preserved 100% from original portfolio)
// =========================================================
const WORK_DATA = {
  1: {
    module: 'MG MASTER',
    text: '> [MG MASTER]\n- พัฒนาทักษะการขาย และข้อมูลผลิตภัณฑ์\n- เพื่อสร้างทีมขายคุณภาพ'
  },
  2: {
    module: 'MARKETING',
    text: '> [MARKETING]\n- วางแผนกลยุทธ์การตลาดทั้งออฟไลน์ และออนไลน์\n- ผลิตสื่อเพื่อเพิ่มโอกาสทางการขาย'
  },
  3: {
    module: 'IT SUPPORT',
    text: '> [IT SUPPORT]\n- แก้ไขปัญหาระบบ Network ภายในองค์กร\n- ซ่อมบำรุงเบื้องต้น'
  },
  4: {
    module: 'ADMIN / Stock',
    text: '> [ADMIN / Stock]\n- บริหารจัดการระบบคลังสินค้า\n- แก้ปัญหาและประสานงานระหว่างลูกค้ากับพนักงาน\n- ดูแลระบบงานขาย'
  },
  5: {
    module: 'Developer',
    text: '> [Developer]\n- พัฒนาเว็บและแอปพลิเคชัน\n- ออกแบบ UI/UX\n- วางโครงสร้าง Database พื้นฐาน โดยใช้ระบบ AI'
  }
};

const TOOLS_DATA = [
  {
    num: '01',
    title: 'ใบเสนอราคารถยนต์ออนไลน์',
    desc: 'ระบบสร้างใบเสนอราคาสำหรับงานขายรถยนต์แบบรวดเร็ว',
    category: 'auto',
    badge: 'AUTO / MG',
    url: 'https://shinichi69-app.github.io/AUTO-QUOTATION-SYSTEM/'
  },
  {
    num: '02',
    title: 'ตารางค่างวดออนไลน์',
    desc: 'คำนวณและเปรียบเทียบตารางค่างวดรถยนต์ออนไลน์',
    category: 'auto',
    badge: 'AUTO / MG',
    url: 'https://shinichi69-app.github.io/Price-Schedule/'
  },
  {
    num: '03',
    title: 'ใบส่งมอบงาน & ใบวางบิล',
    desc: 'สร้างและจัดการเอกสารใบส่งมอบงานพร้อมใบวางบิล',
    category: 'doc',
    badge: 'DOCUMENT',
    url: 'https://shinichi69-app.github.io/Delivery-Note/'
  },
  {
    num: '04',
    title: 'ใบสั่งซื้อ / ใบขออนุมัติ',
    desc: 'จัดทำเอกสาร PO และใบขออนุมัติสั่งซื้อออนไลน์',
    category: 'doc',
    badge: 'DOCUMENT',
    url: 'https://shinichi69-app.github.io/po/'
  },
  {
    num: '05',
    title: 'แอปบันทึกรายรับ-รายจ่าย',
    desc: 'วางแผนและติดตามรายรับ-รายจ่ายส่วนตัวได้ง่าย',
    category: 'life',
    badge: 'FINANCE',
    url: 'https://shinichi69-app.github.io/Financial-Plan/'
  },
  {
    num: '06',
    title: 'แอปเช็คเวลาต่างประเทศ',
    desc: 'แดชบอร์ดตรวจสอบเวลาหลายโซนเวลาแบบเรียลไทม์',
    category: 'util',
    badge: 'UTILITY',
    url: 'https://shinichi69-app.github.io/Clock-Dashboard/'
  },
  {
    num: '07',
    title: 'แอปสุขภาพ',
    desc: 'เครื่องมือช่วยบันทึกและดูแลข้อมูลสุขภาพประจำวัน',
    category: 'life',
    badge: 'HEALTH',
    url: 'https://shinichi69-app.github.io/health/'
  },
  {
    num: '08',
    title: 'สร้าง QRCODE FREE',
    desc: 'สร้างคิวอาร์โค้ดฟรี พร้อมดาวน์โหลดใช้งานได้ทันที',
    category: 'util',
    badge: 'UTILITY',
    url: 'https://shinichi69-app.github.io/Qr-code-free/'
  },
  {
    num: '09',
    title: 'รอเพิ่ม',
    desc: 'โมดูลเครื่องมือใหม่กำลังอยู่ในระหว่างการพัฒนา',
    category: 'util',
    badge: 'COMING SOON',
    url: ''
  },
  {
    num: '10',
    title: 'รอเพิ่ม',
    desc: 'โมดูลเครื่องมือใหม่กำลังอยู่ในระหว่างการพัฒนา',
    category: 'util',
    badge: 'COMING SOON',
    url: ''
  }
];

const PERSONAL_DATA = [
  { num: '01', title: 'Office', desc: 'แดชบอร์ดจัดการงานภายในออฟฟิศ', badge: 'INTERNAL', url: 'https://shinichi69-app.github.io/office-day/' },
  { num: '02', title: 'IMARKETING', desc: 'ระบบ iMarketing MG Thailand (CAS)', badge: 'MG SYSTEM', url: 'https://imarketing.mgthai.com/cas/login?service=https://imarketing.mgthai.com/epc/shiro-cas' },
  { num: '03', title: 'BACKEND MGSALE', desc: 'ระบบหลังบ้าน MGSales Froggenius', badge: 'BACKEND', url: 'https://mgsales.froggenius.com/backend/login.html' },
  { num: '04', title: 'BACKEND EVOLT', desc: 'ระบบหลังบ้าน Partner Evolt', badge: 'BACKEND', url: 'https://partner.evolt.co.th/admin/login' },
  { num: '05', title: 'BACKEND EPDI', desc: 'ระบบ EPDI Dealer Portal', badge: 'BACKEND', url: 'https://epdi.mgthai.com/signin?redirect=%2Fdealer%2Fstate%2Fnew' },
  { num: '06', title: 'BACKEND FIREBASE', desc: 'Firebase Console จัดการ Auth & Firestore', badge: 'CLOUD', url: 'https://console.firebase.google.com/u/0/' },
  { num: '07', title: 'Report MG', desc: 'ตารางรายงานข้อมูล MG (Google Sheets)', badge: 'REPORT', url: 'https://docs.google.com/spreadsheets/d/1uO4d4cUUxjsjPbObFo5C2G3PyyYyQZrwygxPZIRv4zg/edit?gid=9102601#gid=9102601' },
  { num: '08', title: 'Manager data', desc: 'แดชบอร์ดสรุปข้อมูลสำหรับผู้จัดการ', badge: 'DASHBOARD', url: 'https://mgubon69.github.io/Dashboard-mg/' }
];

const ALLOWED_CATEGORIES = new Set(['UPDATE', 'NEWS', 'ANNOUNCEMENT', 'ALERT', 'SYSTEM']);

const VIEW_HASH_MAP = {
  'view-home': 'home',
  'view-works': 'works',
  'view-tools': 'tools',
  'view-news': 'news',
  'view-personal': 'personal'
};

// =========================================================
// DOM HELPERS & SAFETY
// =========================================================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = String(text ?? '');
  return div.innerHTML;
}

function sanitizeCategory(cat) {
  const upper = String(cat || 'NEWS').toUpperCase();
  return ALLOWED_CATEGORIES.has(upper) ? upper : 'NEWS';
}

function linkifySafe(rawText) {
  const escaped = escapeHtml(rawText);
  return escaped.replace(
    /(https?:\/\/[^\s<>"']+)/g,
    (url) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`
  );
}

// =========================================================
// STATE
// =========================================================
let currentUser = null;
let allNews = [];
let newsFilterCategory = 'ALL';
let newsSearchTerm = '';
let toolsFilterCategory = 'all';
let toolsSearchTerm = '';
let personalSearchTerm = '';
let knownNewsIds = new Set();
let isFirstNewsLoad = true;
let newsUnsubscribe = null;
let activeWorkId = null;
let typingTimer = null;
let confirmResolver = null;
let cmdSelectedIndex = 0;

// =========================================================
// TOAST
// =========================================================
window.showToast = function showToast(message, type = 'success') {
  const container = $('#toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = type === 'error' ? `[ ! ] ${message}` : `[ OK ] ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
};

// =========================================================
// VIEW ROUTING (Synced with URL Hash + Owner Guard)
// =========================================================
window.switchView = function switchView(viewId, updateHash = true) {
  if (viewId === 'view-personal' && !currentUser) {
    window.showToast('RESTRICTED: กรุณาเข้าสู่ระบบ Owner Mode ก่อน', 'error');
    window.toggleModal(true);
    return;
  }

  const target = document.getElementById(viewId);
  if (!target) return;

  $$('.view-container').forEach((view) => {
    view.classList.toggle('hidden', view.id !== viewId);
  });

  $$('.nav-link').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewId);
  });

  if (updateHash && VIEW_HASH_MAP[viewId]) {
    const nextHash = `#${VIEW_HASH_MAP[viewId]}`;
    if (location.hash !== nextHash) {
      history.pushState(null, '', nextHash);
    }
  }

  toggleAssistiveMenu(false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

function applyRouteFromHash() {
  const key = location.hash.replace('#', '').toLowerCase();
  const entry = Object.entries(VIEW_HASH_MAP).find(([, h]) => h === key);
  const viewId = entry ? entry[0] : 'view-home';
  if (viewId === 'view-personal' && !currentUser) {
    window.switchView('view-home', false);
    return;
  }
  window.switchView(viewId, false);
}

// =========================================================
// MODALS: LOGIN, CONFIRM, COMMAND PALETTE
// =========================================================
window.toggleModal = function toggleModal(show) {
  const modal = $('#login-modal');
  const form = $('#login-form');
  if (!modal) return;
  modal.classList.toggle('open', show);
  modal.setAttribute('aria-hidden', String(!show));
  if (show) {
    toggleAssistiveMenu(false);
    setTimeout(() => $('#login-email')?.focus(), 100);
  } else if (form) {
    form.reset();
    const passInput = $('#login-pass');
    const toggleBtn = $('#btn-toggle-pass');
    if (passInput) passInput.type = 'password';
    if (toggleBtn) toggleBtn.textContent = 'SHOW';
  }
};

function openConfirmModal(message) {
  const modal = $('#confirm-modal');
  const msgEl = $('#confirm-message');
  if (!modal || !msgEl) return Promise.resolve(false);
  msgEl.textContent = message;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  return new Promise((resolve) => {
    confirmResolver = resolve;
  });
}

function closeConfirmModal(result) {
  const modal = $('#confirm-modal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  if (confirmResolver) {
    confirmResolver(result);
    confirmResolver = null;
  }
}

function getCommandItems() {
  const items = [
    { group: 'VIEW', title: 'Home — หน้าหลัก', keywords: 'home หน้าแรก หลัก', action: () => window.switchView('view-home') },
    { group: 'VIEW', title: 'Works — Job Description (มนุษย์เป็ด)', keywords: 'work job description mg', action: () => window.switchView('view-works') },
    { group: 'VIEW', title: 'Tools — Utility Tools (เครื่องมือ)', keywords: 'tools เครื่องมือ utility', action: () => window.switchView('view-tools') },
    { group: 'VIEW', title: 'Live Updates — ข่าวสารเรียลไทม์', keywords: 'live news updates ข่าว', action: () => window.switchView('view-news') }
  ];

  if (currentUser) {
    items.push({
      group: 'VIEW',
      title: 'Personal Access — ลิงก์ส่วนตัว (Owner)',
      keywords: 'personal owner private',
      action: () => window.switchView('view-personal')
    });
  }

  Object.entries(WORK_DATA).forEach(([id, item]) => {
    items.push({
      group: 'WORK',
      title: `${item.module} (0${id})`,
      keywords: `work ${item.module} ${item.text}`,
      action: () => {
        window.switchView('view-works');
        const btn = document.querySelector(`.work-card-btn[data-work="${id}"]`);
        window.filterWork(Number(id), btn);
      }
    });
  });

  TOOLS_DATA.filter((t) => t.url).forEach((t) => {
    items.push({
      group: 'TOOL',
      title: `${t.title} — ${t.badge}`,
      keywords: `${t.title} ${t.desc} ${t.badge}`,
      action: () => window.open(t.url, '_blank', 'noopener,noreferrer')
    });
  });

  if (currentUser) {
    PERSONAL_DATA.forEach((p) => {
      items.push({
        group: 'PERSONAL',
        title: `${p.title} — ${p.badge}`,
        keywords: `${p.title} ${p.desc} ${p.badge}`,
        action: () => window.open(p.url, '_blank', 'noopener,noreferrer')
      });
    });
  }

  items.push({
    group: 'AUTH',
    title: currentUser ? 'Deactivate Owner Mode (Logout)' : 'Owner Login — เข้าสู่ระบบ',
    keywords: 'login logout auth owner',
    action: () => {
      if (currentUser) handleLogout();
      else window.toggleModal(true);
    }
  });

  return items;
}

function renderCommandResults(queryText = '') {
  const container = $('#cmd-results');
  if (!container) return;
  const q = queryText.trim().toLowerCase();
  const filtered = getCommandItems().filter(
    (item) => !q || item.title.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
  );

  cmdSelectedIndex = 0;
  if (filtered.length === 0) {
    container.innerHTML = '<div class="cmd-empty">ไม่พบคำสั่งที่ตรงกับคำค้นหา</div>';
    return;
  }

  container.innerHTML = '';
  filtered.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cmd-item${idx === 0 ? ' selected' : ''}`;
    btn.setAttribute('role', 'option');
    btn.innerHTML = `
      <span class="cmd-item-title">${escapeHtml(item.title)}</span>
      <span class="cmd-item-group">${escapeHtml(item.group)}</span>
    `;
    btn.addEventListener('click', () => {
      window.toggleCommandPalette(false);
      item.action();
    });
    container.appendChild(btn);
  });
  container._items = filtered;
}

window.toggleCommandPalette = function toggleCommandPalette(show) {
  const modal = $('#cmd-modal');
  const input = $('#cmd-input');
  if (!modal) return;
  modal.classList.toggle('open', show);
  modal.setAttribute('aria-hidden', String(!show));
  if (show) {
    toggleAssistiveMenu(false);
    if (input) input.value = '';
    renderCommandResults('');
    setTimeout(() => input?.focus(), 60);
  }
};

// =========================================================
// WORKS CONSOLE (Typewriter + Replay + Copy)
// =========================================================
window.filterWork = function filterWork(id, btnElement) {
  $$('.work-card-btn').forEach((btn) => btn.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');

  const work = WORK_DATA[id];
  const textDisplay = $('#panel-text');
  const moduleLabel = $('#console-module-name');
  if (!textDisplay) return;

  activeWorkId = id;
  if (moduleLabel) {
    moduleLabel.textContent = work ? `CONSOLE_OUTPUT // ${work.module}` : 'CONSOLE_OUTPUT // ERROR';
  }

  clearTimeout(typingTimer);
  const fullText = work ? work.text : '> ERROR: DATA NOT FOUND.';
  let charIndex = 0;

  textDisplay.innerHTML = '<span class="cursor-blink"></span>';

  function typeStep() {
    if (charIndex < fullText.length) {
      const slice = fullText.slice(0, charIndex + 1);
      textDisplay.innerHTML = `${escapeHtml(slice)}<span class="cursor-blink"></span>`;
      charIndex++;
      typingTimer = setTimeout(typeStep, 18);
    }
  }
  typeStep();
};

window.replayWorkTyping = function replayWorkTyping() {
  if (!activeWorkId) {
    const firstBtn = document.querySelector('.work-card-btn[data-work="1"]');
    window.filterWork(1, firstBtn);
    return;
  }
  const btn = document.querySelector(`.work-card-btn[data-work="${activeWorkId}"]`);
  window.filterWork(activeWorkId, btn);
};

window.copyWorkText = async function copyWorkText() {
  const work = activeWorkId ? WORK_DATA[activeWorkId] : null;
  if (!work) {
    window.showToast('กรุณาเลือกโมดูลก่อนคัดลอก', 'error');
    return;
  }
  try {
    await navigator.clipboard.writeText(work.text);
    window.showToast('คัดลอกรายละเอียดแล้ว', 'success');
  } catch {
    window.showToast('ไม่สามารถคัดลอกอัตโนมัติได้', 'error');
  }
};

// =========================================================
// RENDER TOOLS & PERSONAL GRIDS
// =========================================================
function createLinkCard(item, prefix) {
  const card = document.createElement('article');
  const isDisabled = !item.url;
  card.className = `tool-card${isDisabled ? ' is-disabled' : ''}`;

  card.innerHTML = `
    <div>
      <div class="tool-card-top">
        <span class="tool-num">${escapeHtml(prefix)} // ${escapeHtml(item.num)}</span>
        <span class="tool-badge">${escapeHtml(item.badge)}</span>
      </div>
      <div class="tool-card-body" style="margin-top: 10px;">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.desc)}</p>
      </div>
    </div>
    <div class="tool-card-footer">
      ${
        isDisabled
          ? '<span class="muted-mono">SOON // WAIT</span>'
          : `<a href="${escapeHtml(item.url)}" class="tool-open-link" target="_blank" rel="noopener noreferrer">OPEN LINK ↗</a>
             <button type="button" class="tool-copy-btn">COPY URL</button>`
      }
    </div>
  `;

  if (!isDisabled) {
    const copyBtn = card.querySelector('.tool-copy-btn');
    copyBtn?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(item.url);
        window.showToast(`คัดลอกลิงก์ ${item.title} แล้ว`, 'success');
      } catch {
        window.showToast('คัดลอกลิงก์ไม่สำเร็จ', 'error');
      }
    });
  }
  return card;
}

function renderToolsGrid() {
  const grid = $('#tools-grid');
  if (!grid) return;
  const q = toolsSearchTerm.trim().toLowerCase();
  const list = TOOLS_DATA.filter((item) => {
    const matchCat = toolsFilterCategory === 'all' || item.category === toolsFilterCategory;
    const matchText =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.badge.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  grid.innerHTML = '';
  if (list.length === 0) {
    grid.innerHTML = '<div class="news-empty full-width-btn">ไม่พบเครื่องมือที่ค้นหา</div>';
    return;
  }
  list.forEach((item) => grid.appendChild(createLinkCard(item, 'TOOL')));
}

function renderPersonalGrid() {
  const grid = $('#personal-grid');
  if (!grid) return;
  const q = personalSearchTerm.trim().toLowerCase();
  const list = PERSONAL_DATA.filter(
    (item) =>
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.badge.toLowerCase().includes(q)
  );

  grid.innerHTML = '';
  if (list.length === 0) {
    grid.innerHTML = '<div class="news-empty full-width-btn">ไม่พบลิงก์ที่ค้นหา</div>';
    return;
  }
  list.forEach((item) => grid.appendChild(createLinkCard(item, 'LINK')));
}

// =========================================================
// DRAGGABLE ASSISTIVE TOUCH + QUICK MENU
// =========================================================
function toggleAssistiveMenu(forceState) {
  const menu = $('#assistive-menu');
  const btn = $('#assistive-btn');
  if (!menu || !btn) return;
  const next = typeof forceState === 'boolean' ? forceState : !menu.classList.contains('open');
  menu.classList.toggle('open', next);
  menu.setAttribute('aria-hidden', String(!next));
  btn.setAttribute('aria-expanded', String(next));
}

function initAssistiveTouch() {
  const wrapper = $('#assistive-wrapper');
  const btn = $('#assistive-btn');
  if (!wrapper || !btn) return;

  // Restore saved position
  try {
    const saved = JSON.parse(localStorage.getItem('assistive_pos_shinichi') || 'null');
    if (saved && typeof saved.left === 'number' && typeof saved.top === 'number') {
      const clampedLeft = Math.min(Math.max(8, saved.left), window.innerWidth - 68);
      const clampedTop = Math.min(Math.max(70, saved.top), window.innerHeight - 68);
      wrapper.style.left = `${clampedLeft}px`;
      wrapper.style.top = `${clampedTop}px`;
      wrapper.style.right = 'auto';
      wrapper.style.bottom = 'auto';
    }
  } catch {
    // ignore storage parse error
  }

  let dragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;

  btn.addEventListener('pointerdown', (e) => {
    dragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    const rect = btn.getBoundingClientRect();
    origLeft = rect.left;
    origTop = rect.top;
    btn.setPointerCapture(e.pointerId);
  });

  btn.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 6) moved = true;
    if (!moved) return;

    const newLeft = Math.min(Math.max(8, origLeft + dx), window.innerWidth - 64);
    const newTop = Math.min(Math.max(66, origTop + dy), window.innerHeight - 64);
    wrapper.style.left = `${newLeft}px`;
    wrapper.style.top = `${newTop}px`;
    wrapper.style.right = 'auto';
    wrapper.style.bottom = 'auto';
  });

  btn.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    btn.releasePointerCapture(e.pointerId);
    if (!moved) {
      toggleAssistiveMenu();
    } else {
      const rect = btn.getBoundingClientRect();
      try {
        localStorage.setItem(
          'assistive_pos_shinichi',
          JSON.stringify({ left: rect.left, top: rect.top })
        );
      } catch {
        // ignore storage write error
      }
    }
  });

  $$('.assistive-menu-item').forEach((item) => {
    item.addEventListener('click', () => {
      const action = item.dataset.action;
      toggleAssistiveMenu(false);
      if (action === 'home') window.switchView('view-home');
      else if (action === 'works') window.switchView('view-works');
      else if (action === 'tools') window.switchView('view-tools');
      else if (action === 'news') window.switchView('view-news');
      else if (action === 'cmd') window.toggleCommandPalette(true);
      else if (action === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      else if (action === 'auth') {
        if (currentUser) window.switchView('view-personal');
        else window.toggleModal(true);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) toggleAssistiveMenu(false);
  });
}

// =========================================================
// REAL-TIME CLOCK
// =========================================================
function updateClock() {
  const clockEl = $('#sys-clock');
  if (clockEl) {
    clockEl.textContent = new Date().toLocaleTimeString('en-GB', { hour12: false });
  }
}

// =========================================================
// FIREBASE INITIALIZATION (Original Config Preserved)
// =========================================================
const firebaseConfig = {
  apiKey: 'AIzaSyCGG103Vc3C7xhgW-4XQRU4K0OzuotLx-I',
  authDomain: 'login-15303.firebaseapp.com',
  projectId: 'login-15303',
  storageBucket: 'login-15303.firebasestorage.app',
  messagingSenderId: '403564723749',
  appId: '1:403564723749:web:e57a87696ccb7e17b049cc',
  measurementId: 'G-NX2PYPDR3G'
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// =========================================================
// AUTH STATE
// =========================================================
onAuthStateChanged(auth, (user) => {
  currentUser = user;
  const roleTag = $('#role-tag');
  const hudMode = $('#hud-mode-label');
  const metaTheme = $('#meta-theme-color');
  const assistiveAuthBtn = $('#assistive-auth-action');

  if (user) {
    document.body.classList.add('owner-mode');
    if (roleTag) roleTag.textContent = '[ OWNER ]';
    if (hudMode) hudMode.textContent = 'OWNER';
    if (metaTheme) metaTheme.setAttribute('content', '#060503');
    if (assistiveAuthBtn) assistiveAuthBtn.textContent = 'PERSONAL ACCESS';
  } else {
    document.body.classList.remove('owner-mode');
    if (roleTag) roleTag.textContent = '[ SUPPORTER ]';
    if (hudMode) hudMode.textContent = 'PUBLIC';
    if (metaTheme) metaTheme.setAttribute('content', '#09090b');
    if (assistiveAuthBtn) assistiveAuthBtn.textContent = 'OWNER LOGIN';
    resetNewsForm();
    if (!$('#view-personal')?.classList.contains('hidden')) {
      window.switchView('view-home');
    }
  }
});

async function handleLogout() {
  try {
    await signOut(auth);
    window.showToast('LOGGED OUT: ออกจากระบบสำเร็จ', 'success');
  } catch {
    window.showToast('เกิดข้อผิดพลาดในการออกจากระบบ', 'error');
  }
}

// =========================================================
// VISITOR COUNTER
// =========================================================
const visitorDocRef = doc(db, 'stats', 'visitors');
const visitorCountEl = $('#visitor-count');

onSnapshot(
  visitorDocRef,
  (docSnap) => {
    if (!visitorCountEl) return;
    visitorCountEl.textContent = docSnap.exists()
      ? Number(docSnap.data().count || 0).toLocaleString()
      : '0';
  },
  () => {
    if (visitorCountEl) visitorCountEl.textContent = 'OFF';
  }
);

async function recordVisit() {
  const key = 'hasVisited_shinichi';
  if (localStorage.getItem(key)) return;
  try {
    const docSnap = await getDoc(visitorDocRef);
    if (!docSnap.exists()) {
      await setDoc(visitorDocRef, { count: 1 });
    } else {
      await updateDoc(visitorDocRef, { count: increment(1) });
    }
    localStorage.setItem(key, 'true');
  } catch {
    // gracefully ignore offline/rules block during local preview
  }
}

// =========================================================
// LIVE NEWS UPDATES (Create, Edit, Delete, Filter, Search)
// =========================================================
function formatTimestamp(timestamp) {
  if (!timestamp) return '—';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'เมื่อสักครู่';
  if (diffMins < 60) return `${diffMins} นาทีที่แล้ว`;
  if (diffHours < 24) return `${diffHours} ชั่วโมงที่แล้ว`;
  if (diffDays < 7) return `${diffDays} วันที่แล้ว`;

  return date.toLocaleString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function updateHomeLatestPreview() {
  const previewBody = $('#home-latest-content');
  const homeCount = $('#home-news-count');
  if (homeCount) homeCount.textContent = String(allNews.length).padStart(2, '0');
  if (!previewBody) return;

  if (allNews.length === 0) {
    previewBody.innerHTML = '<p class="muted-mono">ยังไม่มีประกาศล่าสุดในขณะนี้</p>';
    return;
  }

  const latest = allNews[0];
  const cat = sanitizeCategory(latest.category);
  previewBody.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
      <span class="news-category cat-${cat}">${cat}</span>
      <span class="news-time">${escapeHtml(formatTimestamp(latest.timestamp))}</span>
    </div>
    <div class="latest-preview-title">${escapeHtml(latest.title || 'ไม่มีหัวข้อ')}</div>
    <div class="latest-preview-snippet">${escapeHtml(latest.content || '')}</div>
  `;
}

function startEditNews(news) {
  $('#editing-news-id').value = news.id;
  $('#news-category').value = sanitizeCategory(news.category);
  $('#news-title').value = news.title || '';
  $('#news-content').value = news.content || '';
  $('#news-char-count').textContent = String((news.content || '').length);
  $('#news-form-mode-label').textContent = 'EDITING POST';
  $('#btn-cancel-edit').style.display = 'inline-block';
  $('#btn-post-news').innerHTML = '<span>SAVE CHANGES</span>';
  $('#news-form-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('#news-title')?.focus();
}

function resetNewsForm() {
  const form = $('#news-form');
  if (!form) return;
  form.reset();
  $('#editing-news-id').value = '';
  $('#news-char-count').textContent = '0';
  $('#news-form-mode-label').textContent = 'OWNER POSTING TERMINAL';
  $('#btn-cancel-edit').style.display = 'none';
  $('#btn-post-news').innerHTML = '<span>PUBLISH NOW</span>';
}

function renderNewsFeed() {
  const feed = $('#news-feed');
  const emptyEl = $('#news-empty');
  const emptyText = $('#news-empty-text');
  const totalCount = $('#news-total-count');
  const lastUpdate = $('#news-last-update');
  if (!feed || !emptyEl) return;

  if (totalCount) totalCount.textContent = String(allNews.length);
  if (lastUpdate) {
    lastUpdate.textContent = allNews.length > 0 ? formatTimestamp(allNews[0].timestamp) : '—';
  }

  const q = newsSearchTerm.trim().toLowerCase();
  const filtered = allNews.filter((item) => {
    const cat = sanitizeCategory(item.category);
    const matchCat = newsFilterCategory === 'ALL' || cat === newsFilterCategory;
    const matchText =
      !q ||
      String(item.title || '').toLowerCase().includes(q) ||
      String(item.content || '').toLowerCase().includes(q) ||
      cat.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  feed.innerHTML = '';
  if (filtered.length === 0) {
    emptyEl.style.display = 'block';
    if (emptyText) {
      emptyText.textContent =
        allNews.length === 0
          ? 'ยังไม่มีข่าวสารในขณะนี้'
          : 'ไม่พบข่าวสารที่ตรงกับตัวกรองหรือคำค้นหา';
    }
    return;
  }

  emptyEl.style.display = 'none';
  filtered.forEach((news) => {
    const cat = sanitizeCategory(news.category);
    const card = document.createElement('article');
    card.className = 'news-card';
    card.dataset.category = cat;
    card.dataset.id = news.id;

    const newBadge = news._isNew ? '<span class="news-new-badge">NEW</span>' : '';
    const editedLabel = news.editedAt ? ' (แก้ไขแล้ว)' : '';

    card.innerHTML = `
      <div class="news-header">
        <div class="news-meta">
          <span class="news-category cat-${cat}">${cat}</span>
          ${newBadge}
        </div>
        <span class="news-time">${escapeHtml(formatTimestamp(news.timestamp))}${editedLabel}</span>
      </div>
      <h3 class="news-title">${escapeHtml(news.title || 'ไม่มีหัวข้อ')}</h3>
      <div class="news-content">${linkifySafe(news.content || '')}</div>
      <div class="news-footer">
        <span class="news-author">BY // ${escapeHtml(news.author || 'SYSTEM')}</span>
        <div class="news-owner-actions">
          <button type="button" class="btn-edit-news">EDIT</button>
          <button type="button" class="btn-delete-news">DELETE</button>
        </div>
      </div>
    `;

    card.querySelector('.btn-edit-news')?.addEventListener('click', () => {
      if (!currentUser) return;
      startEditNews(news);
    });

    card.querySelector('.btn-delete-news')?.addEventListener('click', async () => {
      if (!currentUser) {
        window.showToast('ไม่มีสิทธิ์ลบข่าว', 'error');
        return;
      }
      const ok = await openConfirmModal(`ยืนยันการลบ "${news.title || 'ข่าวนี้'}" ใช่หรือไม่?`);
      if (!ok) return;
      try {
        await deleteDoc(doc(db, 'updates', news.id));
        window.showToast('ลบข่าวสำเร็จ', 'success');
      } catch {
        window.showToast('ลบข่าวไม่สำเร็จ', 'error');
      }
    });

    feed.appendChild(card);
  });
}

function initNewsListener() {
  if (newsUnsubscribe) newsUnsubscribe();
  const loadingEl = $('#news-loading');
  const statusEl = $('#news-conn-status');

  const newsQuery = query(
    collection(db, 'updates'),
    orderBy('timestamp', 'desc'),
    limit(50)
  );

  newsUnsubscribe = onSnapshot(
    newsQuery,
    (snapshot) => {
      const nextIds = new Set();
      allNews = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        nextIds.add(docSnap.id);
        return {
          ...data,
          id: docSnap.id,
          _isNew: !knownNewsIds.has(docSnap.id) && !isFirstNewsLoad
        };
      });
      knownNewsIds = nextIds;
      isFirstNewsLoad = false;

      if (loadingEl) loadingEl.style.display = 'none';
      if (statusEl) {
        statusEl.textContent = '● CONNECTED';
        statusEl.className = 'status-online';
      }

      renderNewsFeed();
      updateHomeLatestPreview();
    },
    (error) => {
      console.error('News Listener Error:', error);
      if (loadingEl) {
        loadingEl.style.display = 'block';
        loadingEl.innerHTML = '<p style="color: var(--danger);">ไม่สามารถเชื่อมต่อฐานข้อมูลข่าวสารได้ในขณะนี้</p>';
      }
      if (statusEl) {
        statusEl.textContent = '● OFFLINE';
        statusEl.className = 'status-error';
      }
    }
  );
}

// =========================================================
// BIND EVENTS & BOOTSTRAP
// =========================================================
function bindEvents() {
  // Login Form
  $('#login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = $('#login-email').value.trim();
    const password = $('#login-pass').value;
    const submitBtn = $('#btn-submit-login');
    submitBtn.disabled = true;
    submitBtn.textContent = 'VERIFYING...';
    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.showToast('ACCESS GRANTED: ยินดีต้อนรับกลับ', 'success');
      window.toggleModal(false);
    } catch {
      window.showToast('ACCESS DENIED: อีเมลหรือรหัสผ่านไม่ถูกต้อง', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'EXECUTE ACCESS';
    }
  });

  // Password Toggle
  $('#btn-toggle-pass')?.addEventListener('click', () => {
    const input = $('#login-pass');
    const btn = $('#btn-toggle-pass');
    if (!input || !btn) return;
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    btn.textContent = isHidden ? 'HIDE' : 'SHOW';
  });

  // Logout
  $('#logout-btn')?.addEventListener('click', handleLogout);

  // Confirm Modal Buttons
  $('#confirm-cancel-btn')?.addEventListener('click', () => closeConfirmModal(false));
  $('#confirm-cancel-x')?.addEventListener('click', () => closeConfirmModal(false));
  $('#confirm-ok-btn')?.addEventListener('click', () => closeConfirmModal(true));

  // Backdrop clicks to close modals
  $('#login-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'login-modal') window.toggleModal(false);
  });
  $('#confirm-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'confirm-modal') closeConfirmModal(false);
  });
  $('#cmd-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'cmd-modal') window.toggleCommandPalette(false);
  });

  // Command Palette Input & Keyboard Nav
  const cmdInput = $('#cmd-input');
  cmdInput?.addEventListener('input', (e) => renderCommandResults(e.target.value));
  cmdInput?.addEventListener('keydown', (e) => {
    const container = $('#cmd-results');
    const nodes = container ? [...container.querySelectorAll('.cmd-item')] : [];
    if (!nodes.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdSelectedIndex = (cmdSelectedIndex + 1) % nodes.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdSelectedIndex = (cmdSelectedIndex - 1 + nodes.length) % nodes.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      nodes[cmdSelectedIndex]?.click();
      return;
    }
    nodes.forEach((n, i) => n.classList.toggle('selected', i === cmdSelectedIndex));
    nodes[cmdSelectedIndex]?.scrollIntoView({ block: 'nearest' });
  });

  // Global Shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const isOpen = $('#cmd-modal')?.classList.contains('open');
      window.toggleCommandPalette(!isOpen);
    } else if (e.key === 'Escape') {
      window.toggleModal(false);
      window.toggleCommandPalette(false);
      closeConfirmModal(false);
      toggleAssistiveMenu(false);
    }
  });

  // Tools Search & Filter
  $('#tools-search')?.addEventListener('input', (e) => {
    toolsSearchTerm = e.target.value;
    renderToolsGrid();
  });
  $$('#tools-filter-chips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#tools-filter-chips .chip-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      toolsFilterCategory = btn.dataset.cat;
      renderToolsGrid();
    });
  });

  // Personal Search
  $('#personal-search')?.addEventListener('input', (e) => {
    personalSearchTerm = e.target.value;
    renderPersonalGrid();
  });

  // News Search & Filter
  $('#news-search')?.addEventListener('input', (e) => {
    newsSearchTerm = e.target.value;
    renderNewsFeed();
  });
  $$('#news-filter-chips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#news-filter-chips .chip-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      newsFilterCategory = btn.dataset.cat;
      renderNewsFeed();
    });
  });

  // News Char Counter & Cancel Edit
  $('#news-content')?.addEventListener('input', (e) => {
    $('#news-char-count').textContent = String(e.target.value.length);
  });
  $('#btn-cancel-edit')?.addEventListener('click', resetNewsForm);

  // News Publish / Update Form
  $('#news-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) {
      window.showToast('กรุณาเข้าสู่ระบบก่อนโพสต์ข่าว', 'error');
      return;
    }

    const editingId = $('#editing-news-id').value;
    const category = sanitizeCategory($('#news-category').value);
    const title = $('#news-title').value.trim();
    const content = $('#news-content').value.trim();
    const btn = $('#btn-post-news');

    if (!title || !content) {
      window.showToast('กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
      return;
    }

    btn.disabled = true;
    btn.innerHTML = '<span>PROCESSING...</span>';

    try {
      if (editingId) {
        await updateDoc(doc(db, 'updates', editingId), {
          category,
          title,
          content,
          editedAt: serverTimestamp()
        });
        window.showToast('แก้ไขข่าวสำเร็จ', 'success');
      } else {
        await addDoc(collection(db, 'updates'), {
          category,
          title,
          content,
          author: 'OWNER',
          timestamp: serverTimestamp()
        });
        window.showToast('โพสต์ข่าวสำเร็จ', 'success');
      }
      resetNewsForm();
    } catch (error) {
      console.error('Post error:', error);
      window.showToast(`ดำเนินการไม่สำเร็จ: ${error.message}`, 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = $('#editing-news-id').value ? '<span>SAVE CHANGES</span>' : '<span>PUBLISH NOW</span>';
    }
  });

  window.addEventListener('hashchange', applyRouteFromHash);
}

// Initialize App
function init() {
  bindEvents();
  initAssistiveTouch();
  renderToolsGrid();
  renderPersonalGrid();
  updateClock();
  setInterval(updateClock, 1000);
  // Refresh relative timestamps every minute
  setInterval(() => {
    if (allNews.length > 0) {
      renderNewsFeed();
      updateHomeLatestPreview();
    }
  }, 60000);
  applyRouteFromHash();
  recordVisit();
  initNewsListener();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

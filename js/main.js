/* ══ NutriCare — Shared JS ══════════════════════════════════ */

/* TOAST */
let _toastTimer;
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

/* MODAL */
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
  });

  /* NAV ACTIVE STATE */
  const currentPage = location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item').forEach(item => {
    const href = item.getAttribute('href') || '';
    if (href && currentPage && href.includes(currentPage)) {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
    }
  });
});

/* TABS */
function switchTab(btn, targetId, groupClass) {
  btn.closest('.tabs').querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.' + groupClass).forEach(c => c.style.display = 'none');
  document.getElementById(targetId).style.display = 'block';
}

/* BMI */
function hitungBMI() {
  const bb = parseFloat(document.getElementById('input-bb')?.value) || 52;
  const tb = parseFloat(document.getElementById('input-tb')?.value) || 165;
  const bmi = (bb / ((tb/100) ** 2)).toFixed(1);
  const el = document.getElementById('bmi-val');
  const st = document.getElementById('bmi-status');
  const bbIdeal = ((tb - 100) * 0.9).toFixed(1);
  if (el) el.textContent = bmi;
  if (document.getElementById('bb-ideal')) document.getElementById('bb-ideal').innerHTML = bbIdeal + ' <span class="nutrient-unit">kg</span>';
  if (st) {
    if (bmi < 18.5) { st.textContent='Gizi Kurang'; st.className='badge badge-amber'; }
    else if (bmi < 25) { st.textContent='Gizi Normal'; st.className='badge badge-green'; }
    else if (bmi < 30) { st.textContent='Gizi Lebih'; st.className='badge badge-amber'; }
    else { st.textContent='Obesitas'; st.className='badge badge-red'; }
  }
  const ring = document.getElementById('bmi-ring');
  if (ring) {
    const pct = Math.min(Math.max(((bmi-10)/30),0),1)*100;
    ring.style.background=`conic-gradient(var(--sage) 0% ${pct.toFixed(0)}%,var(--sage-pale) ${pct.toFixed(0)}% 100%)`;
  }
}

/* CHAT */
function buildChatSend(inputId, containerId, replyName, replies) {
  const input = document.getElementById(inputId);
  const chat  = document.getElementById(containerId);
  if (!input || !chat) return;
  const msg = input.value.trim();
  if (!msg) return;
  const now = new Date();
  const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2,'0')}`;
  const b = document.createElement('div');
  b.className = 'chat-bubble chat-me';
  b.innerHTML = msg + `<div class="chat-time">${time}</div>`;
  chat.appendChild(b);
  input.value = '';
  chat.scrollTop = chat.scrollHeight;
  setTimeout(() => {
    const r = document.createElement('div');
    r.className = 'chat-bubble chat-other';
    r.innerHTML = `<div class="chat-sender">${replyName}</div>${replies[Math.floor(Math.random()*replies.length)]}<div class="chat-time">${time}</div>`;
    chat.appendChild(r);
    chat.scrollTop = chat.scrollHeight;
  }, 1100);
}

/* CHAT AG */
function sendAG() {
  buildChatSend('chat-inp-ag','chat-ag','Budi Santoso',[
    'Baik Bu dokter, saya mengerti 🙏',
    'Terima kasih atas informasinya Bu',
    'Kalau jeruk boleh tidak Bu?',
    'Saya akan coba ikuti anjurannya'
  ]);
}

/* CHAT PASIEN */
function sendPasien() {
  buildChatSend('chat-inp-pasien','chat-pasien','Ns. Sari Rahayu',[
    'Baik Pak Budi, saya catat ya 📝',
    'Jeruk sebaiknya dikurangi juga Pak, kaliumnya cukup tinggi.',
    'Tenang Pak, kita perbaiki bersama-sama 😊',
    'Pertanyaan bagus! Silakan ikuti anjuran diet ya Pak.'
  ]);
}

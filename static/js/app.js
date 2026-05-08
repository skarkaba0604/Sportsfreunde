/* ── MAP SETUP ─────────────────────────────────────────── */
const map = L.map('map', {
  center: [49.1427, 9.2109],
  zoom: 15,
  zoomControl: false,
  attributionControl: false,
});

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
}).addTo(map);

/* ── CUSTOM MARKERS ────────────────────────────────────── */
const markerMap = {};

ACTIVITIES.forEach(a => {
  const icon = L.divIcon({
    className: '',
    html: `
      <div class="map-marker" style="border-color:${a.color}">
        <span class="marker-sport">${a.sport}</span>
        <span class="marker-time">${a.time}</span>
      </div>`,
    iconAnchor: [50, 44],
    iconSize:   [100, 44],
  });

  const marker = L.marker([a.lat, a.lon], { icon }).addTo(map);

  marker.on('click', () => {
    highlightCard(a.id);
    map.panTo([a.lat, a.lon], { animate: true });
  });

  markerMap[a.id] = marker;
});

/* ── ACTIVITY PANEL SWIPE ──────────────────────────────── */
const panel  = document.getElementById('activityPanel');
const handle = document.getElementById('panelHandle');
let startY = 0, startH = 0, isDragging = false;

function getPanelH() { return panel.getBoundingClientRect().height; }

handle.addEventListener('touchstart', e => {
  isDragging = true;
  startY = e.touches[0].clientY;
  startH = getPanelH();
  panel.style.transition = 'none';
}, { passive: true });

handle.addEventListener('mousedown', e => {
  isDragging = true;
  startY = e.clientY;
  startH = getPanelH();
  panel.style.transition = 'none';
});

function onMove(y) {
  if (!isDragging) return;
  const delta = startY - y;
  const newH = Math.min(Math.max(startH + delta, 80), window.innerHeight * 0.7);
  panel.style.maxHeight = newH + 'px';
  document.querySelector('.activity-list').style.maxHeight = (newH - 100) + 'px';
}

document.addEventListener('touchmove',  e => onMove(e.touches[0].clientY), { passive: true });
document.addEventListener('mousemove',  e => onMove(e.clientY));
document.addEventListener('touchend',   () => { isDragging = false; panel.style.transition = ''; });
document.addEventListener('mouseup',    () => { isDragging = false; panel.style.transition = ''; });

/* ── FILTER CHIPS ──────────────────────────────────────── */
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.activity-card');

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');

    const filter = chip.dataset.filter;
    let visible = 0;

    cards.forEach(card => {
      const match = filter === 'alle' || card.dataset.sport === filter;
      card.classList.toggle('hidden', !match);
      if (match) visible++;
    });

    document.querySelector('.panel-count').textContent = visible + ' AKTIVITÄTEN';

    // Hide markers that don't match
    ACTIVITIES.forEach(a => {
      const match = filter === 'alle' || a.sport.toLowerCase() === filter;
      const el = markerMap[a.id]?.getElement();
      if (el) el.style.opacity = match ? '1' : '0.25';
    });
  });
});

/* ── CARD CLICK → FLY TO MARKER ───────────────────────── */
cards.forEach(card => {
  card.addEventListener('click', () => {
    const id = parseInt(card.dataset.id);
    const a = ACTIVITIES.find(x => x.id === id);
    if (a) {
      map.flyTo([a.lat, a.lon], 16, { animate: true, duration: 0.8 });
      highlightCard(id);
    }
  });
});

function highlightCard(id) {
  cards.forEach(c => c.style.background = '');
  const target = document.querySelector(`.activity-card[data-id="${id}"]`);
  if (target) {
    target.style.background = '#FFF9E0';
    target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

/* ── BOTTOM NAV ────────────────────────────────────────── */
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    if (!btn.classList.contains('nav-create')) {
      btn.classList.add('active');
    }
  });
});

/* ── SEARCH ────────────────────────────────────────────── */
document.getElementById('searchInput').addEventListener('input', e => {
  const q = e.target.value.toLowerCase().trim();
  cards.forEach(card => {
    const title = card.querySelector('.activity-title').textContent.toLowerCase();
    const meta  = card.querySelector('.activity-meta').textContent.toLowerCase();
    card.classList.toggle('hidden', q !== '' && !title.includes(q) && !meta.includes(q));
  });
});

/* ==========================================================================
   SKYLINE RENTAL \u2014 CLEAN 4-TABLE MARKETPLACE & ADMIN DASHBOARD
   Supabase Tables: profiles, listings, bookings, messages
   ========================================================================== */
const ICO_GOOGLE = '<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>';
const ICO = {
  search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  ov: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  li: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M10 6h4M10 10h4M10 14h4"/></svg>',
  bk: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>',
  ms: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>'
};

const DB_KEY = 'skyline_clean_v1';
const cfg = () => window.SKYLINE_CONFIG || { SUPABASE_URL: '', SUPABASE_ANON_KEY: '', ADMIN_EMAILS: ['rassmier72@gmail.com', 'admin@skyline.test'] };
const isAdminEmail = em => (cfg().ADMIN_EMAILS || []).map(x => String(x).toLowerCase()).includes(String(em || '').toLowerCase());
const isAdmin = () => !!(me && (me.role == 'admin' || isAdminEmail(me.email)));
const initials = n => String(n || 'S').trim().split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase();
const planOf = l => PLAN_CATALOG[l && l.plan] || PLAN_CATALOG['suite-1br-balcony'];
const photosOf = l => (Array.isArray(l && l.photos) && l.photos.length) ? l.photos : planOf(l).defaultPhotos;
const amenitiesOf = l => (Array.isArray(l && l.amenities) && l.amenities.length) ? l.amenities : planOf(l).defaultAmenities;

const UI = {
  view: 'home',         // 'home' | 'detail' | 'bookings' | 'messages' | 'admin'
  adminTab: 'overview', // 'overview' | 'listings' | 'bookings' | 'people'
  peopleSub: 'messages',// 'messages' | 'users'
  listingId: null,
  search: '',
  filter: 'all',        // 'all' | '1br' | '2br' | 'balcony'
  photoIdx: 0,
  fpTheme: 'light',
  roomId: null,
  checkIn: D(2),
  checkOut: D(6),
  guests: 2,
  threadKey: null
};

let SUPA = null, SUPA_OK = false, SUPA_RT = null, _rtTimer = null, PENDING = null, _toastT = null;

function saveLocal() { try { localStorage.setItem(DB_KEY, JSON.stringify(S)); } catch (e) {} }
function showToast(msg) {
  const el = $('#toast'); if (!el) return;
  el.textContent = msg; el.classList.add('show');
  clearTimeout(_toastT);
  _toastT = setTimeout(() => el.classList.remove('show'), 2500);
}

function seedLocal() {
  S = {
    profiles: [
      { id: '00000000-0000-0000-0000-000000000001', email: 'rassmier72@gmail.com', full_name: 'Skyline Admin', avatar_url: '', role: 'admin', created_at: T }
    ],
    listings: [
      { id: 1, title: 'Skyline Corner Suite \u00B7 A-101', location: 'Skyline Heights \u00B7 12 Harbor St', plan: 'suite-1br-balcony', sqft: 845, beds: 1, baths: 1, max_guests: 3, price_per_night: 7800, cleaning_fee: 2000, amenities: ['Private Balcony', 'Quartz Kitchen Island', 'Soaking Tub & Glass Shower', 'In-Suite Laundry', '1Gbps Fiber Wi-Fi'], photos: PLAN_CATALOG['suite-1br-balcony'].defaultPhotos, published: true },
      { id: 2, title: 'Grand Terrace Loft \u00B7 A-102', location: 'Skyline Heights \u00B7 12 Harbor St', plan: 'loft-1br-terrace', sqft: 760, beds: 1, baths: 1, max_guests: 3, price_per_night: 6800, cleaning_fee: 1800, amenities: ['22ft Private Terrace', 'Peninsula Kitchen', 'In-Suite Laundry', 'Smart Keyless Entry', 'Underground Parking'], photos: PLAN_CATALOG['loft-1br-terrace'].defaultPhotos, published: true },
      { id: 3, title: 'Penthouse Sky Lounge \u00B7 G-01', location: 'Garden Court \u00B7 48 Palm Ave', plan: 'penthouse-2br', sqft: 1240, beds: 2, baths: 2, max_guests: 5, price_per_night: 16500, cleaning_fee: 3000, amenities: ['Wrap-Around Terrace', 'Chef\u2019s Island Kitchen', '2 Full Baths', 'Executive Office Suite', '2 Parking Stalls'], photos: PLAN_CATALOG['penthouse-2br'].defaultPhotos, published: true },
      { id: 4, title: 'Executive Garden Studio \u00B7 G-02', location: 'Garden Court \u00B7 48 Palm Ave', plan: 'studio-compact', sqft: 590, beds: 1, baths: 1, max_guests: 2, price_per_night: 5800, cleaning_fee: 1500, amenities: ['Marble Galley Kitchen', 'Walk-In Glass Shower', 'In-Suite Laundry', 'Dedicated Workspace', 'Smart Lock Entry'], photos: PLAN_CATALOG['studio-compact'].defaultPhotos, published: true }
    ],
    bookings: [
      { id: 1, listing_id: 1, user_id: null, guest_email: 'elena.rostova@example.com', guest_name: 'Elena Rostova', check_in: D(10), check_out: D(14), nights: 4, guests: 2, total: 33200, status: 'confirmed', created_at: D(-2) }
    ],
    messages: [
      { id: 1, listing_id: 2, guest_email: 'claire.b@example.com', guest_name: 'Claire Beaumont', sender: 'guest', body: 'Hi! Does Unit A-102 include underground parking?', created_at: D(-1) + ' 14:15' },
      { id: 2, listing_id: 2, guest_email: 'claire.b@example.com', guest_name: 'Claire Beaumont', sender: 'admin', body: 'Hello Claire! Yes, 1 private underground parking stall is included.', created_at: D(-1) + ' 14:40' }
    ]
  };
  saveLocal();
}

/* ==========================================================================
   SUPABASE 4-TABLE SYNC, GOOGLE OAUTH & REALTIME
   ========================================================================== */
function dbWrite(fn) {
  if (!SUPA || !SUPA_OK) return;
  Promise.resolve().then(() => fn(SUPA)).then(r => {
    if (r && r.error) console.warn('[Skyline DB]', r.error.message);
  }).catch(err => console.warn('[Skyline DB]', err));
}

async function syncProfileToSupabase(u) {
  if (!SUPA || !u || !u.email) return;
  try {
    const { data } = await SUPA.auth.getSession();
    const su = data && data.session && data.session.user;
    const uid = u.id || (su && su.id);
    if (!uid) return;
    u.id = uid;
    const row = {
      id: uid,
      email: u.email.toLowerCase(),
      full_name: u.full_name || u.email.split('@')[0],
      avatar_url: u.avatar_url || '',
      role: isAdminEmail(u.email) ? 'admin' : 'guest',
      updated_at: new Date().toISOString()
    };
    const { error } = await SUPA.from('profiles').upsert(row, { onConflict: 'id' });
    if (error) console.warn('[Skyline] Profile sync:', error.message);
  } catch (e) { console.warn('[Skyline] Profile sync error:', e); }
}

async function syncFromSupabase(rerender = false) {
  if (!SUPA) return false;
  try {
    const [liR, bkR, msR, prR] = await Promise.all([
      SUPA.from('listings').select('*').order('id'),
      SUPA.from('bookings').select('*').order('id', { ascending: false }),
      SUPA.from('messages').select('*').order('id'),
      SUPA.from('profiles').select('*').order('created_at', { ascending: false })
    ]);
    if (liR.error) { SUPA_OK = false; return false; }
    SUPA_OK = true;
    if (liR.data && liR.data.length) {
      S.listings = liR.data.map(l => ({
        ...l,
        id: Number(l.id),
        sqft: Number(l.sqft) || planOf(l).sqft,
        beds: Number(l.beds) || 1,
        baths: Number(l.baths) || 1,
        max_guests: Number(l.max_guests) || 2,
        price_per_night: Number(l.price_per_night) || 6800,
        cleaning_fee: Number(l.cleaning_fee) || 1800,
        photos: photosOf(l),
        amenities: amenitiesOf(l),
        published: l.published !== false
      }));
    }
    if (!bkR.error && Array.isArray(bkR.data)) {
      S.bookings = bkR.data.map(b => ({ ...b, id: Number(b.id), listing_id: Number(b.listing_id), nights: Number(b.nights), guests: Number(b.guests), total: Number(b.total) }));
    }
    if (!msR.error && Array.isArray(msR.data)) {
      S.messages = msR.data.map(m => ({ ...m, id: Number(m.id), listing_id: Number(m.listing_id), created_at: (m.created_at || T).slice(0, 16).replace('T', ' ') }));
    }
    if (!prR.error && Array.isArray(prR.data) && prR.data.length) {
      S.profiles = prR.data;
    }
    saveLocal();
    if (rerender) render();
    return true;
  } catch (e) { return false; }
}

function initRealtime() {
  if (!SUPA || !SUPA_OK || SUPA_RT) return;
  try {
    const refresh = () => { clearTimeout(_rtTimer); _rtTimer = setTimeout(() => syncFromSupabase(true), 250); };
    SUPA_RT = SUPA.channel('skyline-clean-rt')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, refresh)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'listings' }, refresh)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, refresh)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, refresh)
      .subscribe();
  } catch (e) {}
}

function applyUserSession({ id, email, full_name, avatar_url, forceRole }) {
  const em = String(email || '').trim().toLowerCase();
  if (!em) return;
  const role = forceRole || (isAdminEmail(em) ? 'admin' : 'guest');
  me = { id: id || '', email: em, full_name: full_name || em.split('@')[0], avatar_url: avatar_url || '', role };
  const idx = S.profiles.findIndex(p => p.email.toLowerCase() == em);
  const rec = { ...me, created_at: (idx >= 0 && S.profiles[idx].created_at) || T };
  if (idx >= 0) S.profiles[idx] = rec; else S.profiles.unshift(rec);
  saveLocal();
  try { sessionStorage.setItem('sky_me', JSON.stringify(me)); } catch (e) {}
  syncProfileToSupabase(me);
  closeModal();
  const fn = PENDING; PENDING = null;
  if (fn) fn(); else render();
  if (SUPA_OK) syncFromSupabase(true);
  showToast(`Signed in as ${me.full_name}`);
}

async function initSupabase() {
  const c = cfg();
  if (!c.SUPABASE_URL || !c.SUPABASE_ANON_KEY || !window.supabase) return;
  try {
    SUPA = window.supabase.createClient(c.SUPABASE_URL, c.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    const toProfile = su => ({
      id: su.id,
      email: su.email,
      full_name: (su.user_metadata && (su.user_metadata.full_name || su.user_metadata.name)) || su.email.split('@')[0],
      avatar_url: (su.user_metadata && (su.user_metadata.avatar_url || su.user_metadata.picture)) || ''
    });
    const ok = await syncFromSupabase(true);
    if (ok) initRealtime();
    const { data } = await SUPA.auth.getSession();
    if (data && data.session && data.session.user) applyUserSession(toProfile(data.session.user));
    SUPA.auth.onAuthStateChange((_ev, sess) => {
      if (sess && sess.user && (!me || me.email != sess.user.email || me.id != sess.user.id)) {
        applyUserSession(toProfile(sess.user));
      }
    });
  } catch (e) { console.warn('[Skyline] Supabase init:', e); }
}

function openAuthModal(msg) {
  const m = $('#modal');
  m.innerHTML = `<div class="mod" role="dialog" aria-modal="true">
    <div>
      <div class="mod-head" style="border:0;padding:0;margin:0"><span></span><button type="button" class="mod-x" onclick="closeModal()" aria-label="Close">&times;</button></div>
      <div class="auth-box">
        <span class="brand-mark" style="width:42px;height:42px">${LUX_EMBLEM}</span>
        <h3>Sign in to Skyline</h3>
        <p>${E(msg || 'Continue with Google to book residences or message the host.')}</p>
        <button type="button" class="google-btn" id="g-btn">${ICO_GOOGLE}<span>Continue with Google</span></button>
        <div class="err" id="g-err"></div>
      </div>
    </div>
  </div>`;
  m.firstChild.onclick = e => { if (e.target == m.firstChild) closeModal(); };
  $('#g-btn').onclick = async () => {
    if (!SUPA) { $('#g-err').textContent = 'Supabase is not configured in config.js.'; return; }
    const { error } = await SUPA.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + window.location.pathname } });
    if (error) $('#g-err').textContent = error.message;
  };
}

function requireAuth(fn, reason) { if (me) { fn(); return; } PENDING = fn; openAuthModal(reason); }

async function signOut() {
  try { sessionStorage.removeItem('sky_me'); } catch (e) {}
  if (SUPA) { try { await SUPA.auth.signOut(); } catch (e) {} }
  me = null; PENDING = null; UI.view = 'home';
  render(); showToast('Signed out');
}

/* Hidden QA Hook (dev/localhost only, never shown as a UI button) */
window.__skylineTestSignIn = (role = 'guest') => {
  if (role == 'admin') applyUserSession({ id: '00000000-0000-0000-0000-000000000001', email: 'rassmier72@gmail.com', full_name: 'Skyline Admin', avatar_url: '', forceRole: 'admin' });
  else applyUserSession({ id: '00000000-0000-0000-0000-000000000002', email: 'maria@skyline.test', full_name: 'Maria Santos', avatar_url: '', forceRole: 'guest' });
};
function checkQaHash() {
  if (location.hostname != '127.0.0.1' && location.hostname != 'localhost') return;
  const m = String(location.hash || '').match(/^#__qa=(guest|admin)$/);
  if (!m) return;
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  window.__skylineTestSignIn(m[1]);
}
window.addEventListener('hashchange', checkQaHash);

/* ==========================================================================
   PRICING & BOOKING HELPERS
   ========================================================================== */
function daysBetween(a, b) {
  if (!a || !b) return 0;
  return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000);
}
function hasOverlap(listingId, ci, co) {
  return S.bookings.some(b => b.listing_id == listingId && b.status != 'cancelled' && ci < b.check_out && co > b.check_in);
}
function quote(l, ci, co) {
  const nights = daysBetween(ci, co);
  if (nights <= 0) return { ok: false, err: 'Check-out must be after check-in.' };
  if (hasOverlap(l.id, ci, co)) return { ok: false, err: 'Those dates are already booked.' };
  const base = nights * l.price_per_night;
  const discount = nights >= 7 ? Math.round(base * 0.10) : 0;
  const cleaning = l.cleaning_fee || 0;
  const total = base - discount + cleaning;
  return { ok: true, nights, base, discount, cleaning, total };
}

/* ==========================================================================
   CLEAN PUBLIC SITE & GUEST VIEWS
   ========================================================================== */
function renderNavbar() {
  const right = me
    ? `<button type="button" class="nav-link hide-sm ${UI.view == 'home' ? 'on' : ''}" onclick="goView('home')">Explore</button>
       <button type="button" class="nav-link ${UI.view == 'bookings' ? 'on' : ''}" onclick="goView('bookings')">My Bookings</button>
       <button type="button" class="nav-link ${UI.view == 'messages' ? 'on' : ''}" onclick="goView('messages')">Messages</button>
       ${isAdmin() ? `<button type="button" class="btn sm gold" id="btn-admin" onclick="openAdmin()">Admin Dashboard</button>` : ''}
       <button type="button" class="user-pill" onclick="signOut()" title="Click to sign out">
         <span class="av">${me.avatar_url ? `<img src="${E(me.avatar_url)}" alt="">` : E(initials(me.full_name))}</span>
         <span class="hide-sm">${E(me.full_name.split(' ')[0])} \u00B7 Sign out</span>
       </button>`
    : `<button type="button" class="btn" id="hdr-google" onclick="openAuthModal()">${ICO_GOOGLE}<span>Continue with Google</span></button>`;

  return `<header class="nav-bar"><div class="nav-inner">
    <button type="button" class="brand-btn" onclick="goView('home')">
      <span class="brand-mark">${LUX_EMBLEM}</span>
      <span class="brand-word"><strong>SKYLINE</strong><span>Residences</span></span>
    </button>
    <div class="nav-links">${right}</div>
  </div></header>`;
}

function filteredListings() {
  const q = UI.search.trim().toLowerCase();
  return S.listings.filter(l => {
    if (l.published === false) return false;
    if (UI.filter == '1br' && l.beds != 1) return false;
    if (UI.filter == '2br' && l.beds < 2) return false;
    if (UI.filter == 'balcony' && !amenitiesOf(l).some(a => /balcony|terrace/i.test(a))) return false;
    if (q && !`${l.title} ${l.location}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

function renderHome() {
  const list = filteredListings();
  return `<section class="hero">
    <img class="hero-bg" src="${HERO_SKYLINE}" alt="" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${HERO_SKYLINE_FALLBACK}';}">
    <div class="hero-scrim"></div>
    <div class="container hero-inner">
      <h1>Elevated Stays Above the <em>City</em> Skyline.</h1>
      <p>Inspect real interior photos and interactive 2.5D floor plans, then book your stay in seconds.</p>
      <div class="hero-search-row">
        <div class="search-box">${ICO.search}<input type="search" value="${E(UI.search)}" placeholder="Search suites or locations..." oninput="UI.search=this.value;refreshGrid()"></div>
        <div class="filter-pills">
          ${[['all', 'All'], ['1br', '1 Bed'], ['2br', '2 Bed'], ['balcony', 'Balcony']].map(([k, lbl]) =>
            `<button type="button" class="fpill ${UI.filter == k ? 'on' : ''}" onclick="UI.filter='${k}';render()">${lbl}</button>`
          ).join('')}
        </div>
      </div>
    </div>
  </section>
  <main class="page-body"><div class="container">
    <div class="section-head">
      <h2>Available Residences</h2>
      <span id="grid-count">${list.length} residence${list.length == 1 ? '' : 's'}</span>
    </div>
    <div id="stay-grid">${renderStayGrid(list)}</div>
  </div></main>`;
}

function renderStayGrid(list) {
  if (!list.length) return `<div class="block empty">No residences match your search.<button type="button" class="btn sm ghost" onclick="UI.search='';UI.filter='all';render()">Reset</button></div>`;
  return `<div class="grid-cards">${list.map(l => `
    <article class="stay-card" onclick="openDetail(${l.id})">
      <div class="stay-img"><img src="${E(photosOf(l)[0].url)}" alt="${E(l.title)}" loading="lazy" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'"></div>
      <div class="stay-body">
        <div class="stay-title">${E(l.title)}</div>
        <div class="stay-meta">${E(l.location)}</div>
        <div class="stay-meta">${l.beds} bed \u00B7 ${l.baths} bath \u00B7 ${Number(l.sqft).toLocaleString()} sq ft \u00B7 Up to ${l.max_guests} guests</div>
        <div class="stay-foot">
          <div class="stay-price"><strong>${M(l.price_per_night)}</strong> <span>/ night</span></div>
          <span class="stay-cta">View &amp; Floor Plan &rarr;</span>
        </div>
      </div>
    </article>`).join('')}</div>`;
}

function refreshGrid() {
  const list = filteredListings();
  const g = $('#stay-grid'), c = $('#grid-count');
  if (g) g.innerHTML = renderStayGrid(list);
  if (c) c.textContent = `${list.length} residence${list.length == 1 ? '' : 's'}`;
}

function openDetail(id) {
  const l = S.listings.find(x => x.id == id); if (!l) return;
  UI.view = 'detail'; UI.listingId = id; UI.photoIdx = 0;
  UI.roomId = planOf(l).rooms[0].id;
  UI.guests = Math.min(UI.guests, l.max_guests);
  render(); window.scrollTo(0, 0);
}

function renderDetail() {
  const l = S.listings.find(x => x.id == UI.listingId) || S.listings[0];
  if (!l) return `<main class="page-body"><div class="container"><div class="block empty">Listing not found.</div></div></main>`;
  const phs = photosOf(l), curPh = phs[UI.photoIdx] || phs[0];
  const plan = planOf(l), room = plan.rooms.find(r => r.id == UI.roomId) || plan.rooms[0];
  const q = quote(l, UI.checkIn, UI.checkOut);

  return `<main class="page-body"><div class="container">
    <button type="button" class="back-btn" onclick="goView('home')">&larr; Back to stays</button>
    <h1 class="detail-title">${E(l.title)}</h1>
    <div class="detail-sub">${E(l.location)} \u00B7 ${l.beds} bed \u00B7 ${l.baths} bath \u00B7 ${Number(l.sqft).toLocaleString()} sq ft \u00B7 Up to ${l.max_guests} guests</div>

    <div class="detail-split">
      <div>
        <div class="gallery-main"><img src="${E(curPh.url)}" alt="${E(curPh.title)}" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'"></div>
        <div class="gallery-thumbs">
          ${phs.slice(0, 4).map((p, i) => `<button type="button" class="g-thumb ${i == UI.photoIdx ? 'on' : ''}" onclick="UI.photoIdx=${i};render()"><img src="${E(p.url)}" alt="${E(p.title)}" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'"></button>`).join('')}
        </div>

        <div class="block">
          <div class="block-head">
            <h3>Interactive 2.5D Floor Plan \u00B7 ${E(plan.name)}</h3>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn sm ${UI.fpTheme == 'light' ? '' : 'ghost'}" onclick="UI.fpTheme='light';render()">Light Mat</button>
              <button type="button" class="btn sm ${UI.fpTheme == 'blueprint' ? '' : 'ghost'}" onclick="UI.fpTheme='blueprint';render()">Blueprint</button>
            </div>
          </div>
          <div class="fp-mat ${UI.fpTheme == 'blueprint' ? 'bp' : ''}" id="detail-fp">
            ${renderFloorPlan(l.plan, { theme: UI.fpTheme, selectedRoom: room.id, interactive: true })}
          </div>
          <div class="fp-room-bar">
            <div><strong>${E(room.name)}</strong> \u00B7 <span>${E(room.dims)} (${room.sqft} sq ft)</span></div>
            <span>${E(room.finish)}</span>
          </div>
        </div>

        <div class="block">
          <div class="block-head"><h3>Included Amenities</h3></div>
          <div class="tags">${amenitiesOf(l).map(a => `<span class="tag">${E(a)}</span>`).join('')}</div>
        </div>
      </div>

      <aside class="book-card">
        <div class="book-price"><strong>${M(l.price_per_night)}</strong> <span>/ night</span></div>
        <div class="form-row">
          <div><label for="bk-in">Check-in</label><input id="bk-in" type="date" min="${T}" value="${E(UI.checkIn)}" onchange="UI.checkIn=this.value;render()"></div>
          <div><label for="bk-out">Check-out</label><input id="bk-out" type="date" min="${T}" value="${E(UI.checkOut)}" onchange="UI.checkOut=this.value;render()"></div>
        </div>
        <div>
          <label for="bk-g">Guests</label>
          <select id="bk-g" onchange="UI.guests=+this.value;render()">
            ${Array.from({ length: l.max_guests }, (_, i) => `<option value="${i + 1}" ${UI.guests == i + 1 ? 'selected' : ''}>${i + 1} guest${i ? 's' : ''}</option>`).join('')}
          </select>
        </div>

        ${q.ok ? `<div class="book-summary">
          <div class="book-line"><span>${M(l.price_per_night)} &times; ${q.nights} night${q.nights == 1 ? '' : 's'}</span><span>${M(q.base)}</span></div>
          ${q.discount ? `<div class="book-line disc"><span>Weekly discount (10%)</span><span>&minus;${M(q.discount)}</span></div>` : ''}
          <div class="book-line"><span>Cleaning fee</span><span>${M(q.cleaning)}</span></div>
          <div class="book-line total"><span>Total</span><span>${M(q.total)}</span></div>
        </div>` : `<div class="err">${E(q.err)}</div>`}

        <button type="button" class="btn" id="btn-book" style="width:100%;height:42px" ${q.ok ? '' : 'disabled'} onclick="bookNow(${l.id})">Book Now</button>
        <button type="button" class="btn ghost" style="width:100%" onclick="askHost(${l.id})">Ask Host a Question</button>
      </aside>
    </div>
  </div></main>`;
}

function bookNow(listingId) {
  const l = S.listings.find(x => x.id == listingId); if (!l) return;
  const q = quote(l, UI.checkIn, UI.checkOut); if (!q.ok) return;
  requireAuth(() => {
    const bk = {
      id: nid(S.bookings), listing_id: l.id, user_id: me.id || null,
      guest_email: me.email, guest_name: me.full_name,
      check_in: UI.checkIn, check_out: UI.checkOut, nights: q.nights,
      guests: UI.guests, total: q.total, status: 'confirmed', created_at: T
    };
    S.bookings.unshift(bk);
    saveLocal();
    dbWrite(sb => sb.from('bookings').insert({
      listing_id: bk.listing_id, user_id: bk.user_id, guest_email: bk.guest_email,
      guest_name: bk.guest_name, check_in: bk.check_in, check_out: bk.check_out,
      nights: bk.nights, guests: bk.guests, total: bk.total, status: 'confirmed'
    }));
    UI.view = 'bookings';
    render();
    showToast(`Booking confirmed for ${l.title}`);
  }, 'Sign in with Google to confirm your booking.');
}

function askHost(listingId) {
  requireAuth(() => {
    UI.threadKey = `${listingId}::${me.email}`;
    UI.view = 'messages';
    render();
  }, 'Sign in with Google to message the host.');
}

function cancelBooking(id) {
  const b = S.bookings.find(x => x.id == id); if (!b) return;
  if (!confirm('Cancel this booking?')) return;
  b.status = 'cancelled'; saveLocal();
  dbWrite(sb => sb.from('bookings').update({ status: 'cancelled' }).eq('id', id));
  render(); showToast('Booking cancelled');
}

function renderGuestBookings() {
  if (!me) return `<main class="page-body"><div class="container"><div class="block empty">Sign in to see your bookings.<button type="button" class="btn" onclick="openAuthModal()">Continue with Google</button></div></div></main>`;
  const mine = S.bookings.filter(b => b.guest_email.toLowerCase() == me.email.toLowerCase());
  return `<main class="page-body"><div class="container">
    <div class="section-head"><h2>My Bookings</h2><span>${mine.length} booking${mine.length == 1 ? '' : 's'}</span></div>
    ${mine.length ? mine.map(b => {
      const l = S.listings.find(x => x.id == b.listing_id);
      return `<div class="trip-row">
        <div class="trip-thumb" onclick="openDetail(${b.listing_id})"><img src="${E(l ? photosOf(l)[0].url : PHOTO_FALLBACK)}" alt="" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'"></div>
        <div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><strong style="color:var(--text)">${E(l ? l.title : 'Residence #' + b.listing_id)}</strong><span class="pill ${b.status}">${b.status}</span></div>
          <div class="stay-meta">${b.check_in} &rarr; ${b.check_out} \u00B7 ${b.nights} nights \u00B7 ${b.guests} guest${b.guests == 1 ? '' : 's'}</div>
          <div style="font-weight:600;color:var(--text);margin-top:6px;font-variant-numeric:tabular-nums">Total: ${M(b.total)}</div>
        </div>
        <div>${b.status == 'confirmed' ? `<button type="button" class="btn sm danger" onclick="cancelBooking(${b.id})">Cancel</button>` : ''}</div>
      </div>`;
    }).join('') : `<div class="block empty">You haven't booked a stay yet.<button type="button" class="btn sm" onclick="goView('home')">Explore Stays</button></div>`}
  </div></main>`;
}

/* ==========================================================================
   SIMPLE 2-PANE MESSAGES (SHARED BY GUEST & ADMIN)
   ========================================================================== */
function groupThreads(asAdmin) {
  const map = {};
  S.messages.forEach(m => {
    if (!asAdmin && (!me || m.guest_email.toLowerCase() != me.email.toLowerCase())) return;
    const key = `${m.listing_id}::${m.guest_email.toLowerCase()}`;
    if (!map[key]) map[key] = { key, listing_id: m.listing_id, guest_email: m.guest_email.toLowerCase(), guest_name: m.guest_name, items: [] };
    map[key].items.push(m);
  });
  if (!asAdmin && UI.threadKey && !map[UI.threadKey] && me) {
    const [lid] = UI.threadKey.split('::');
    map[UI.threadKey] = { key: UI.threadKey, listing_id: +lid, guest_email: me.email, guest_name: me.full_name, items: [] };
  }
  return Object.values(map);
}

function renderInbox(asAdmin) {
  const threads = groupThreads(asAdmin);
  if (!threads.length) return `<div class="block empty">${asAdmin ? 'No guest messages yet.' : 'No messages yet. Open any residence and click "Ask Host a Question".'}</div>`;
  const active = threads.find(t => t.key == UI.threadKey) || threads[0];
  UI.threadKey = active.key;
  const l = S.listings.find(x => x.id == active.listing_id);

  return `<div class="inbox">
    <div class="inbox-list">
      ${threads.map(t => {
        const tl = S.listings.find(x => x.id == t.listing_id);
        const last = t.items[t.items.length - 1];
        return `<button type="button" class="thread-btn ${t.key == active.key ? 'on' : ''}" onclick="UI.threadKey='${E(t.key)}';render()">
          <strong>${E(asAdmin ? t.guest_name : 'Skyline Host')}</strong>
          <small>${E(tl ? tl.title : 'Residence #' + t.listing_id)}</small>
          <span>${E(last ? last.body : 'Start a conversation...')}</span>
        </button>`;
      }).join('')}
    </div>
    <div class="chat-pane">
      <div class="chat-head"><strong style="color:var(--text)">${E(asAdmin ? active.guest_name : 'Skyline Host')}</strong> <span style="color:var(--muted)">\u00B7 ${E(l ? l.title : '')}</span></div>
      <div class="chat-msgs">
        ${active.items.length ? active.items.map(m => {
          const mine = (asAdmin && m.sender == 'admin') || (!asAdmin && m.sender == 'guest');
          return `<div class="msg ${mine ? 'mine' : ''}"><div>${E(m.body)}</div><div class="msg-time">${mine ? 'You' : (asAdmin ? E(active.guest_name) : 'Host')} \u00B7 ${E(m.created_at)}</div></div>`;
        }).join('') : '<div class="empty">Send a message below.</div>'}
      </div>
      <form class="chat-form" onsubmit="sendMessage(event,'${E(active.key)}',${asAdmin})">
        <input id="chat-in" type="text" placeholder="Write a message..." autocomplete="off" required>
        <button type="submit" class="btn">Send</button>
      </form>
    </div>
  </div>`;
}

function sendMessage(ev, key, asAdmin) {
  ev.preventDefault();
  const inp = $('#chat-in'); if (!inp) return;
  const body = inp.value.trim(); if (!body) return;
  const [lid, guestEmail] = key.split('::');
  const existing = S.messages.find(m => m.guest_email.toLowerCase() == guestEmail);
  const guestName = asAdmin ? ((existing && existing.guest_name) || guestEmail.split('@')[0]) : me.full_name;
  const msg = {
    id: nid(S.messages), listing_id: +lid, guest_email: guestEmail, guest_name: guestName,
    sender: asAdmin ? 'admin' : 'guest', body,
    created_at: new Date().toISOString().slice(0, 16).replace('T', ' ')
  };
  S.messages.push(msg);
  saveLocal();
  dbWrite(sb => sb.from('messages').insert({
    listing_id: msg.listing_id, guest_email: msg.guest_email, guest_name: msg.guest_name,
    sender: msg.sender, body: msg.body
  }));
  render();
}

/* ==========================================================================
   CLEAN 4-TAB ADMIN DASHBOARD (Overview, Listings, Bookings, Messages & Users)
   ========================================================================== */
function openAdmin() {
  if (!isAdmin()) { openAuthModal('Sign in with an admin Google account.'); return; }
  UI.view = 'admin';
  render();
}

function renderAdmin() {
  const tabs = [
    ['overview', 'Overview', ICO.ov],
    ['listings', 'Listings', ICO.li],
    ['bookings', 'Bookings', ICO.bk],
    ['people', 'Messages & Users', ICO.ms]
  ];
  const titles = { overview: 'Overview', listings: 'Listings', bookings: 'Bookings', people: 'Messages & Users' };
  const topAct = UI.adminTab == 'listings' ? `<button type="button" class="btn sm" onclick="openListingForm(null)">+ Add Listing</button>` : '';

  let content = '';
  if (UI.adminTab == 'overview') {
    const rev = S.bookings.filter(b => b.status != 'cancelled').reduce((a, b) => a + b.total, 0);
    const activeBk = S.bookings.filter(b => b.status == 'confirmed').length;
    const liveLi = S.listings.filter(l => l.published !== false).length;
    content = `<div class="kpis">
        <div class="kpi"><span>Total Revenue</span><strong>${M(rev)}</strong><small>Confirmed &amp; completed stays</small></div>
        <div class="kpi"><span>Active Bookings</span><strong>${activeBk}</strong><small>${S.bookings.length} total bookings</small></div>
        <div class="kpi"><span>Live Listings</span><strong>${liveLi}</strong><small>${S.listings.length} total residences</small></div>
        <div class="kpi"><span>Registered Users</span><strong>${S.profiles.length}</strong><small>Synced to Supabase profiles</small></div>
      </div>
      ${renderBookingsTable(S.bookings.slice(0, 6), 'Recent Bookings')}`;
  } else if (UI.adminTab == 'listings') {
    content = `<div class="grid-cards">${S.listings.map(l => `
      <div class="stay-card" style="cursor:default">
        <div style="padding:12px 12px 0"><div class="mini-fp">${renderFloorPlan(l.plan, { mini: true, interactive: false })}</div></div>
        <div class="stay-body">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
            <div class="stay-title">${E(l.title)}</div>
            <span class="pill ${l.published === false ? 'hidden' : 'live'}">${l.published === false ? 'Hidden' : 'Live'}</span>
          </div>
          <div class="stay-meta">${E(l.location)} \u00B7 ${l.beds} bed \u00B7 ${l.sqft} sq ft</div>
          <div class="stay-foot">
            <div class="stay-price"><strong>${M(l.price_per_night)}</strong> <span>/ night</span></div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn sm ghost" onclick="openListingForm(${l.id})">Edit</button>
              <button type="button" class="btn sm danger" onclick="deleteListing(${l.id})">Delete</button>
            </div>
          </div>
        </div>
      </div>`).join('')}</div>`;
  } else if (UI.adminTab == 'bookings') {
    content = renderBookingsTable(S.bookings, 'All Bookings');
  } else {
    content = `<div style="display:flex;gap:8px;margin-bottom:16px">
        <button type="button" class="btn sm ${UI.peopleSub == 'messages' ? '' : 'ghost'}" onclick="UI.peopleSub='messages';render()">Messages</button>
        <button type="button" class="btn sm ${UI.peopleSub == 'users' ? '' : 'ghost'}" onclick="UI.peopleSub='users';render()">Registered Users (${S.profiles.length})</button>
      </div>
      ${UI.peopleSub == 'messages' ? renderInbox(true) : renderUsersTable()}`;
  }

  return `<div class="admin-shell">
    <div class="admin-backdrop" id="ad-bg" onclick="toggleAdminNav(false)"></div>
    <aside class="admin-side" id="ad-side">
      <div class="admin-side-head">
        <span class="brand-btn" style="cursor:default"><span class="brand-mark" style="width:28px;height:28px">${LUX_EMBLEM}</span><strong style="font-size:12px;letter-spacing:.22em">SKYLINE</strong></span>
        <span class="pill admin">Admin</span>
      </div>
      <nav class="admin-nav">
        ${tabs.map(([k, lbl, ico]) => `<button type="button" class="anav-btn ${UI.adminTab == k ? 'on' : ''}" onclick="UI.adminTab='${k}';toggleAdminNav(false);render()">${ico}<span>${lbl}</span></button>`).join('')}
      </nav>
      <div class="admin-foot">
        <button type="button" class="btn sm gold" onclick="goView('home')">&larr; View Website</button>
        <button type="button" class="btn sm ghost" onclick="signOut()">Sign out</button>
      </div>
    </aside>
    <div class="admin-main">
      <header class="admin-top">
        <h1>${titles[UI.adminTab]}</h1>
        <div style="display:flex;align-items:center;gap:8px">
          ${topAct}
          <button type="button" class="burger" id="ad-burger" onclick="toggleAdminNav()" aria-label="Menu">${ICO.menu}</button>
        </div>
      </header>
      <main class="admin-view">${content}</main>
    </div>
  </div>`;
}

function toggleAdminNav(force) {
  const s = $('#ad-side'), b = $('#ad-bg'); if (!s || !b) return;
  const open = force !== undefined ? force : !s.classList.contains('open');
  s.classList.toggle('open', open); b.classList.toggle('open', open);
}

function renderBookingsTable(rows, title) {
  return `<div class="table-wrap"><div class="table-head"><h3>${title}</h3></div><div class="table-scroll">
    <table><thead><tr><th>Guest</th><th>Residence</th><th>Dates</th><th class="r">Total</th><th class="r">Status</th></tr></thead>
    <tbody>${rows.length ? rows.map(b => {
      const l = S.listings.find(x => x.id == b.listing_id);
      return `<tr>
        <td><strong style="color:var(--text)">${E(b.guest_name)}</strong><span class="sub">${E(b.guest_email)}</span></td>
        <td>${E(l ? l.title : 'Listing #' + b.listing_id)}</td>
        <td>${b.check_in} &rarr; ${b.check_out}<span class="sub">${b.nights} nights \u00B7 ${b.guests} guests</span></td>
        <td class="r"><strong style="color:var(--text)">${M(b.total)}</strong></td>
        <td class="r"><select style="width:auto;height:30px;font-size:12px" onchange="updateBookingStatus(${b.id},this.value)">
          ${['confirmed', 'completed', 'cancelled'].map(st => `<option value="${st}" ${b.status == st ? 'selected' : ''}>${st}</option>`).join('')}
        </select></td>
      </tr>`;
    }).join('') : `<tr><td colspan="5"><div class="empty">No bookings yet.</div></td></tr>`}</tbody></table>
  </div></div>`;
}

function renderUsersTable() {
  return `<div class="table-wrap"><div class="table-head"><h3>Supabase Profiles</h3><span style="font-size:12px;color:var(--muted)">Google OAuth users</span></div><div class="table-scroll">
    <table><thead><tr><th>User</th><th>Unique ID (UUID)</th><th>Role</th><th class="r">Joined</th></tr></thead>
    <tbody>${S.profiles.length ? S.profiles.map(p => `<tr>
      <td><strong style="color:var(--text)">${E(p.full_name)}</strong><span class="sub">${E(p.email)}</span></td>
      <td style="font-size:12px;color:var(--secondary)">${E(p.id || '\u2014')}</td>
      <td><span class="pill ${p.role == 'admin' ? 'admin' : 'guest'}">${E(p.role)}</span></td>
      <td class="r">${E((p.created_at || T).slice(0, 10))}</td>
    </tr>`).join('') : `<tr><td colspan="4"><div class="empty">No users signed in yet.</div></td></tr>`}</tbody></table>
  </div></div>`;
}

function updateBookingStatus(id, st) {
  const b = S.bookings.find(x => x.id == id); if (!b) return;
  b.status = st; saveLocal();
  dbWrite(sb => sb.from('bookings').update({ status: st }).eq('id', id));
  showToast(`Booking #${id} updated to ${st}`);
  render();
}

function openListingForm(id) {
  const ex = id ? S.listings.find(x => x.id == id) : null;
  const initPlan = (ex && ex.plan) || 'suite-1br-balcony';
  const m = $('#modal');
  m.innerHTML = `<div class="mod" role="dialog" aria-modal="true"><div>
    <div class="mod-head"><h3>${ex ? 'Edit Listing' : 'Add Listing'}</h3><button type="button" class="mod-x" onclick="closeModal()">&times;</button></div>
    <form id="lf-form">
      <label>Title</label><input name="title" value="${E(ex ? ex.title : '')}" placeholder="Skyline Suite \u00B7 A-204" required>
      <label>Location</label><input name="location" value="${E(ex ? ex.location : 'Skyline Heights \u00B7 12 Harbor St')}" required>
      <label>2.5D Floor Plan Layout</label>
      <select name="plan" id="lf-plan">${PLAN_KEYS.map(k => `<option value="${k}" ${k == initPlan ? 'selected' : ''}>${E(PLAN_CATALOG[k].name)} (${PLAN_CATALOG[k].sqft} sq ft)</option>`).join('')}</select>
      <div class="mini-fp" id="lf-prev" style="margin-top:8px">${renderFloorPlan(initPlan, { mini: true, interactive: false })}</div>
      <div class="form-row">
        <div><label>Price per night (\u20B1)</label><input name="price" type="number" value="${ex ? ex.price_per_night : 6800}" required></div>
        <div><label>Cleaning fee (\u20B1)</label><input name="cleaning" type="number" value="${ex ? ex.cleaning_fee : 1800}" required></div>
      </div>
      <div class="form-row">
        <div><label>Max guests</label><input name="guests" type="number" value="${ex ? ex.max_guests : 3}" required></div>
        <div><label>Square feet</label><input name="sqft" id="lf-sqft" type="number" value="${ex ? ex.sqft : PLAN_CATALOG[initPlan].sqft}" required></div>
      </div>
      <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
        <input name="published" type="checkbox" style="width:16px;height:16px" ${!ex || ex.published !== false ? 'checked' : ''}>
        <span>Published on website</span>
      </label>
      <div class="mod-foot">
        <button type="button" class="btn ghost" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn">${ex ? 'Save Changes' : 'Add Listing'}</button>
      </div>
    </form>
  </div></div>`;
  m.firstChild.onclick = e => { if (e.target == m.firstChild) closeModal(); };
  $('#lf-plan').onchange = e => {
    const c = PLAN_CATALOG[e.target.value]; if (!c) return;
    $('#lf-prev').innerHTML = renderFloorPlan(c.key, { mini: true, interactive: false });
    if (!ex) $('#lf-sqft').value = c.sqft;
  };
  $('#lf-form').onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const cat = PLAN_CATALOG[fd.get('plan')] || PLAN_CATALOG['suite-1br-balcony'];
    const row = {
      title: String(fd.get('title')).trim(),
      location: String(fd.get('location')).trim(),
      plan: cat.key,
      sqft: +fd.get('sqft') || cat.sqft,
      beds: cat.beds, baths: cat.baths,
      max_guests: Math.max(1, +fd.get('guests') || 2),
      price_per_night: Math.max(500, +fd.get('price') || 6800),
      cleaning_fee: Math.max(0, +fd.get('cleaning') || 0),
      amenities: ex ? ex.amenities : [...cat.defaultAmenities],
      photos: (ex && ex.plan == cat.key) ? ex.photos : cat.defaultPhotos.map(x => ({ ...x })),
      published: fd.get('published') == 'on'
    };
    if (ex) {
      Object.assign(ex, row);
      dbWrite(sb => sb.from('listings').update(row).eq('id', ex.id));
    } else {
      const nl = { id: nid(S.listings), ...row };
      S.listings.push(nl);
      dbWrite(sb => sb.from('listings').insert(row));
    }
    saveLocal(); closeModal(); render();
    showToast(ex ? 'Listing updated' : 'Listing added');
  };
}

function deleteListing(id) {
  if (!confirm('Delete this listing?')) return;
  S.listings = S.listings.filter(l => l.id != id);
  saveLocal();
  dbWrite(sb => sb.from('listings').delete().eq('id', id));
  render(); showToast('Listing deleted');
}

/* ==========================================================================
   MODALS, SVG ROOM SELECTION, NAVIGATION & BOOTSTRAP
   ========================================================================== */
function closeModal() { const m = $('#modal'); if (m) m.innerHTML = ''; }
document.addEventListener('keydown', e => { if (e.key == 'Escape') closeModal(); });
document.addEventListener('click', e => {
  const z = e.target.closest && e.target.closest('.fp-zone'); if (!z) return;
  UI.roomId = z.dataset.room; render();
});

function goView(v) { UI.view = v; render(); window.scrollTo(0, 0); }

function render() {
  if (UI.view == 'admin' && isAdmin()) {
    $('#app').innerHTML = renderAdmin();
    return;
  }
  let body = '';
  if (UI.view == 'detail') body = renderDetail();
  else if (UI.view == 'bookings') body = renderGuestBookings();
  else if (UI.view == 'messages') body = `<main class="page-body"><div class="container"><div class="section-head"><h2>Messages</h2></div>${me ? renderInbox(false) : '<div class="block empty">Sign in to message the host.<button type="button" class="btn" onclick="openAuthModal()">Continue with Google</button></div>'}</div></main>`;
  else body = renderHome();
  $('#app').innerHTML = `<div class="site-wrap">${renderNavbar()}${body}</div>`;
}

/* Bootstrap */
(() => {
  try { S = JSON.parse(localStorage.getItem(DB_KEY)); } catch (e) {}
  if (!S || !Array.isArray(S.listings)) seedLocal();
  try { const saved = JSON.parse(sessionStorage.getItem('sky_me')); if (saved && saved.email) me = saved; } catch (e) {}
  render();
  checkQaHash();
  initSupabase();
})();

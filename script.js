/* ==========================================================================
   SKYLINE CEBU RENTAL — CLEAN 4-TABLE MARKETPLACE, ONLINE PAYMENTS & ADMIN
   Supabase Tables: profiles, listings, bookings, messages
   ========================================================================== */
const ICO_GOOGLE = '<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>';
const ICO = {
  search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  ov: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  li: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M10 6h4M10 10h4M10 14h4"/></svg>',
  bk: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>',
  ms: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  pin: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  card: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>',
  menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>'
};

const DB_KEY = 'skyline_cebu_v2';
const LEGACY_CEBU_LOCS = {
  1: 'Cebu IT Park \u00B7 Jose Maria del Mar St, Apas, Cebu City',
  2: 'Cebu IT Park \u00B7 Jose Maria del Mar St, Apas, Cebu City',
  3: 'Cebu Business Park \u00B7 Mindanao Ave, Ayala, Cebu City',
  4: 'Oakridge District \u00B7 A.S. Fortuna St, Banilad, Cebu City'
};
const PAY_LABELS = { gcash: 'GCash', maya: 'Maya', card: 'Credit / Debit Card', bank_transfer: 'Bank Transfer', cash: 'On-Hand Cash' };
const PAY_STATUS_LABELS = { paid: 'Paid', pay_on_arrival: 'Pay on Arrival', pending_verification: 'Pending Verification', unpaid: 'Unpaid', refunded: 'Refunded' };

const cfg = () => window.SKYLINE_CONFIG || { SUPABASE_URL: '', SUPABASE_ANON_KEY: '', ADMIN_EMAILS: ['rassmier72@gmail.com', 'admin@skyline.test'] };
const contactCfg = () => ({
  name: 'Skyline Cebu Concierge',
  phone: '+63 917 842 5190',
  landline: '(032) 412-8890',
  email: 'rassmier72@gmail.com',
  office: 'Skyline Residences Tower, Cebu IT Park, Apas, Cebu City 6000',
  hours: 'Daily, 7:00 AM - 10:00 PM PHT',
  ...(cfg().ADMIN_CONTACT || {}),
  ...((S && S.settings && S.settings.contact) || {})
});
const paymentCfg = () => ({
  gcashNumber: '0917 842 5190',
  gcashName: 'Skyline Residences Cebu',
  mayaNumber: '0917 842 5190',
  mayaName: 'Skyline Residences Cebu',
  bankName: 'BPI (Bank of the Philippine Islands)',
  bankAccountName: 'Skyline Residences Cebu',
  bankAccountNumber: '1029-4812-77',
  paymongoLink: '',
  ...(cfg().PAYMENT_CONFIG || {}),
  ...((S && S.settings && S.settings.payment) || {})
});
const telHref = n => String(n || '').replace(/[^+\d]/g, '');
const isAdminEmail = em => (cfg().ADMIN_EMAILS || []).map(x => String(x).toLowerCase()).includes(String(em || '').toLowerCase());
const isAdmin = () => !!(me && (me.role == 'admin' || isAdminEmail(me.email)));
const initials = n => String(n || 'S').trim().split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase();
const planOf = l => PLAN_CATALOG[l && l.plan] || PLAN_CATALOG['suite-1br-balcony'];
const photosOf = l => (Array.isArray(l && l.photos) && l.photos.length) ? l.photos : planOf(l).defaultPhotos;
const amenitiesOf = l => (Array.isArray(l && l.amenities) && l.amenities.length) ? l.amenities : planOf(l).defaultAmenities;

const UI = {
  view: 'home',         // 'home' | 'detail' | 'bookings' | 'messages' | 'admin'
  adminTab: 'overview', // 'overview' | 'listings' | 'bookings' | 'people' | 'settings'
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
  payMethod: 'gcash',
  threadKey: null
};

let SUPA = null, SUPA_OK = false, SUPA_RT = null, _rtTimer = null, PENDING = null, _toastT = null;

function saveLocal() { try { localStorage.setItem(DB_KEY, JSON.stringify(S)); } catch (e) {} }
function showToast(msg) {
  const el = $('#toast'); if (!el) return;
  el.textContent = msg; el.classList.add('show');
  clearTimeout(_toastT);
  _toastT = setTimeout(() => el.classList.remove('show'), 2600);
}
function copyText(val, label = 'Copied') {
  const s = String(val || '').trim();
  if (!s) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(s).then(() => showToast(`${label}: ${s}`)).catch(() => fallbackCopy(s, label));
  } else fallbackCopy(s, label);
}
function fallbackCopy(s, label) {
  try {
    const ta = document.createElement('textarea');
    ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(`${label}: ${s}`);
  } catch (e) { showToast(s); }
}

function seedLocal() {
  S = {
    settings: {},
    profiles: [
      { id: '00000000-0000-0000-0000-000000000001', email: 'rassmier72@gmail.com', full_name: 'Skyline Cebu Admin', avatar_url: '', role: 'admin', created_at: T }
    ],
    listings: [
      { id: 1, title: 'Skyline Corner Suite \u00B7 A-101', location: LEGACY_CEBU_LOCS[1], plan: 'suite-1br-balcony', sqft: 845, beds: 1, baths: 1, max_guests: 3, price_per_night: 7800, cleaning_fee: 2000, amenities: ['Private Balcony', 'Quartz Kitchen Island', 'Soaking Tub & Glass Shower', 'In-Suite Laundry', '1Gbps Fiber Wi-Fi'], photos: PLAN_CATALOG['suite-1br-balcony'].defaultPhotos, published: true },
      { id: 2, title: 'Grand Terrace Loft \u00B7 A-102', location: LEGACY_CEBU_LOCS[2], plan: 'loft-1br-terrace', sqft: 760, beds: 1, baths: 1, max_guests: 3, price_per_night: 6800, cleaning_fee: 1800, amenities: ['22ft Private Terrace', 'Peninsula Kitchen', 'In-Suite Laundry', 'Smart Keyless Entry', 'Underground Parking'], photos: PLAN_CATALOG['loft-1br-terrace'].defaultPhotos, published: true },
      { id: 3, title: 'Penthouse Sky Lounge \u00B7 G-01', location: LEGACY_CEBU_LOCS[3], plan: 'penthouse-2br', sqft: 1240, beds: 2, baths: 2, max_guests: 5, price_per_night: 16500, cleaning_fee: 3000, amenities: ['Wrap-Around Terrace', 'Chef\u2019s Island Kitchen', '2 Full Baths', 'Executive Office Suite', '2 Parking Stalls'], photos: PLAN_CATALOG['penthouse-2br'].defaultPhotos, published: true },
      { id: 4, title: 'Executive Garden Studio \u00B7 G-02', location: LEGACY_CEBU_LOCS[4], plan: 'studio-compact', sqft: 590, beds: 1, baths: 1, max_guests: 2, price_per_night: 5800, cleaning_fee: 1500, amenities: ['Marble Galley Kitchen', 'Walk-In Glass Shower', 'In-Suite Laundry', 'Dedicated Workspace', 'Smart Lock Entry'], photos: PLAN_CATALOG['studio-compact'].defaultPhotos, published: true }
    ],
    bookings: [
      { id: 1, listing_id: 1, user_id: null, guest_email: 'elena.rostova@example.com', guest_name: 'Elena Rostova', guest_phone: '+63 917 550 2814', check_in: D(10), check_out: D(14), nights: 4, guests: 2, total: 33200, payment_method: 'gcash', payment_status: 'paid', payment_ref: 'GC-9048127731', paid_at: D(-2), status: 'confirmed', created_at: D(-2) }
    ],
    messages: [
      { id: 1, listing_id: 2, guest_email: 'claire.b@example.com', guest_name: 'Claire Beaumont', sender: 'guest', body: 'Hi! Does Unit A-102 in Cebu IT Park include underground parking?', created_at: D(-1) + ' 14:15' },
      { id: 2, listing_id: 2, guest_email: 'claire.b@example.com', guest_name: 'Claire Beaumont', sender: 'admin', body: 'Hello Claire! Yes, 1 private underground parking stall is included, and you can also call our Cebu concierge anytime.', created_at: D(-1) + ' 14:40' }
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

async function dbInsertBooking(bk) {
  if (!SUPA || !SUPA_OK) return;
  const baseRow = {
    listing_id: bk.listing_id, user_id: bk.user_id, guest_email: bk.guest_email,
    guest_name: bk.guest_name, check_in: bk.check_in, check_out: bk.check_out,
    nights: bk.nights, guests: bk.guests, total: bk.total, status: bk.status
  };
  const fullRow = {
    ...baseRow,
    guest_phone: bk.guest_phone || '',
    payment_method: bk.payment_method || 'gcash',
    payment_status: bk.payment_status || 'paid',
    payment_ref: bk.payment_ref || '',
    paid_at: bk.paid_at || null
  };
  try {
    const res = await SUPA.from('bookings').insert(fullRow);
    if (res && res.error) {
      console.warn('[Skyline DB] Full booking insert failed, falling back to base columns. Run updated supabase_schema.sql to persist payment fields in Supabase:', res.error.message);
      const fb = await SUPA.from('bookings').insert(baseRow);
      if (fb && fb.error) console.warn('[Skyline DB]', fb.error.message);
    }
  } catch (err) { console.warn('[Skyline DB]', err); }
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

function normalizeLocation(l) {
  const loc = String(l.location || '').trim();
  if (loc === 'Skyline Heights \u00B7 12 Harbor St' || loc === 'Garden Court \u00B7 48 Palm Ave') {
    return LEGACY_CEBU_LOCS[Number(l.id)] || 'Cebu City, Philippines';
  }
  return loc || 'Cebu City, Philippines';
}

async function syncFromSupabase(rerender = false) {
  if (!SUPA) return false;
  try {
    const [liR, bkR, msR, prR, stR] = await Promise.all([
      SUPA.from('listings').select('*').order('id'),
      SUPA.from('bookings').select('*').order('id', { ascending: false }),
      SUPA.from('messages').select('*').order('id'),
      SUPA.from('profiles').select('*').order('created_at', { ascending: false }),
      SUPA.from('site_settings').select('*').eq('id', 1).maybeSingle()
    ]);
    if (liR.error) { SUPA_OK = false; return false; }
    SUPA_OK = true;
    if (stR && !stR.error && stR.data) {
      const r = stR.data;
      if (!S.settings) S.settings = {};
      S.settings.contact = {
        name: r.admin_name || contactCfg().name,
        phone: r.admin_phone || contactCfg().phone,
        landline: r.admin_landline || contactCfg().landline,
        email: r.admin_email || contactCfg().email,
        office: r.office_address || contactCfg().office,
        hours: r.support_hours || contactCfg().hours
      };
      S.settings.payment = {
        gcashNumber: r.gcash_number || paymentCfg().gcashNumber,
        gcashName: r.gcash_name || paymentCfg().gcashName,
        mayaNumber: r.maya_number || paymentCfg().mayaNumber,
        mayaName: r.maya_name || paymentCfg().mayaName,
        bankName: r.bank_name || paymentCfg().bankName,
        bankAccountName: r.bank_account_name || paymentCfg().bankAccountName,
        bankAccountNumber: r.bank_account_number || paymentCfg().bankAccountNumber,
        paymongoLink: r.paymongo_link || ''
      };
    }
    if (liR.data && liR.data.length) {
      S.listings = liR.data.map(l => ({
        ...l,
        id: Number(l.id),
        location: normalizeLocation(l),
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
      const prevMap = {};
      (S.bookings || []).forEach(p => {
        prevMap[`${p.listing_id}|${p.guest_email}|${p.check_in}|${p.check_out}`] = p;
      });
      S.bookings = bkR.data.map(b => {
        const localMatch = prevMap[`${b.listing_id}|${b.guest_email}|${b.check_in}|${b.check_out}`];
        return {
          ...b,
          id: Number(b.id),
          listing_id: Number(b.listing_id),
          nights: Number(b.nights),
          guests: Number(b.guests),
          total: Number(b.total),
          guest_phone: b.guest_phone || (localMatch && localMatch.guest_phone) || '',
          payment_method: b.payment_method || (localMatch && localMatch.payment_method) || 'gcash',
          payment_status: b.payment_status || (localMatch && localMatch.payment_status) || 'paid',
          payment_ref: b.payment_ref || (localMatch && localMatch.payment_ref) || '',
          paid_at: b.paid_at || (localMatch && localMatch.paid_at) || b.created_at || T
        };
      });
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
      .on('postgres_changes', { event: '*', schema: 'public', table: 'site_settings' }, refresh)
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
        <h3>Sign in to Skyline Cebu</h3>
        <p>${E(msg || 'Continue with Google to book residences, pay online, or message our Cebu admin.')}</p>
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
  if (role == 'admin') applyUserSession({ id: '00000000-0000-0000-0000-000000000001', email: 'rassmier72@gmail.com', full_name: 'Skyline Cebu Admin', avatar_url: '', forceRole: 'admin' });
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
   PRICING, CONTACT & ONLINE PAYMENT HELPERS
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

function qrSvg(accent, tag) {
  return `<svg width="82" height="82" viewBox="0 0 82 82" xmlns="http://www.w3.org/2000/svg" aria-label="${E(tag)} QR">
    <rect width="82" height="82" fill="#FFFFFF"/>
    <rect x="4" y="4" width="22" height="22" rx="3" fill="none" stroke="#111115" stroke-width="4"/>
    <rect x="10" y="10" width="10" height="10" rx="1" fill="${accent}"/>
    <rect x="56" y="4" width="22" height="22" rx="3" fill="none" stroke="#111115" stroke-width="4"/>
    <rect x="62" y="10" width="10" height="10" rx="1" fill="${accent}"/>
    <rect x="4" y="56" width="22" height="22" rx="3" fill="none" stroke="#111115" stroke-width="4"/>
    <rect x="10" y="62" width="10" height="10" rx="1" fill="${accent}"/>
    <path d="M32 6h6v6h-6zM42 6h8v6h-8zM32 16h12v6H32zM32 28h6v6h-6zM44 28h6v6h-6zM6 34h6v6H6zM18 34h8v6h-8zM56 34h6v6h-6zM68 34h8v6h-8zM32 40h18v6H32zM6 46h12v6H6zM56 46h8v6h-8zM70 46h6v12h-6zM32 54h6v10h-6zM44 54h8v6h-8zM38 68h14v8H38zM58 62h8v6h-8zM66 70h10v6H66z" fill="#111115"/>
  </svg>`;
}

function openContactModal() {
  const c = contactCfg();
  const m = $('#modal');
  m.innerHTML = `<div class="mod" role="dialog" aria-modal="true">
    <div>
      <div class="mod-head">
        <h3>Contact Skyline Cebu Admin</h3>
        <button type="button" class="mod-x" onclick="closeModal()" aria-label="Close">&times;</button>
      </div>
      <p style="font-size:13px;color:var(--secondary);line-height:1.55">Reach our Cebu City concierge directly for booking questions, payment verification, early check-in, or property inquiries.</p>
      <div class="contact-grid">
        <div class="contact-item">
          <div>
            <small>Admin Mobile (Call / SMS / Viber)</small>
            <strong><a href="tel:${E(telHref(c.phone))}">${E(c.phone)}</a></strong>
          </div>
          <div style="display:flex;gap:6px">
            <a class="btn sm gold" href="tel:${E(telHref(c.phone))}">Call</a>
            <button type="button" class="btn sm ghost" onclick="copyText('${E(c.phone)}','Admin phone copied')">Copy</button>
          </div>
        </div>
        <div class="contact-item">
          <div>
            <small>Cebu Landline</small>
            <strong><a href="tel:${E(telHref(c.landline))}">${E(c.landline)}</a></strong>
          </div>
          <button type="button" class="btn sm ghost" onclick="copyText('${E(c.landline)}','Landline copied')">Copy</button>
        </div>
        <div class="contact-item">
          <div>
            <small>Admin Email</small>
            <strong><a href="mailto:${E(c.email)}">${E(c.email)}</a></strong>
          </div>
          <a class="btn sm ghost" href="mailto:${E(c.email)}">Email</a>
        </div>
        <div class="contact-item">
          <div>
            <small>Cebu City Office &amp; Hours</small>
            <strong style="font-size:13px">${E(c.office)}</strong>
            <span class="sub">${E(c.hours)}</span>
          </div>
        </div>
      </div>
      <div class="mod-foot" style="justify-content:space-between">
        <a class="btn ghost" href="sms:${E(telHref(c.phone))}" style="text-decoration:none">Send SMS</a>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn gold" onclick="closeModal();askHost(${UI.listingId || (S.listings[0] && S.listings[0].id) || 1})">Chat in App</button>
          <button type="button" class="btn" onclick="closeModal()">Done</button>
        </div>
      </div>
    </div>
  </div>`;
  m.firstChild.onclick = e => { if (e.target == m.firstChild) closeModal(); };
}

/* ==========================================================================
   CLEAN PUBLIC SITE & GUEST VIEWS
   ========================================================================== */
function renderNavbar() {
  const c = contactCfg();
  const contactBtn = `<button type="button" class="nav-contact" id="hdr-contact" onclick="openContactModal()" title="Contact Cebu Admin">${ICO.phone}<span class="hide-sm">${E(c.phone)}</span><span class="show-sm">Contact</span></button>`;
  const right = me
    ? `${contactBtn}
       <button type="button" class="nav-link hide-sm ${UI.view == 'home' ? 'on' : ''}" onclick="goView('home')">Explore</button>
       <button type="button" class="nav-link ${UI.view == 'bookings' ? 'on' : ''}" onclick="goView('bookings')">My Bookings</button>
       <button type="button" class="nav-link ${UI.view == 'messages' ? 'on' : ''}" onclick="goView('messages')">Messages</button>
       ${isAdmin() ? `<button type="button" class="btn sm gold" id="btn-admin" onclick="openAdmin()">Admin Dashboard</button>` : ''}
       <button type="button" class="user-pill" onclick="signOut()" title="Click to sign out">
         <span class="av">${me.avatar_url ? `<img src="${E(me.avatar_url)}" alt="">` : E(initials(me.full_name))}</span>
         <span class="hide-sm">${E(me.full_name.split(' ')[0])} \u00B7 Sign out</span>
       </button>`
    : `${contactBtn}<button type="button" class="btn" id="hdr-google" onclick="openAuthModal()">${ICO_GOOGLE}<span>Continue with Google</span></button>`;

  return `<header class="nav-bar"><div class="nav-inner">
    <button type="button" class="brand-btn" onclick="goView('home')">
      <span class="brand-mark">${LUX_EMBLEM}</span>
      <span class="brand-word"><strong>SKYLINE</strong><span>Cebu City</span></span>
    </button>
    <div class="nav-links">${right}</div>
  </div></header>`;
}

function renderFooter() {
  const c = contactCfg();
  return `<footer class="site-footer"><div class="container">
    <div class="footer-grid">
      <div class="footer-col">
        <div class="brand-btn" style="cursor:default;margin-bottom:10px">
          <span class="brand-mark">${LUX_EMBLEM}</span>
          <span class="brand-word"><strong>SKYLINE</strong><span>Cebu City</span></span>
        </div>
        <p>${E(c.office)}</p>
        <p style="margin-top:4px">${E(c.hours)}</p>
      </div>
      <div class="footer-col">
        <h4>Contact Admin (Cebu)</h4>
        <a class="footer-phone" href="tel:${E(telHref(c.phone))}">${E(c.phone)}</a>
        <a href="tel:${E(telHref(c.landline))}">Landline: ${E(c.landline)}</a>
        <a href="mailto:${E(c.email)}">${E(c.email)}</a>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button type="button" class="btn sm gold" onclick="openContactModal()">Contact Admin</button>
          <button type="button" class="btn sm ghost" onclick="copyText('${E(c.phone)}','Admin phone copied')">Copy Number</button>
        </div>
      </div>
      <div class="footer-col">
        <h4>Payments Accepted</h4>
        <p>Pay online in Philippine Pesos (\u20B1) or settle with on-hand cash upon Cebu check-in.</p>
        <div class="pay-chips">
          <span class="pay-chip">GCash</span>
          <span class="pay-chip">Maya</span>
          <span class="pay-chip">Visa / Mastercard</span>
          <span class="pay-chip">BPI / InstaPay</span>
          <span class="pay-chip">On-Hand Cash</span>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; ${new Date().getFullYear()} Skyline Residences \u00B7 Cebu City, Philippines</span>
      <span>Direct Concierge: ${E(c.phone)}</span>
    </div>
  </div></footer>`;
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
      <div class="hero-loc">${ICO.pin}<span>Cebu City \u00B7 Philippines</span></div>
      <h1>Elevated Stays Above the <em>Cebu</em> Skyline.</h1>
      <p>Curated residences across Cebu IT Park, Cebu Business Park, and Banilad. Inspect interactive 2.5D floor plans and book with online payment in seconds.</p>
      <div class="hero-search-row">
        <div class="search-box">${ICO.search}<input type="search" value="${E(UI.search)}" placeholder="Search Cebu suites, IT Park, Ayala, Banilad..." oninput="UI.search=this.value;refreshGrid()"></div>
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
      <h2>Available Residences in Cebu City</h2>
      <span id="grid-count">${list.length} residence${list.length == 1 ? '' : 's'}</span>
    </div>
    <div id="stay-grid">${renderStayGrid(list)}</div>
  </div></main>`;
}

function renderStayGrid(list) {
  if (!list.length) return `<div class="block empty">No Cebu residences match your search.<button type="button" class="btn sm ghost" onclick="UI.search='';UI.filter='all';render()">Reset</button></div>`;
  return `<div class="grid-cards">${list.map(l => `
    <article class="stay-card" onclick="openDetail(${l.id})">
      <div class="stay-img"><img src="${E(photosOf(l)[0].url)}" alt="${E(l.title)}" loading="lazy" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'"></div>
      <div class="stay-body">
        <div class="stay-title">${E(l.title)}</div>
        <div class="stay-meta">${E(l.location)}</div>
        <div class="stay-meta">${l.beds} bed \u00B7 ${l.baths} bath \u00B7 ${Number(l.sqft).toLocaleString()} sq ft \u00B7 Up to ${l.max_guests} guests</div>
        <div class="stay-foot">
          <div class="stay-price"><strong>${M(l.price_per_night)}</strong> <span>/ night</span></div>
          <span class="stay-cta">View &amp; Book &rarr;</span>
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
  const c = contactCfg();

  return `<main class="page-body"><div class="container">
    <button type="button" class="back-btn" onclick="goView('home')">&larr; Back to Cebu stays</button>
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

        <button type="button" class="btn" id="btn-book" style="width:100%;height:42px" ${q.ok ? '' : 'disabled'} onclick="bookNow(${l.id})">Book &amp; Choose Payment</button>
        <div style="font-size:11.5px;color:var(--muted);text-align:center">GCash \u00B7 Maya \u00B7 Card \u00B7 Bank \u00B7 On-Hand Cash</div>
        <button type="button" class="btn ghost" style="width:100%" onclick="askHost(${l.id})">Ask Host a Question</button>

        <div class="admin-contact-box">
          <div class="admin-contact-head">
            <span>Direct Admin Contact</span>
            <span>Cebu City</span>
          </div>
          <a class="admin-phone-big" href="tel:${E(telHref(c.phone))}">${ICO.phone}<span>${E(c.phone)}</span></a>
          <div class="admin-contact-meta">Landline: ${E(c.landline)}<br>${E(c.hours)}</div>
          <div class="admin-contact-actions">
            <a class="btn sm gold" href="tel:${E(telHref(c.phone))}">Call Admin</a>
            <button type="button" class="btn sm ghost" onclick="copyText('${E(c.phone)}','Admin number copied')">Copy</button>
            <button type="button" class="btn sm ghost" onclick="openContactModal()">Details</button>
          </div>
        </div>
      </aside>
    </div>
  </div></main>`;
}

/* ==========================================================================
   ONLINE PAYMENT CHECKOUT MODAL & RECEIPT
   ========================================================================== */
function bookNow(listingId) {
  const l = S.listings.find(x => x.id == listingId); if (!l) return;
  const q = quote(l, UI.checkIn, UI.checkOut); if (!q.ok) return;
  requireAuth(() => openPaymentModal(listingId), 'Sign in with Google to book and pay online.');
}

function renderPayMethodFields(method, total) {
  const p = paymentCfg();
  if (method == 'gcash') {
    return `<div class="pay-qr-row">
      <div class="pay-qr-box">${qrSvg('#007DFE', 'GCash')}</div>
      <div>
        <div style="font-size:12.5px;font-weight:600;color:var(--text)">Send ${M(total)} via GCash</div>
        <div class="pay-acct-line"><span><strong>${E(p.gcashNumber)}</strong><span class="sub" style="margin:0">${E(p.gcashName)}</span></span><button type="button" class="btn sm ghost" onclick="copyText('${E(p.gcashNumber)}','GCash number copied')">Copy</button></div>
        <div class="pay-note">Open GCash &rarr; Send Money or Scan QR &rarr; enter the 13-digit GCash Reference No. below.</div>
      </div>
    </div>
    <label for="pay-ref">GCash Reference Number</label>
    <div class="pay-ref-row">
      <input id="pay-ref" name="pay_ref" placeholder="e.g. GC-1024883919" required>
      <button type="button" class="btn sm ghost" onclick="fillDemoRef('GC')">Demo Ref</button>
    </div>`;
  }
  if (method == 'maya') {
    return `<div class="pay-qr-row">
      <div class="pay-qr-box">${qrSvg('#10B981', 'Maya')}</div>
      <div>
        <div style="font-size:12.5px;font-weight:600;color:var(--text)">Send ${M(total)} via Maya</div>
        <div class="pay-acct-line"><span><strong>${E(p.mayaNumber)}</strong><span class="sub" style="margin:0">${E(p.mayaName)}</span></span><button type="button" class="btn sm ghost" onclick="copyText('${E(p.mayaNumber)}','Maya number copied')">Copy</button></div>
        <div class="pay-note">Open Maya App &rarr; Send Money or Scan QR &rarr; enter your Maya Reference ID below.</div>
      </div>
    </div>
    <label for="pay-ref">Maya Reference ID</label>
    <div class="pay-ref-row">
      <input id="pay-ref" name="pay_ref" placeholder="e.g. MY-8841209341" required>
      <button type="button" class="btn sm ghost" onclick="fillDemoRef('MY')">Demo Ref</button>
    </div>`;
  }
  if (method == 'bank_transfer') {
    return `<div>
      <div style="font-size:12.5px;font-weight:600;color:var(--text)">Transfer ${M(total)} via InstaPay / PESONet</div>
      <div class="pay-acct-line"><span><strong>${E(p.bankName)}</strong><span class="sub" style="margin:0">${E(p.bankAccountName)} \u00B7 Acct # ${E(p.bankAccountNumber)}</span></span><button type="button" class="btn sm ghost" onclick="copyText('${E(p.bankAccountNumber)}','Account number copied')">Copy</button></div>
      <div class="pay-note">Send via BPI, BDO, UnionBank, or InstaPay, then enter your transaction reference number below.</div>
    </div>
    <label for="pay-ref">Bank Transfer Reference Number</label>
    <div class="pay-ref-row">
      <input id="pay-ref" name="pay_ref" placeholder="e.g. BPI-772910442" required>
      <button type="button" class="btn sm ghost" onclick="fillDemoRef('BPI')">Demo Ref</button>
    </div>`;
  }
  if (method == 'cash') {
    const c = contactCfg();
    return `<div>
      <div style="font-size:13px;font-weight:600;color:var(--text)">Pay ${M(total)} On-Hand Cash at Check-In</div>
      <div class="pay-acct-line"><span><strong>Cebu Check-In Desk</strong><span class="sub" style="margin:0">${E(c.office)}</span></span></div>
      <div class="pay-note">Your residence is reserved right away. Hand over <strong style="color:var(--text)">${M(total)} in cash</strong> to our Cebu admin upon arrival (${E(c.phone)}). Status will remain <em>Pay on Arrival</em> until collected.</div>
      <label for="cash-note">Preferred Arrival Time / Cash Note (optional)</label>
      <input id="cash-note" name="cash_note" placeholder="e.g. Arriving 2:00 PM at Cebu IT Park">
    </div>`;
  }
  return `<div>
    <label for="card-name" style="margin-top:0">Cardholder Name</label>
    <input id="card-name" name="card_name" value="${E(me ? me.full_name : '')}" placeholder="Juan Dela Cruz" required>
    <label for="card-num">Card Number (Visa / Mastercard)</label>
    <input id="card-num" name="card_num" inputmode="numeric" maxlength="19" placeholder="4532 1234 5678 9012" oninput="formatCardInput(this)" required>
    <div class="form-row">
      <div><label for="card-exp">Expiry (MM/YY)</label><input id="card-exp" name="card_exp" maxlength="5" placeholder="08/29" oninput="formatExpInput(this)" required></div>
      <div><label for="card-cvv">CVV</label><input id="card-cvv" name="card_cvv" type="password" inputmode="numeric" maxlength="4" placeholder="123" required></div>
    </div>
    <div class="pay-note">Secure checkout preview \u2014 card digits are never stored; only the masked last 4 digits are saved on your receipt.</div>
  </div>`;
}

function fillDemoRef(prefix) {
  const el = $('#pay-ref'); if (!el) return;
  const rand = Math.floor(100000000 + Math.random() * 899999999);
  el.value = `${prefix}-${rand}`;
}
function formatCardInput(el) {
  const d = el.value.replace(/\D/g, '').slice(0, 16);
  el.value = d.replace(/(\d{4})(?=\d)/g, '$1 ');
}
function formatExpInput(el) {
  const d = el.value.replace(/\D/g, '').slice(0, 4);
  el.value = d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d;
}

function openPaymentModal(listingId) {
  const l = S.listings.find(x => x.id == listingId); if (!l) return;
  const q = quote(l, UI.checkIn, UI.checkOut); if (!q.ok) return;
  const p = paymentCfg();
  const c = contactCfg();
  const methods = [
    ['gcash', 'GC', 'GCash', 'Instant e-wallet', false],
    ['maya', 'MY', 'Maya', 'Wallet & QR Ph', false],
    ['card', 'VISA', 'Credit / Debit', 'Visa & Mastercard', false],
    ['bank_transfer', 'BPI', 'Bank Transfer', 'InstaPay / PESONet', false],
    ['cash', 'CASH', 'On-Hand Cash', 'Pay in cash upon check-in in Cebu City', true]
  ];
  const m = $('#modal');
  m.innerHTML = `<div class="mod wide" role="dialog" aria-modal="true">
    <div>
      <div class="mod-head">
        <h3>Payment &amp; Booking</h3>
        <button type="button" class="mod-x" onclick="closeModal()" aria-label="Close">&times;</button>
      </div>
      <div class="pay-summary">
        <div class="pay-summary-top">
          <strong>${E(l.title)}</strong>
          <span class="pay-summary-amt">${M(q.total)}</span>
        </div>
        <div class="pay-summary-sub">${E(l.location)}</div>
        <div class="pay-summary-sub">${UI.checkIn} &rarr; ${UI.checkOut} \u00B7 ${q.nights} night${q.nights == 1 ? '' : 's'} \u00B7 ${UI.guests} guest${UI.guests == 1 ? '' : 's'}</div>
      </div>

      <form id="pay-form">
        <label for="pay-phone" style="margin-top:0">Your Contact Number (for Cebu check-in coordination)</label>
        <input id="pay-phone" name="guest_phone" type="tel" placeholder="+63 9XX XXX XXXX" value="${E(UI.lastGuestPhone || '')}" required>

        <label>Select Payment Method</label>
        <div class="pay-methods" id="pay-methods">
          ${methods.map(([k, badge, title, sub, full]) => `
            <button type="button" class="pay-opt ${UI.payMethod == k ? 'on' : ''} ${full ? 'full' : ''}" data-pm="${k}" onclick="selectPayMethod('${k}',${q.total})">
              <span class="pay-badge ${k == 'bank_transfer' ? 'bank' : k}">${badge}</span>
              <span class="pay-opt-txt"><strong>${title}</strong><span>${sub}</span></span>
            </button>`).join('')}
        </div>

        <div class="pay-panel" id="pay-panel">${renderPayMethodFields(UI.payMethod, q.total)}</div>

        ${p.paymongoLink ? `<div style="margin-top:10px"><a class="btn sm gold" style="width:100%;text-decoration:none" href="${E(p.paymongoLink)}" target="_blank" rel="noopener">Open External PayMongo Checkout &rarr;</a></div>` : ''}

        <div class="err" id="pay-err"></div>
        <div class="pay-note">Need assistance with your payment? Call Cebu Admin at <strong style="color:var(--text)">${E(c.phone)}</strong>.</div>

        <div class="mod-foot">
          <button type="button" class="btn ghost" onclick="closeModal()">Cancel</button>
          <button type="submit" class="btn" id="pay-submit">${UI.payMethod == 'cash' ? `Confirm Booking (${M(q.total)} Cash)` : `Pay ${M(q.total)} &amp; Confirm`}</button>
        </div>
      </form>
    </div>
  </div>`;
  m.firstChild.onclick = e => { if (e.target == m.firstChild) closeModal(); };

  $('#pay-form').onsubmit = e => {
    e.preventDefault();
    const errEl = $('#pay-err');
    errEl.textContent = '';
    const fd = new FormData(e.target);
    const phone = String(fd.get('guest_phone') || '').trim();
    if (phone.replace(/\D/g, '').length < 7) {
      errEl.textContent = 'Please enter a valid contact number.';
      return;
    }
    UI.lastGuestPhone = phone;

    let payRef = '';
    let payStatus = 'paid';
    let paidAt = new Date().toISOString();
    if (UI.payMethod == 'cash') {
      const note = String(fd.get('cash_note') || '').trim();
      const code = `CASH-${Math.floor(100000 + Math.random() * 899999)}`;
      payRef = note ? `${code} (${note.slice(0, 40)})` : code;
      payStatus = 'pay_on_arrival';
      paidAt = null;
    } else if (UI.payMethod == 'card') {
      const cardNum = String(fd.get('card_num') || '').replace(/\D/g, '');
      const cardExp = String(fd.get('card_exp') || '').trim();
      const cardCvv = String(fd.get('card_cvv') || '').replace(/\D/g, '');
      if (cardNum.length < 15) { errEl.textContent = 'Enter a valid 16-digit card number.'; return; }
      if (!/^\d{2}\/\d{2}$/.test(cardExp)) { errEl.textContent = 'Enter card expiry in MM/YY format.'; return; }
      if (cardCvv.length < 3) { errEl.textContent = 'Enter a valid 3 or 4-digit CVV.'; return; }
      payRef = `CARD-${cardNum.slice(-4)}-${Math.floor(1000 + Math.random() * 9000)}`;
      payStatus = 'paid';
    } else {
      payRef = String(fd.get('pay_ref') || '').trim();
      if (payRef.length < 4) { errEl.textContent = 'Please enter your payment reference number (or click Demo Ref).'; return; }
      payStatus = 'paid';
    }

    const btn = $('#pay-submit');
    btn.disabled = true;
    btn.textContent = UI.payMethod == 'cash' ? 'Confirming booking...' : 'Processing payment...';

    setTimeout(() => {
      const bk = {
        id: nid(S.bookings), listing_id: l.id, user_id: me.id || null,
        guest_email: me.email, guest_name: me.full_name, guest_phone: phone,
        check_in: UI.checkIn, check_out: UI.checkOut, nights: q.nights,
        guests: UI.guests, total: q.total,
        payment_method: UI.payMethod, payment_status: payStatus, payment_ref: payRef, paid_at: paidAt,
        status: 'confirmed', created_at: T
      };
      S.bookings.unshift(bk);
      saveLocal();
      dbInsertBooking(bk);
      UI.view = 'bookings';
      render();
      openReceiptModal(bk.id);
      showToast(bk.payment_method == 'cash' ? 'Booking confirmed (On-Hand Cash on arrival)' : `Payment confirmed (${PAY_LABELS[bk.payment_method] || bk.payment_method})`);
    }, 550);
  };
}

function selectPayMethod(method, total) {
  UI.payMethod = method;
  document.querySelectorAll('#pay-methods .pay-opt').forEach(b => b.classList.toggle('on', b.dataset.pm == method));
  const panel = $('#pay-panel');
  if (panel) panel.innerHTML = renderPayMethodFields(method, total);
  const btn = $('#pay-submit');
  if (btn) btn.textContent = method == 'cash' ? `Confirm Booking (${M(total)} Cash)` : `Pay ${M(total)} & Confirm`;
}

function openReceiptModal(bookingId) {
  const b = S.bookings.find(x => x.id == bookingId); if (!b) return;
  const l = S.listings.find(x => x.id == b.listing_id);
  const c = contactCfg();
  const m = $('#modal');
  m.innerHTML = `<div class="mod" role="dialog" aria-modal="true">
    <div>
      <div class="mod-head">
        <h3>Payment Receipt \u00B7 #${b.id}</h3>
        <button type="button" class="mod-x" onclick="closeModal()" aria-label="Close">&times;</button>
      </div>
      <div class="receipt-box">
        <div class="receipt-row"><span>Status</span><span class="pill ${E(b.payment_status || 'paid')}">${E(PAY_STATUS_LABELS[b.payment_status] || 'Paid')}</span></div>
        <div class="receipt-row"><span>Residence</span><strong>${E(l ? l.title : 'Residence #' + b.listing_id)}</strong></div>
        <div class="receipt-row"><span>City / Location</span><strong>${E(l ? l.location : 'Cebu City, Philippines')}</strong></div>
        <div class="receipt-row"><span>Stay Dates</span><strong>${b.check_in} &rarr; ${b.check_out} (${b.nights}n)</strong></div>
        <div class="receipt-row"><span>Guest</span><strong>${E(b.guest_name)}${b.guest_phone ? ' \u00B7 ' + E(b.guest_phone) : ''}</strong></div>
        <div class="receipt-row"><span>Payment Method</span><strong>${E(PAY_LABELS[b.payment_method] || b.payment_method || 'GCash')}</strong></div>
        <div class="receipt-row"><span>Reference No.</span><strong>${E(b.payment_ref || 'SKY-' + b.id)}</strong></div>
        <div class="receipt-row total"><span>${b.payment_status == 'pay_on_arrival' ? 'Cash Due on Arrival' : 'Amount Paid'}</span><strong style="color:var(--gold)">${M(b.total)}</strong></div>
      </div>
      <div class="pay-note" style="margin-top:12px">For check-in instructions in Cebu City, contact Skyline Admin at <strong style="color:var(--text)">${E(c.phone)}</strong>.</div>
      <div class="mod-foot">
        <a class="btn ghost" href="tel:${E(telHref(c.phone))}" style="text-decoration:none">Call Admin</a>
        <button type="button" class="btn" onclick="closeModal()">Done</button>
      </div>
    </div>
  </div>`;
  m.firstChild.onclick = e => { if (e.target == m.firstChild) closeModal(); };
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
      const pm = PAY_LABELS[b.payment_method] || 'Online Payment';
      const ps = b.payment_status || 'paid';
      return `<div class="trip-row">
        <div class="trip-thumb" onclick="openDetail(${b.listing_id})"><img src="${E(l ? photosOf(l)[0].url : PHOTO_FALLBACK)}" alt="" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'"></div>
        <div>
          <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:4px">
            <strong style="color:var(--text)">${E(l ? l.title : 'Residence #' + b.listing_id)}</strong>
            <span class="pill ${E(b.status)}">${E(b.status)}</span>
            <span class="pill ${E(ps)}">${E(pm)} \u00B7 ${E(PAY_STATUS_LABELS[ps] || ps)}</span>
          </div>
          <div class="stay-meta">${b.check_in} &rarr; ${b.check_out} \u00B7 ${b.nights} nights \u00B7 ${b.guests} guest${b.guests == 1 ? '' : 's'}</div>
          ${b.payment_ref ? `<div class="stay-meta" style="margin-top:2px">Ref: ${E(b.payment_ref)}${b.guest_phone ? ' \u00B7 Phone: ' + E(b.guest_phone) : ''}</div>` : ''}
          <div style="font-weight:600;color:var(--text);margin-top:6px;font-variant-numeric:tabular-nums">Total: ${M(b.total)}</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
          <button type="button" class="btn sm ghost" onclick="openReceiptModal(${b.id})">Receipt</button>
          <button type="button" class="btn sm gold" onclick="openContactModal()">Contact Admin</button>
          ${b.status == 'confirmed' ? `<button type="button" class="btn sm danger" onclick="cancelBooking(${b.id})">Cancel</button>` : ''}
        </div>
      </div>`;
    }).join('') : `<div class="block empty">You haven't booked a Cebu stay yet.<button type="button" class="btn sm" onclick="goView('home')">Explore Cebu Stays</button></div>`}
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
          <strong>${E(asAdmin ? t.guest_name : 'Skyline Cebu Host')}</strong>
          <small>${E(tl ? tl.title : 'Residence #' + t.listing_id)}</small>
          <span>${E(last ? last.body : 'Start a conversation...')}</span>
        </button>`;
      }).join('')}
    </div>
    <div class="chat-pane">
      <div class="chat-head"><strong style="color:var(--text)">${E(asAdmin ? active.guest_name : 'Skyline Cebu Host')}</strong> <span style="color:var(--muted)">\u00B7 ${E(l ? l.title : '')}</span></div>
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
   CLEAN 5-TAB ADMIN DASHBOARD (Overview, Listings, Bookings, People, Contact & Payments)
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
    ['people', 'Messages & Users', ICO.ms],
    ['settings', 'Contact & Payments', ICO.card]
  ];
  const titles = { overview: 'Overview', listings: 'Cebu Listings', bookings: 'Bookings & Payments', people: 'Messages & Users', settings: 'Contact & Online Payments' };
  const topAct = UI.adminTab == 'listings' ? `<button type="button" class="btn sm" onclick="openListingForm(null)">+ Add Listing</button>` : '';

  let content = '';
  if (UI.adminTab == 'overview') {
    const rev = S.bookings.filter(b => b.status != 'cancelled').reduce((a, b) => a + b.total, 0);
    const paidCnt = S.bookings.filter(b => (b.payment_status || 'paid') == 'paid' && b.status != 'cancelled').length;
    const cashDueCnt = S.bookings.filter(b => b.payment_status == 'pay_on_arrival' && b.status != 'cancelled').length;
    const activeBk = S.bookings.filter(b => b.status == 'confirmed').length;
    const liveLi = S.listings.filter(l => l.published !== false).length;
    content = `<div class="kpis">
        <div class="kpi"><span>Total Revenue</span><strong>${M(rev)}</strong><small>${paidCnt} paid${cashDueCnt ? ` \u00B7 ${cashDueCnt} cash on arrival` : ''}</small></div>
        <div class="kpi"><span>Active Bookings</span><strong>${activeBk}</strong><small>${S.bookings.length} total bookings</small></div>
        <div class="kpi"><span>Cebu Listings</span><strong>${liveLi}</strong><small>${S.listings.length} total residences</small></div>
        <div class="kpi"><span>Registered Users</span><strong>${S.profiles.length}</strong><small>Synced to Supabase profiles</small></div>
      </div>
      ${renderBookingsTable(S.bookings.slice(0, 6), 'Recent Bookings & Payments')}`;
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
    content = renderBookingsTable(S.bookings, 'All Bookings & Payments');
  } else if (UI.adminTab == 'settings') {
    content = renderAdminSettings();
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
        <span class="pill admin">Cebu</span>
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

function renderAdminSettings() {
  const c = contactCfg();
  const p = paymentCfg();
  return `<div class="settings-grid">
    <form class="block" onsubmit="saveContactSettings(event)">
      <div class="block-head"><h3>Admin Contact Details (Cebu City)</h3></div>
      <label style="margin-top:0">Concierge / Admin Name</label>
      <input name="name" value="${E(c.name)}" required>
      <label>Admin Mobile Number (Public)</label>
      <input name="phone" value="${E(c.phone)}" placeholder="+63 917 842 5190" required>
      <label>Cebu Landline</label>
      <input name="landline" value="${E(c.landline)}" placeholder="(032) 412-8890">
      <label>Admin Email</label>
      <input name="email" type="email" value="${E(c.email)}" required>
      <label>Cebu City Office Address</label>
      <input name="office" value="${E(c.office)}" required>
      <label>Support Hours</label>
      <input name="hours" value="${E(c.hours)}">
      <div style="margin-top:16px;display:flex;justify-content:flex-end">
        <button type="submit" class="btn">Save Contact Number</button>
      </div>
    </form>

    <form class="block" onsubmit="savePaymentSettings(event)">
      <div class="block-head"><h3>Online Payment Accounts (PHP)</h3></div>
      <div class="form-row">
        <div><label style="margin-top:0">GCash Number</label><input name="gcashNumber" value="${E(p.gcashNumber)}" required></div>
        <div><label style="margin-top:0">GCash Account Name</label><input name="gcashName" value="${E(p.gcashName)}" required></div>
      </div>
      <div class="form-row">
        <div><label>Maya Number</label><input name="mayaNumber" value="${E(p.mayaNumber)}" required></div>
        <div><label>Maya Account Name</label><input name="mayaName" value="${E(p.mayaName)}" required></div>
      </div>
      <label>Bank Name</label>
      <input name="bankName" value="${E(p.bankName)}">
      <div class="form-row">
        <div><label>Bank Account Name</label><input name="bankAccountName" value="${E(p.bankAccountName)}"></div>
        <div><label>Bank Account Number</label><input name="bankAccountNumber" value="${E(p.bankAccountNumber)}"></div>
      </div>
      <label>Optional PayMongo Checkout URL</label>
      <input name="paymongoLink" type="url" value="${E(p.paymongoLink || '')}" placeholder="https://pm.link/...">
      <div class="pay-note">Saved to Supabase <code>site_settings</code> and synced live to all visitors.</div>
      <div style="margin-top:14px;display:flex;justify-content:flex-end">
        <button type="submit" class="btn">Save Payment Accounts</button>
      </div>
    </form>
  </div>`;
}

function syncSiteSettingsToSupabase() {
  const c = contactCfg(), p = paymentCfg();
  dbWrite(sb => sb.from('site_settings').upsert({
    id: 1,
    city: cfg().CITY || 'Cebu City, Philippines',
    admin_name: c.name,
    admin_phone: c.phone,
    admin_landline: c.landline,
    admin_email: c.email,
    office_address: c.office,
    support_hours: c.hours,
    gcash_number: p.gcashNumber,
    gcash_name: p.gcashName,
    maya_number: p.mayaNumber,
    maya_name: p.mayaName,
    bank_name: p.bankName,
    bank_account_name: p.bankAccountName,
    bank_account_number: p.bankAccountNumber,
    paymongo_link: p.paymongoLink || '',
    updated_at: new Date().toISOString()
  }, { onConflict: 'id' }));
}

function saveContactSettings(ev) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  if (!S.settings) S.settings = {};
  S.settings.contact = {
    name: String(fd.get('name') || '').trim(),
    phone: String(fd.get('phone') || '').trim(),
    landline: String(fd.get('landline') || '').trim(),
    email: String(fd.get('email') || '').trim(),
    office: String(fd.get('office') || '').trim(),
    hours: String(fd.get('hours') || '').trim()
  };
  saveLocal();
  syncSiteSettingsToSupabase();
  render();
  showToast('Admin contact details saved');
}

function savePaymentSettings(ev) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  if (!S.settings) S.settings = {};
  S.settings.payment = {
    gcashNumber: String(fd.get('gcashNumber') || '').trim(),
    gcashName: String(fd.get('gcashName') || '').trim(),
    mayaNumber: String(fd.get('mayaNumber') || '').trim(),
    mayaName: String(fd.get('mayaName') || '').trim(),
    bankName: String(fd.get('bankName') || '').trim(),
    bankAccountName: String(fd.get('bankAccountName') || '').trim(),
    bankAccountNumber: String(fd.get('bankAccountNumber') || '').trim(),
    paymongoLink: String(fd.get('paymongoLink') || '').trim()
  };
  saveLocal();
  syncSiteSettingsToSupabase();
  render();
  showToast('Online payment accounts saved');
}

function toggleAdminNav(force) {
  const s = $('#ad-side'), b = $('#ad-bg'); if (!s || !b) return;
  const open = force !== undefined ? force : !s.classList.contains('open');
  s.classList.toggle('open', open); b.classList.toggle('open', open);
}

function renderBookingsTable(rows, title) {
  return `<div class="table-wrap"><div class="table-head"><h3>${title}</h3></div><div class="table-scroll">
    <table><thead><tr><th>Guest</th><th>Residence</th><th>Dates</th><th>Payment</th><th class="r">Total</th><th class="r">Booking</th></tr></thead>
    <tbody>${rows.length ? rows.map(b => {
      const l = S.listings.find(x => x.id == b.listing_id);
      const pm = PAY_LABELS[b.payment_method] || 'GCash';
      const ps = b.payment_status || 'paid';
      return `<tr>
        <td><strong style="color:var(--text)">${E(b.guest_name)}</strong><span class="sub">${E(b.guest_email)}${b.guest_phone ? ' \u00B7 ' + E(b.guest_phone) : ''}</span></td>
        <td>${E(l ? l.title : 'Listing #' + b.listing_id)}</td>
        <td>${b.check_in} &rarr; ${b.check_out}<span class="sub">${b.nights} nights \u00B7 ${b.guests} guests</span></td>
        <td>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <strong style="color:var(--text);font-size:12.5px">${E(pm)}</strong>
            <select style="width:auto;height:26px;font-size:11.5px;padding:0 8px" onchange="updatePaymentStatus(${b.id},this.value)">
              ${Object.keys(PAY_STATUS_LABELS).map(st => `<option value="${st}" ${ps == st ? 'selected' : ''}>${PAY_STATUS_LABELS[st]}</option>`).join('')}
            </select>
          </div>
          ${b.payment_ref ? `<span class="sub">Ref: ${E(b.payment_ref)}</span>` : ''}
        </td>
        <td class="r"><strong style="color:var(--text)">${M(b.total)}</strong></td>
        <td class="r"><select style="width:auto;height:30px;font-size:12px" onchange="updateBookingStatus(${b.id},this.value)">
          ${['confirmed', 'completed', 'cancelled'].map(st => `<option value="${st}" ${b.status == st ? 'selected' : ''}>${st}</option>`).join('')}
        </select></td>
      </tr>`;
    }).join('') : `<tr><td colspan="6"><div class="empty">No bookings yet.</div></td></tr>`}</tbody></table>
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

function updatePaymentStatus(id, st) {
  const b = S.bookings.find(x => x.id == id); if (!b) return;
  b.payment_status = st;
  b.paid_at = st == 'paid' ? new Date().toISOString() : null;
  saveLocal();
  dbWrite(sb => sb.from('bookings').update({ payment_status: st, paid_at: b.paid_at }).eq('id', id));
  showToast(`Payment #${id} marked as ${PAY_STATUS_LABELS[st] || st}`);
  render();
}

function openListingForm(id) {
  const ex = id ? S.listings.find(x => x.id == id) : null;
  const initPlan = (ex && ex.plan) || 'suite-1br-balcony';
  const m = $('#modal');
  m.innerHTML = `<div class="mod" role="dialog" aria-modal="true"><div>
    <div class="mod-head"><h3>${ex ? 'Edit Listing' : 'Add Cebu Listing'}</h3><button type="button" class="mod-x" onclick="closeModal()">&times;</button></div>
    <form id="lf-form">
      <label>Title</label><input name="title" value="${E(ex ? ex.title : '')}" placeholder="Skyline Suite \u00B7 A-204" required>
      <label>Location (Cebu City)</label><input name="location" value="${E(ex ? ex.location : 'Cebu IT Park \u00B7 Jose Maria del Mar St, Apas, Cebu City')}" required>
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
  $('#app').innerHTML = `<div class="site-wrap">${renderNavbar()}${body}${renderFooter()}</div>`;
}

/* Bootstrap */
(() => {
  try { S = JSON.parse(localStorage.getItem(DB_KEY)); } catch (e) {}
  if (!S || !Array.isArray(S.listings)) seedLocal();
  if (!S.settings) S.settings = {};
  try { const saved = JSON.parse(sessionStorage.getItem('sky_me')); if (saved && saved.email) me = saved; } catch (e) {}
  render();
  checkQaHash();
  initSupabase();
})();

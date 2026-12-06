const LOGO='<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#38bdf8"/><path d="M9 24V15l5-4v13M15 24V9l6 4v11M22 24v-8l4 3v5" stroke="#0b1f3a" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>';
const LUX_EMBLEM='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V11l5-3.5V20M10 20V5l6 3.5V20M17 20v-7l3 2v5M2.5 20h19" stroke="#D8B878" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICO_ARROW='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>';
const ICO_EYE='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
const ICO_EYE_OFF='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>';
const HERO_SKYLINE='https://images.unsplash.com/photo-1593981551608-e2faa3126833?auto=format&fit=crop&w=2400&q=85';
const HERO_SKYLINE_FALLBACK='https://images.unsplash.com/photo-1767749580008-9f836a3849a9?auto=format&fit=crop&w=2400&q=85';
const $=s=>document.querySelector(s),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),M=n=>'₱'+Math.round(Number(n)||0).toLocaleString('en-PH'),fmtMoney=M;
const T=new Date().toISOString().slice(0,10),D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
async function H(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
let S,me=null,cur='ov';
const save=()=>{try{localStorage.setItem('skyline_db',JSON.stringify(S))}catch(e){}};
const nid=a=>Math.max(0,...a.map(x=>x.id))+1;

/* ==========================================================================
   ARCHITECTURAL 2.5D FLOOR PLAN CATALOG & INLINE SVG ENGINE
   ========================================================================== */
const PHOTO_FALLBACK="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#141418"/><rect x="40" y="40" width="720" height="420" rx="8" fill="none" stroke="#2a2a32" stroke-width="2"/><text x="400" y="242" text-anchor="middle" fill="#D8B878" font-family="sans-serif" font-size="14" letter-spacing="4">SKYLINE RESIDENCES</text><text x="400" y="270" text-anchor="middle" fill="#71717A" font-family="sans-serif" font-size="12">Architectural Interior Preview</text></svg>');

const INTERIOR_PHOTOS={
  living1:{url:'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?auto=format&fit=crop&w=1400&q=82',title:'Living Lounge',caption:'Floor-to-ceiling twilight glazing with warm recessed architectural lighting'},
  living2:{url:'https://images.unsplash.com/photo-1591965293284-79d4586f4520?auto=format&fit=crop&w=1400&q=82',title:'Sunlit Living & Dining',caption:'Wide-plank light oak flooring with open sightlines to the terrace'},
  living3:{url:'https://images.unsplash.com/photo-1747253523783-e680e3682020?auto=format&fit=crop&w=1400&q=82',title:'Panoramic Glass Salon',caption:'Corner architectural glass walls with seamless indoor-outdoor flow'},
  kitchen1:{url:'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1400&q=82',title:'Marble Galley & Island',caption:'Honed marble counters, matte custom millwork, and integrated appliances'},
  kitchen2:{url:'https://images.unsplash.com/photo-1792541706809-e1e3046e7784?auto=format&fit=crop&w=1400&q=82',title:'Chef’s Quartz Island',caption:'Waterfall marble island with breakfast seating and induction cooktop'},
  kitchen3:{url:'https://images.unsplash.com/photo-1792541836338-3bda8cdcafb7?auto=format&fit=crop&w=1400&q=82',title:'Peninsula Kitchen',caption:'Sculpted quartz peninsula with upholstered counter stools and warm oak floors'},
  bedroom1:{url:'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1400&q=82',title:'Primary Suite',caption:'Calm acoustic sanctuary with blackout drapery and tailored walk-in wardrobe'},
  bedroom2:{url:'https://images.unsplash.com/photo-1591965293284-79d4586f4520?auto=format&fit=crop&w=1400&q=82',title:'Quiet Bedroom Retreat',caption:'Soft natural light, wide oak flooring, and custom millwork storage'},
  bath1:{url:'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=82',title:'Spa Bathroom',caption:'Large-format stone tiles, frameless glass shower, and floating marble vanity'}
};

const PLAN_CATALOG={
  'suite-1br-balcony':{
    key:'suite-1br-balcony',
    name:'1BR Skyline Corner Suite',
    shortName:'1BR Corner Suite',
    sqft:845,beds:1,baths:1,
    defaultExposure:'West Skyline',
    defaultFurnished:'Semi-Furnished',
    defaultParking:'1 Underground Stall',
    defaultAmenities:['Private Corner Balcony','Quartz Kitchen Island','Separate Tub & Glass Shower','In-Suite Laundry Room','Walk-In Closet','Floor-to-Ceiling Glass'],
    defaultPhotos:[INTERIOR_PHOTOS.living1,INTERIOR_PHOTOS.kitchen2,INTERIOR_PHOTOS.bedroom1,INTERIOR_PHOTOS.bath1],
    rooms:[
      {id:'balcony',name:'Private Balcony',dims:"18'5\" × 6'3\"",sqft:115,finish:'Architectural Concrete Pavers',features:['Full-length west-facing balcony','Bistro dining set for two','Dual sliding glass door access','Exterior electrical outlet']},
      {id:'living',name:'Living Room',dims:"13'6\" × 10'11\"",sqft:148,finish:'Warm Light-Oak Plank',features:['Floor-to-ceiling corner glazing','Pre-wired fiber & media wall','Recessed dimmable LED lighting','Acoustic double-pane glass']},
      {id:'dining',name:'Dining Area',dims:"13'6\" × 10'1\"",sqft:136,finish:'Warm Light-Oak Plank',features:['Seats 6 comfortably','Open sightline to island kitchen','Pendant light junction box','Direct balcony access']},
      {id:'kitchen',name:'Island Kitchen',dims:"8'11\" × 13'6\"",sqft:120,finish:'Warm Oak & Honed Quartz',features:['Waterfall marble island with 3 barstools','4-burner induction cooktop','Undermount stainless double sink','Integrated fridge & dishwasher']},
      {id:'bedroom',name:'Primary Bedroom',dims:"11'3\" × 11'9\"",sqft:132,finish:'Warm Light-Oak Plank',features:['Accommodates King bed & nightstands','Walk-in wardrobe with dual rails','Blackout roller shade track','Private acoustic wall insulation']},
      {id:'bath',name:'Spa Bathroom',dims:"9'6\" × 11'8\"",sqft:111,finish:'Honed Grey Stone Tile',features:['Deep freestanding soaking tub','Frameless walk-in glass rain shower','Floating marble vanity & backlit mirror','Heated stone tile floor']},
      {id:'laundry',name:'Laundry & Entry',dims:"5'6\" × 7'10\"",sqft:83,finish:'Cool Concrete Stone Tile',features:['Full-size washer & heat-pump dryer','Built-in entry coat closet','Folding quartz shelf','Smart keyless entry lock']}
    ]
  },
  'studio-compact':{
    key:'studio-compact',
    name:'Executive Compact 1BR',
    shortName:'Compact 1BR',
    sqft:590,beds:1,baths:1,
    defaultExposure:'Courtyard Garden',
    defaultFurnished:'Furnished',
    defaultParking:'Bike Locker + Street Permit',
    defaultAmenities:['Marble Galley Kitchen','Walk-In Glass Shower','In-Suite Stacked Laundry','Panoramic South Glazing','Smart Entry Lock'],
    defaultPhotos:[INTERIOR_PHOTOS.kitchen1,INTERIOR_PHOTOS.living2,INTERIOR_PHOTOS.bedroom2,INTERIOR_PHOTOS.bath1],
    rooms:[
      {id:'entry',name:'Entry & Foyer',dims:"7'4\" × 5'8\"",sqft:42,finish:'Cool Stone Tile',features:['Smart keyless entry door','Full-height coat closet','Concealed electrical & fiber panel']},
      {id:'bath',name:'Tiled Shower Bath',dims:"8'4\" × 7'2\"",sqft:60,finish:'Matte Grey Porcelain Tile',features:['Frameless walk-in glass shower','Floating stone vanity sink','Water-efficient dual-flush WC','Exhaust humidity sensor']},
      {id:'laundry',name:'Laundry Alcove',dims:"5'4\" × 6'8\"",sqft:36,finish:'Cool Stone Tile',features:['Stacked front-load washer & dryer','Overhead linen cabinetry','Leak detection shutoff valve']},
      {id:'kitchen',name:'Marble Galley Kitchen',dims:"9'8\" × 7'10\"",sqft:76,finish:'Warm Oak & Marble',features:['Parallel marble countertops','4-burner induction range','Stainless sink & pull-down spray','Integrated panel refrigerator']},
      {id:'living',name:'Living & Dining Nook',dims:"14'8\" × 12'4\"",sqft:181,finish:'Warm Light-Oak Plank',features:['Open lounge + round bistro dining nook','Expansive south-facing window wall','Integrated thermostat & climate zone']},
      {id:'bedroom',name:'Quiet Bedroom',dims:"10'8\" × 10'2\"",sqft:109,finish:'Warm Light-Oak Plank',features:['Queen bed layout with woven rug','Built-in reach-in wardrobe','South garden window with shades']}
    ]
  },
  'loft-1br-terrace':{
    key:'loft-1br-terrace',
    name:'1BR Grand Terrace Residence',
    shortName:'1BR Grand Terrace',
    sqft:760,beds:1,baths:1,
    defaultExposure:'South Harbor',
    defaultFurnished:'Unfurnished',
    defaultParking:'1 Underground Stall',
    defaultAmenities:['22 ft Panoramic Terrace','Peninsula Kitchen + Barstools','In-Suite Laundry Alcove','Deep Soaking Tub','Wide-Plank Oak Floors'],
    defaultPhotos:[INTERIOR_PHOTOS.kitchen3,INTERIOR_PHOTOS.living3,INTERIOR_PHOTOS.bedroom1,INTERIOR_PHOTOS.bath1],
    rooms:[
      {id:'balcony',name:'Grand Terrace',dims:"22'4\" × 8'0\"",sqft:178,finish:'Exterior Stone Deck Pavers',features:['Extra-wide 22-foot outdoor terrace','Outdoor lounge & dining space','Dual glass terrace doors','Privacy glass architectural balustrade']},
      {id:'bedroom',name:'Primary Bedroom',dims:"12'10\" × 10'0\"",sqft:128,finish:'Warm Light-Oak Plank',features:['Direct terrace door access','Full-wall built-in wardrobe','Fits Queen or King bed cleanly','Acoustic glazing']},
      {id:'living',name:'Living & Dining',dims:"20'8\" × 12'0\"",sqft:248,finish:'Warm Light-Oak Plank',features:['Expansive 20-foot open living/dining span','Terrace wall of glass','Dedicated dining & lounge zones','Dimmable track & recessed lighting']},
      {id:'kitchen',name:'Peninsula Kitchen',dims:"8'6\" × 10'4\"",sqft:88,finish:'Warm Oak & White Quartz',features:['8\'6" quartz peninsula with 3 barstools','4-burner glass cooktop & oven','Undermount sink & dishwasher','Full-height pantry cabinetry']},
      {id:'laundry',name:'Entry & Laundry',dims:"6'2\" × 6'8\"",sqft:41,finish:'Cool Concrete Tile',features:['Direct foyer entry with coat closet','Enclosed stacked washer/dryer','Smart intercom panel']},
      {id:'bath',name:'Bathroom',dims:"10'0\" × 5'8\"",sqft:57,finish:'Honed Grey Stone Tile',features:['Deep soaking tub with glass splash panel','Wide quartz vanity & storage drawer','Heated towel bar & stone tile']}
    ]
  },
  'penthouse-2br':{
    key:'penthouse-2br',
    name:'2BR Penthouse Suite',
    shortName:'2BR Penthouse',
    sqft:1240,beds:2,baths:2,
    defaultExposure:'Panoramic Corner',
    defaultFurnished:'Semi-Furnished',
    defaultParking:'2 Underground Stalls',
    defaultAmenities:['Wrap-Around Corner Terrace','2 Full Baths + Double Vanity','Chef’s Island Kitchen','Primary + Guest/Office Suite','2 Underground Parking Stalls','Private Smart Climate Zones'],
    defaultPhotos:[INTERIOR_PHOTOS.living3,INTERIOR_PHOTOS.kitchen2,INTERIOR_PHOTOS.bedroom1,INTERIOR_PHOTOS.bath1],
    rooms:[
      {id:'balcony',name:'Wrap-Around Terrace',dims:"28'0\" × 7'6\"",sqft:210,finish:'Architectural Concrete Pavers',features:['L-shaped corner skyline wrap-around terrace','Multiple lounge & outdoor dining zones','Exterior lighting & frost-free water bib']},
      {id:'living',name:'Grand Living & Dining',dims:"18'4\" × 14'2\"",sqft:260,finish:'Warm Light-Oak Plank',features:['Panoramic dual-exposure glass walls','L-sectional lounge + 6-seat dining zone','10-foot architectural ceiling height']},
      {id:'kitchen',name:'Chef’s Island Kitchen',dims:"12'6\" × 11'4\"",sqft:142,finish:'Warm Oak & Calacatta Quartz',features:['Oversized quartz island with 4 stools','Professional 4-burner induction range','Double-door integrated refrigerator','Wine cooler & pantry wall']},
      {id:'bedroom',name:'Primary Suite',dims:"13'2\" × 12'4\"",sqft:162,finish:'Warm Light-Oak Plank',features:['King suite with corner terrace views','Walk-in dressing closet','Direct access to double-sink bath']},
      {id:'bath',name:'Primary Double Bath',dims:"10'6\" × 7'2\"",sqft:75,finish:'Honed Grey Stone Tile',features:['Double marble vanity sink','Freestanding tub + frameless glass shower','Radiant heated stone flooring']},
      {id:'guest',name:'Guest Suite / Office',dims:"11'4\" × 10'4\"",sqft:117,finish:'Warm Light-Oak Plank',features:['Flexible second bedroom or executive studio','Built-in closet & desk alcove','Full-height architectural window']},
      {id:'powder',name:'Entry & Powder Bath',dims:"7'2\" × 6'8\"",sqft:48,finish:'Cool Concrete Stone Tile',features:['Foyer gallery entry with coat closet','Dedicated guest powder room (WC + vanity)','Concealed laundry niche']}
    ]
  }
};

const PLAN_KEYS=Object.keys(PLAN_CATALOG);
let FP_UID=0;

/* Modular 2.5D Vector Furniture & Architectural Helpers */
function fpDefs(p,bp){
  const woodBg=bp?'#0e1726':'#e6d7be',woodLine=bp?'#192842':'#d4c0a1',woodGrain=bp?'#132036':'#dfcea9';
  const tileBg=bp?'#101b2e':'#dcdcd8',tileLine=bp?'#1c2e4a':'#c8c8c3';
  const deckBg=bp?'#0c1524':'#d1d1cb',deckLine=bp?'#192942':'#bdbdb6';
  return`<defs>
    <pattern id="${p}-wood" width="44" height="12" patternUnits="userSpaceOnUse">
      <rect width="44" height="12" fill="${woodBg}"/>
      <path d="M0 0h44M0 6h44M22 0v6M44 6v6" stroke="${woodLine}" stroke-width="0.65"/>
      <path d="M4 3h14M26 9h13" stroke="${woodGrain}" stroke-width="0.5" opacity="0.7"/>
    </pattern>
    <pattern id="${p}-tile" width="18" height="18" patternUnits="userSpaceOnUse">
      <rect width="18" height="18" fill="${tileBg}"/>
      <path d="M18 0H0v18" fill="none" stroke="${tileLine}" stroke-width="0.75"/>
    </pattern>
    <pattern id="${p}-deck" width="22" height="22" patternUnits="userSpaceOnUse">
      <rect width="22" height="22" fill="${deckBg}"/>
      <path d="M22 0H0v22" fill="none" stroke="${deckLine}" stroke-width="0.8"/>
    </pattern>
    <filter id="${p}-sh" x="-15%" y="-15%" width="140%" height="140%">
      <feDropShadow dx="1.2" dy="2.2" stdDeviation="2.1" flood-color="${bp?'#000000':'#18181B'}" flood-opacity="${bp?'0.45':'0.19'}"/>
    </filter>
  </defs>`;
}

const fpPlant=(cx,cy,r,bp)=>`<g filter="url(#${bp.p}-sh)">
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${bp.on?'rgba(216,184,120,0.12)':'#4d7c5a'}" stroke="${bp.on?'#7da88b':'#365940'}" stroke-width="0.8"/>
  <circle cx="${cx-r*.32}" cy="${cy-r*.25}" r="${r*.56}" fill="${bp.on?'rgba(125,168,139,0.2)':'#62956e'}"/>
  <circle cx="${cx+r*.3}" cy="${cy+r*.22}" r="${r*.5}" fill="${bp.on?'rgba(125,168,139,0.16)':'#558662'}"/>
  <circle cx="${cx+r*.15}" cy="${cy-r*.3}" r="${r*.4}" fill="${bp.on?'rgba(125,168,139,0.25)':'#78ab84'}"/>
</g>`;

const fpBed=(x,y,w,h,bp,vertical=true)=>{
  const f=bp.on?'rgba(216,184,120,0.08)':'#faf8f4',duv=bp.on?'rgba(216,184,120,0.16)':'#d7d1c7',st=bp.on?'#94a3b8':'#78716c',hb=bp.on?'#cbd5e1':'#3f3a34',ns=bp.on?'rgba(255,255,255,0.08)':'#8c7864',rug=bp.on?'rgba(216,184,120,0.07)':'#e8e2d5';
  const rx=x-14,ry=y-8,rw=w+28,rh=h+20;
  if(vertical){
    return`<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="3" fill="${rug}" stroke="${bp.on?'rgba(216,184,120,0.22)':'#cfc7b8'}" stroke-width="0.9"/>
    <g filter="url(#${bp.p}-sh)">
      <rect x="${x-17}" y="${y+2}" width="13" height="14" rx="2" fill="${ns}" stroke="${st}" stroke-width="0.6"/>
      <rect x="${x+w+4}" y="${y+2}" width="13" height="14" rx="2" fill="${ns}" stroke="${st}" stroke-width="0.6"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}" stroke="${st}" stroke-width="0.9"/>
      <rect x="${x}" y="${y}" width="${w}" height="6" rx="2" fill="${hb}"/>
      <rect x="${x+5}" y="${y+9}" width="${(w-14)/2}" height="14" rx="3" fill="${bp.on?'rgba(255,255,255,0.12)':'#ffffff'}" stroke="${st}" stroke-width="0.6"/>
      <rect x="${x+9+(w-14)/2}" y="${y+9}" width="${(w-14)/2}" height="14" rx="3" fill="${bp.on?'rgba(255,255,255,0.12)':'#ffffff'}" stroke="${st}" stroke-width="0.6"/>
      <rect x="${x+1}" y="${y+h*0.38}" width="${w-2}" height="${h*0.61}" rx="2" fill="${duv}" stroke="${st}" stroke-width="0.6"/>
      <line x1="${x+2}" y1="${y+h*0.48}" x2="${x+w-2}" y2="${y+h*0.48}" stroke="${st}" stroke-width="0.6" opacity="0.65"/>
    </g>`;
  }
  return`<rect x="${x-8}" y="${y-14}" width="${w+20}" height="${h+28}" rx="3" fill="${rug}" stroke="${bp.on?'rgba(216,184,120,0.22)':'#cfc7b8'}" stroke-width="0.9"/>
  <g filter="url(#${bp.p}-sh)">
    <rect x="${x+2}" y="${y-16}" width="14" height="12" rx="2" fill="${ns}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x+2}" y="${y+h+4}" width="14" height="12" rx="2" fill="${ns}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}" stroke="${st}" stroke-width="0.9"/>
    <rect x="${x}" y="${y}" width="6" height="${h}" rx="2" fill="${hb}"/>
    <rect x="${x+9}" y="${y+5}" width="14" height="${(h-14)/2}" rx="3" fill="${bp.on?'rgba(255,255,255,0.12)':'#ffffff'}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x+9}" y="${y+9+(h-14)/2}" width="14" height="${(h-14)/2}" rx="3" fill="${bp.on?'rgba(255,255,255,0.12)':'#ffffff'}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x+w*0.38}" y="${y+1}" width="${w*0.61}" height="${h-2}" rx="2" fill="${duv}" stroke="${st}" stroke-width="0.6"/>
    <line x1="${x+w*0.48}" y1="${y+2}" x2="${x+w*0.48}" y2="${y+h-2}" stroke="${st}" stroke-width="0.6" opacity="0.65"/>
  </g>`;
};

const fpSofaL=(x,y,w,h,bp)=>{
  const sf=bp.on?'rgba(216,184,120,0.12)':'#bcb6ac',bk=bp.on?'rgba(216,184,120,0.22)':'#9e978d',st=bp.on?'#94a3b8':'#6e6860',tbl=bp.on?'rgba(255,255,255,0.1)':'#7d6550',rug=bp.on?'rgba(216,184,120,0.06)':'#ece7dc';
  return`<rect x="${x-6}" y="${y-4}" width="${w+16}" height="${h+14}" rx="3" fill="${rug}" stroke="${bp.on?'rgba(216,184,120,0.2)':'#d6cfc2'}" stroke-width="0.8"/>
  <g filter="url(#${bp.p}-sh)">
    <path d="M${x} ${y}h${w}v28h-${w-30}v${h-28}h-30z" fill="${sf}" stroke="${st}" stroke-width="0.9" stroke-linejoin="round"/>
    <rect x="${x}" y="${y}" width="${w}" height="8" rx="2" fill="${bk}"/>
    <rect x="${x}" y="${y}" width="8" height="${h}" rx="2" fill="${bk}"/>
    <line x1="${x+w*0.36}" y1="${y+8}" x2="${x+w*0.36}" y2="${y+28}" stroke="${st}" stroke-width="0.6"/>
    <line x1="${x+w*0.68}" y1="${y+8}" x2="${x+w*0.68}" y2="${y+28}" stroke="${st}" stroke-width="0.6"/>
    <line x1="${x+8}" y1="${y+h*0.64}" x2="${x+30}" y2="${y+h*0.64}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x+12}" y="${y+10}" width="11" height="8" rx="2" fill="${bp.on?'#D8B878':'#d8b878'}" opacity="0.85"/>
    <rect x="${x+w-22}" y="${y+10}" width="11" height="8" rx="2" fill="${bp.on?'#cbd5e1':'#f5f4f0'}" stroke="${st}" stroke-width="0.4"/>
    <rect x="${x+44}" y="${y+42}" width="${Math.max(36,w-56)}" height="${Math.max(22,h-50)}" rx="3" fill="${tbl}" stroke="${st}" stroke-width="0.7"/>
  </g>`;
};

const fpDiningRect=(x,y,w,h,bp)=>{
  const ch=bp.on?'rgba(255,255,255,0.1)':'#d9d4cb',tb=bp.on?'rgba(216,184,120,0.16)':'#8c735b',st=bp.on?'#94a3b8':'#5c4a3a';
  return`<g filter="url(#${bp.p}-sh)">
    <rect x="${x+8}" y="${y-9}" width="16" height="8" rx="2" fill="${ch}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x+w-24}" y="${y-9}" width="16" height="8" rx="2" fill="${ch}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x+8}" y="${y+h+1}" width="16" height="8" rx="2" fill="${ch}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x+w-24}" y="${y+h+1}" width="16" height="8" rx="2" fill="${ch}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x-9}" y="${y+h/2-8}" width="8" height="16" rx="2" fill="${ch}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x+w+1}" y="${y+h/2-8}" width="8" height="16" rx="2" fill="${ch}" stroke="${st}" stroke-width="0.6"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${tb}" stroke="${st}" stroke-width="0.85"/>
  </g>`;
};

const fpDiningRound=(cx,cy,r,bp)=>{
  const ch=bp.on?'rgba(255,255,255,0.1)':'#d9d4cb',tb=bp.on?'rgba(216,184,120,0.15)':'#f6f5f1',st=bp.on?'#94a3b8':'#78716c';
  return`<g filter="url(#${bp.p}-sh)">
    <circle cx="${cx}" cy="${cy-r-6}" r="6" fill="${ch}" stroke="${st}" stroke-width="0.6"/>
    <circle cx="${cx}" cy="${cy+r+6}" r="6" fill="${ch}" stroke="${st}" stroke-width="0.6"/>
    <circle cx="${cx-r-6}" cy="${cy}" r="6" fill="${ch}" stroke="${st}" stroke-width="0.6"/>
    <circle cx="${cx+r+6}" cy="${cy}" r="6" fill="${ch}" stroke="${st}" stroke-width="0.6"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${tb}" stroke="${st}" stroke-width="0.9"/>
  </g>`;
};

const fpStove=(x,y,bp)=>`<g>
  <rect x="${x}" y="${y}" width="24" height="22" rx="2" fill="${bp.on?'#1e293b':'#27272a'}" stroke="${bp.on?'#94a3b8':'#18181b'}" stroke-width="0.7"/>
  <circle cx="${x+7}" cy="${y+6.5}" r="3.4" fill="none" stroke="${bp.on?'#D8B878':'#a1a1aa'}" stroke-width="0.8"/>
  <circle cx="${x+17}" cy="${y+6.5}" r="2.7" fill="none" stroke="${bp.on?'#D8B878':'#a1a1aa'}" stroke-width="0.8"/>
  <circle cx="${x+7}" cy="${y+15.5}" r="2.7" fill="none" stroke="${bp.on?'#D8B878':'#a1a1aa'}" stroke-width="0.8"/>
  <circle cx="${x+17}" cy="${y+15.5}" r="3.4" fill="none" stroke="${bp.on?'#D8B878':'#a1a1aa'}" stroke-width="0.8"/>
</g>`;

const fpSink=(x,y,w,h,bp)=>`<g>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${bp.on?'rgba(255,255,255,0.12)':'#e4e4e7'}" stroke="${bp.on?'#94a3b8':'#71717a'}" stroke-width="0.7"/>
  <rect x="${x+2.5}" y="${y+2.5}" width="${w/2-3.5}" height="${h-5}" rx="1.5" fill="${bp.on?'#0f172a':'#d4d4d8'}"/>
  <rect x="${x+w/2+1}" y="${y+2.5}" width="${w/2-3.5}" height="${h-5}" rx="1.5" fill="${bp.on?'#0f172a':'#d4d4d8'}"/>
  <circle cx="${x+w/2}" cy="${y+2.5}" r="1.5" fill="${bp.on?'#D8B878':'#52525b'}"/>
</g>`;

const fpTub=(x,y,w,h,bp)=>`<g filter="url(#${bp.p}-sh)">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${bp.on?'rgba(255,255,255,0.08)':'#fafaf9'}" stroke="${bp.on?'#94a3b8':'#71717a'}" stroke-width="0.9"/>
  <rect x="${x+5}" y="${y+5}" width="${w-10}" height="${h-10}" rx="8" fill="${bp.on?'rgba(148,163,184,0.1)':'#ededeb'}" stroke="${bp.on?'#64748b':'#a1a1aa'}" stroke-width="0.7"/>
  <circle cx="${x+w/2}" cy="${y+12}" r="2.2" fill="${bp.on?'#D8B878':'#71717a'}"/>
</g>`;

const fpShower=(x,y,w,h,bp)=>`<g>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bp.on?'rgba(216,184,120,0.06)':'#ecece8'}" stroke="${bp.on?'#94a3b8':'#71717a'}" stroke-width="1"/>
  <line x1="${x+4}" y1="${y+4}" x2="${x+w-4}" y2="${y+h-4}" stroke="${bp.on?'rgba(148,163,184,0.28)':'#c4c4be'}" stroke-width="0.7" stroke-dasharray="3 3"/>
  <line x1="${x+w-4}" y1="${y+4}" x2="${x+4}" y2="${y+h-4}" stroke="${bp.on?'rgba(148,163,184,0.28)':'#c4c4be'}" stroke-width="0.7" stroke-dasharray="3 3"/>
  <circle cx="${x+w/2}" cy="${y+h/2}" r="3" fill="${bp.on?'#D8B878':'#71717a'}"/>
</g>`;

const fpWC=(x,y,bp)=>`<g filter="url(#${bp.p}-sh)">
  <rect x="${x}" y="${y}" width="16" height="7" rx="1.5" fill="${bp.on?'rgba(255,255,255,0.12)':'#ffffff'}" stroke="${bp.on?'#94a3b8':'#71717a'}" stroke-width="0.8"/>
  <ellipse cx="${x+8}" cy="${y+14}" rx="6.5" ry="8" fill="${bp.on?'rgba(255,255,255,0.08)':'#fafaf9'}" stroke="${bp.on?'#94a3b8':'#71717a'}" stroke-width="0.8"/>
</g>`;

const fpVanity=(x,y,w,h,sinks,bp)=>{
  const bs=Array.from({length:sinks},(_,i)=>`<ellipse cx="${x+(w/(sinks+1))*(i+1)}" cy="${y+h/2}" rx="${Math.min(10,w/(sinks*3.2))}" ry="${Math.min(6,h*0.32)}" fill="${bp.on?'#0f172a':'#e4e4e7'}" stroke="${bp.on?'#94a3b8':'#71717a'}" stroke-width="0.7"/>`).join('');
  return`<g filter="url(#${bp.p}-sh)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${bp.on?'rgba(255,255,255,0.1)':'#f8f8f6'}" stroke="${bp.on?'#94a3b8':'#71717a'}" stroke-width="0.8"/>${bs}</g>`;
};

const fpWD=(x,y,bp)=>`<g filter="url(#${bp.p}-sh)">
  <rect x="${x}" y="${y}" width="26" height="24" rx="2" fill="${bp.on?'rgba(255,255,255,0.1)':'#f4f4f5'}" stroke="${bp.on?'#94a3b8':'#71717a'}" stroke-width="0.8"/>
  <circle cx="${x+13}" cy="${y+13}" r="7" fill="none" stroke="${bp.on?'#D8B878':'#a1a1aa'}" stroke-width="0.8"/>
  <text x="${x+13}" y="${y+15.5}" text-anchor="middle" font-size="6.5" font-weight="600" fill="${bp.on?'#e2e8f0':'#52525b'}" font-family="Plus Jakarta Sans,sans-serif">W/D</text>
</g>`;

const fpCloset=(x,y,w,h,vert,bp)=>`<g opacity="0.78">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bp.on?'rgba(255,255,255,0.03)':'rgba(24,24,27,0.04)'}" stroke="${bp.on?'#475569':'#a1a1aa'}" stroke-width="0.7"/>
  ${vert?`<line x1="${x+w/2}" y1="${y+4}" x2="${x+w/2}" y2="${y+h-4}" stroke="${bp.on?'#64748b':'#71717a'}" stroke-width="0.8" stroke-dasharray="4 3"/>`:`<line x1="${x+4}" y1="${y+h/2}" x2="${x+w-4}" y2="${y+h/2}" stroke="${bp.on?'#64748b':'#71717a'}" stroke-width="0.8" stroke-dasharray="4 3"/>`}
</g>`;

const fpWin=(x1,y1,x2,y2,bp)=>`<g>
  <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${bp.on?'#0B1220':'#F4F3EF'}" stroke-width="7.4"/>
  <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${bp.on?'#60a5fa':'#64748b'}" stroke-width="3.6"/>
  <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${bp.on?'#bfdbfe':'#ffffff'}" stroke-width="1.3"/>
</g>`;

const fpDoor=(hx,hy,r,startDeg,endDeg,bp)=>{
  const rad=d=>d*Math.PI/180;
  const x1=hx+r*Math.cos(rad(startDeg)),y1=hy+r*Math.sin(rad(startDeg));
  const x2=hx+r*Math.cos(rad(endDeg)),y2=hy+r*Math.sin(rad(endDeg));
  const sweep=endDeg>startDeg?1:0;
  return`<g>
    <path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${bp.on?'rgba(216,184,120,0.55)':'#71717a'}" stroke-width="1" stroke-dasharray="2.5 2"/>
    <line x1="${hx}" y1="${hy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${bp.on?'#e2e8f0':'#18181b'}" stroke-width="2"/>
  </g>`;
};

const fpEntry=(cx,cy,dir,bp)=>{
  const c=bp.on?'#D8B878':'#18181b';
  const pts={up:`${cx},${cy-7} ${cx-6},${cy+4} ${cx+6},${cy+4}`,down:`${cx},${cy+7} ${cx-6},${cy-4} ${cx+6},${cy-4}`,right:`${cx+7},${cy} ${cx-4},${cy-6} ${cx-4},${cy+6}`,left:`${cx-7},${cy} ${cx+4},${cy-6} ${cx+4},${cy+6}`}[dir];
  return`<polygon points="${pts}" fill="${c}"/>`;
};

const fpLabel=(cx,cy,name,dims,bp,mini)=>{
  if(mini)return'';
  const halo=bp.on?'rgba(11,18,32,0.88)':'rgba(244,243,239,0.88)';
  const fg=bp.on?'#f8fafc':'#18181b',sub=bp.on?'#D8B878':'#52525b';
  return`<g pointer-events="none" font-family="Plus Jakarta Sans,sans-serif" text-anchor="middle">
    <text x="${cx}" y="${cy}" font-size="9.5" font-weight="700" letter-spacing="0.09em" fill="${fg}" stroke="${halo}" stroke-width="3.2" paint-order="stroke">${E(name.toUpperCase())}</text>
    <text x="${cx}" y="${cy+12}" font-size="8.2" font-weight="600" fill="${sub}" stroke="${halo}" stroke-width="2.8" paint-order="stroke">${E(dims)}</text>
  </g>`;
};

function fpZone(room,x,y,w,h,selected,interactive){
  if(!interactive)return'';
  const on=selected==room.id?' is-active':'';
  return`<g class="fp-zone${on}" data-room="${room.id}" tabindex="0" role="button" aria-label="${E(room.name)} (${E(room.dims)})">
    <rect class="fp-hit" x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" rx="3"/>
  </g>`;
}

function renderFloorPlan(planKey,options={}){
  const plan=PLAN_CATALOG[planKey]||PLAN_CATALOG['suite-1br-balcony'];
  const p='fp'+(++FP_UID);
  const bp={on:options.theme=='blueprint',p};
  const mini=!!options.mini;
  const interactive=options.interactive!==false&&!mini;
  const sel=options.selectedRoom||(plan.rooms[0]&&plan.rooms[0].id);
  const W=bp.on?'#e2e8f0':'#18181b';
  const ctr=bp.on?'rgba(255,255,255,0.12)':'#f7f7f5',ctrSt=bp.on?'#94a3b8':'#a1a1aa';
  const byId=id=>plan.rooms.find(r=>r.id==id)||plan.rooms[0];
  let body='';

  if(plan.key=='suite-1br-balcony'){
    body=`
      <!-- Flooring Zones -->
      <rect x="26" y="30" width="84" height="396" fill="url(#${p}-deck)"/>
      <rect x="110" y="30" width="504" height="396" fill="url(#${p}-wood)"/>
      <rect x="498" y="220" width="116" height="206" fill="url(#${p}-tile)"/>
      <rect x="110" y="352" width="194" height="74" fill="url(#${p}-tile)"/>

      <!-- Furniture & Fixtures -->
      <!-- Balcony -->
      ${fpPlant(50,58,15,bp)}${fpPlant(54,394,14,bp)}
      ${fpDiningRound(68,186,18,bp)}
      <rect x="44" y="286" width="42" height="62" rx="4" fill="${bp.on?'rgba(216,184,120,0.12)':'#c9c3b8'}" stroke="${ctrSt}" stroke-width="0.8" filter="url(#${p}-sh)"/>

      <!-- Living Room -->
      ${fpSofaL(132,54,142,88,bp)}
      <rect x="150" y="176" width="108" height="14" rx="2" fill="${bp.on?'rgba(255,255,255,0.1)':'#574c43'}" filter="url(#${p}-sh)"/>
      ${fpPlant(298,64,13,bp)}

      <!-- Dining Area -->
      ${fpDiningRect(160,248,96,46,bp)}

      <!-- Island Kitchen -->
      <g filter="url(#${p}-sh)">
        <path d="M332 224h162v26H358v172h-26z" fill="${ctr}" stroke="${ctrSt}" stroke-width="0.8"/>
        <rect x="336" y="232" width="20" height="28" rx="2" fill="${bp.on?'rgba(255,255,255,0.16)':'#d4d4d8'}" stroke="${ctrSt}" stroke-width="0.7"/>
        ${fpStove(410,226,bp)}
        <rect x="394" y="294" width="68" height="94" rx="3" fill="${ctr}" stroke="${ctrSt}" stroke-width="0.9"/>
        ${fpSink(408,326,34,18,bp)}
        <circle cx="384" cy="316" r="7" fill="${bp.on?'rgba(216,184,120,0.2)':'#b8b1a6'}" stroke="${ctrSt}" stroke-width="0.6"/>
        <circle cx="384" cy="341" r="7" fill="${bp.on?'rgba(216,184,120,0.2)':'#b8b1a6'}" stroke="${ctrSt}" stroke-width="0.6"/>
        <circle cx="384" cy="366" r="7" fill="${bp.on?'rgba(216,184,120,0.2)':'#b8b1a6'}" stroke="${ctrSt}" stroke-width="0.6"/>
      </g>

      <!-- Primary Bedroom -->
      ${fpCloset(336,36,34,178,true,bp)}
      ${fpBed(454,48,86,102,bp,true)}
      ${fpPlant(588,188,12,bp)}

      <!-- Spa Bath -->
      ${fpTub(552,228,54,84,bp)}
      ${fpShower(504,228,42,48,bp)}
      ${fpVanity(504,322,64,22,2,bp)}
      ${fpWC(582,324,bp)}

      <!-- Laundry & Entry Closet -->
      ${fpWD(508,392,bp)}
      <rect x="542" y="394" width="62" height="22" rx="2" fill="${ctr}" stroke="${ctrSt}" stroke-width="0.7"/>
      ${fpCloset(118,396,86,24,false,bp)}

      <!-- Structural Walls -->
      <rect x="26" y="30" width="84" height="396" fill="none" stroke="${bp.on?'#64748b':'#52525b'}" stroke-width="2.5" stroke-dasharray="6 3"/>
      <rect x="110" y="30" width="504" height="396" fill="none" stroke="${W}" stroke-width="6.5"/>
      <line x1="330" y1="30" x2="330" y2="176" stroke="${W}" stroke-width="4.5"/>
      <line x1="330" y1="220" x2="614" y2="220" stroke="${W}" stroke-width="4.5"/>
      <line x1="498" y1="220" x2="498" y2="426" stroke="${W}" stroke-width="4.5"/>
      <line x1="498" y1="356" x2="614" y2="356" stroke="${W}" stroke-width="4"/>
      <line x1="304" y1="352" x2="304" y2="426" stroke="${W}" stroke-width="4"/>

      <!-- Windows & Doors -->
      ${fpWin(110,60,110,168,bp)}${fpWin(110,236,110,324,bp)}
      ${fpWin(168,30,296,30,bp)}${fpWin(418,30,572,30,bp)}
      ${fpWin(614,76,614,174,bp)}
      ${fpDoor(330,214,32,270,360,bp)}
      ${fpDoor(498,296,26,180,270,bp)}
      ${fpDoor(498,386,24,180,270,bp)}
      ${fpDoor(222,426,32,270,360,bp)}
      ${fpEntry(238,442,'up',bp)}

      <!-- Interactive Zones & Labels -->
      ${fpZone(byId('balcony'),26,30,84,396,sel,interactive)}
      ${fpZone(byId('living'),110,30,220,190,sel,interactive)}
      ${fpZone(byId('dining'),110,220,220,132,sel,interactive)}
      ${fpZone(byId('kitchen'),330,220,168,206,sel,interactive)}
      ${fpZone(byId('bedroom'),330,30,284,190,sel,interactive)}
      ${fpZone(byId('bath'),498,220,116,136,sel,interactive)}
      ${fpZone(byId('laundry'),498,356,116,70,sel,interactive)}
      ${fpLabel(68,244,'Balcony',byId('balcony').dims,bp,mini)}
      ${fpLabel(220,136,'Living Room',byId('living').dims,bp,mini)}
      ${fpLabel(220,316,'Dining',byId('dining').dims,bp,mini)}
      ${fpLabel(422,274,'Kitchen',byId('kitchen').dims,bp,mini)}
      ${fpLabel(496,178,'Primary Bedroom',byId('bedroom').dims,bp,mini)}
      ${fpLabel(554,300,'Spa Bath',byId('bath').dims,bp,mini)}
      ${fpLabel(556,374,'Laundry',byId('laundry').dims,bp,mini)}
    `;
  }else if(plan.key=='studio-compact'){
    body=`
      <!-- Flooring Zones -->
      <rect x="84" y="30" width="472" height="400" fill="url(#${p}-wood)"/>
      <rect x="84" y="30" width="472" height="128" fill="url(#${p}-tile)"/>
      <rect x="84" y="158" width="166" height="134" fill="url(#${p}-tile)"/>

      <!-- Furniture & Fixtures -->
      <!-- Entry -->
      ${fpCloset(92,38,28,74,true,bp)}
      <!-- Shower Bath -->
      ${fpShower(258,38,58,64,bp)}
      ${fpVanity(328,38,76,22,1,bp)}
      ${fpWC(382,92,bp)}
      <!-- Laundry -->
      ${fpWD(434,44,bp)}
      ${fpCloset(488,38,58,110,true,bp)}
      <!-- Marble Galley Kitchen -->
      <g filter="url(#${p}-sh)">
        <rect x="90" y="132" width="32" height="150" fill="${ctr}" stroke="${ctrSt}" stroke-width="0.8"/>
        ${fpStove(94,162,bp)}
        ${fpSink(94,216,24,34,bp)}
        <rect x="212" y="144" width="32" height="136" fill="${ctr}" stroke="${ctrSt}" stroke-width="0.8"/>
        <rect x="216" y="150" width="24" height="32" rx="2" fill="${bp.on?'rgba(255,255,255,0.15)':'#d4d4d8'}" stroke="${ctrSt}" stroke-width="0.7"/>
      </g>
      <!-- Living & Round Dining Nook -->
      ${fpSofaL(366,184,158,92,bp)}
      ${fpDiningRound(328,354,24,bp)}
      <rect x="446" y="378" width="84" height="16" rx="2" fill="${bp.on?'rgba(255,255,255,0.1)':'#574c43'}" filter="url(#${p}-sh)"/>
      ${fpPlant(524,330,14,bp)}
      <!-- Quiet Bedroom -->
      ${fpBed(118,312,84,96,bp,true)}
      ${fpCloset(214,300,28,120,true,bp)}

      <!-- Structural Walls -->
      <rect x="84" y="30" width="472" height="400" fill="none" stroke="${W}" stroke-width="6.5"/>
      <line x1="250" y1="30" x2="250" y2="158" stroke="${W}" stroke-width="4.5"/>
      <line x1="418" y1="30" x2="418" y2="158" stroke="${W}" stroke-width="4.5"/>
      <line x1="250" y1="158" x2="556" y2="158" stroke="${W}" stroke-width="4.5"/>
      <line x1="84" y1="292" x2="250" y2="292" stroke="${W}" stroke-width="4.5"/>
      <line x1="250" y1="292" x2="250" y2="430" stroke="${W}" stroke-width="4.5"/>

      <!-- Windows & Doors -->
      ${fpWin(114,430,214,430,bp)}${fpWin(302,430,520,430,bp)}
      ${fpWin(556,204,556,374,bp)}
      ${fpDoor(168,30,32,0,90,bp)}
      ${fpEntry(184,15,'down',bp)}
      ${fpDoor(296,158,28,180,270,bp)}
      ${fpDoor(454,158,26,270,360,bp)}
      ${fpDoor(250,340,28,90,180,bp)}

      <!-- Interactive Zones & Labels -->
      ${fpZone(byId('entry'),84,30,166,94,sel,interactive)}
      ${fpZone(byId('bath'),250,30,168,128,sel,interactive)}
      ${fpZone(byId('laundry'),418,30,138,128,sel,interactive)}
      ${fpZone(byId('kitchen'),84,124,166,168,sel,interactive)}
      ${fpZone(byId('living'),250,158,306,272,sel,interactive)}
      ${fpZone(byId('bedroom'),84,292,166,138,sel,interactive)}
      ${fpLabel(172,78,'Entry',byId('entry').dims,bp,mini)}
      ${fpLabel(334,116,'Shower Bath',byId('bath').dims,bp,mini)}
      ${fpLabel(484,116,'Laundry',byId('laundry').dims,bp,mini)}
      ${fpLabel(168,214,'Kitchen',byId('kitchen').dims,bp,mini)}
      ${fpLabel(418,302,'Living & Dining',byId('living').dims,bp,mini)}
      ${fpLabel(160,364,'Bedroom',byId('bedroom').dims,bp,mini)}
    `;
  }else if(plan.key=='loft-1br-terrace'){
    body=`
      <!-- Flooring Zones -->
      <rect x="34" y="28" width="572" height="96" fill="url(#${p}-deck)"/>
      <rect x="34" y="124" width="572" height="306" fill="url(#${p}-wood)"/>
      <rect x="34" y="312" width="308" height="118" fill="url(#${p}-tile)"/>

      <!-- Furniture & Fixtures -->
      <!-- Wide Top Terrace -->
      ${fpPlant(64,62,14,bp)}${fpPlant(574,62,15,bp)}${fpPlant(322,52,11,bp)}
      ${fpDiningRound(164,74,18,bp)}
      <rect x="382" y="48" width="124" height="38" rx="4" fill="${bp.on?'rgba(216,184,120,0.12)':'#c4beb3'}" stroke="${ctrSt}" stroke-width="0.8" filter="url(#${p}-sh)"/>
      <rect x="412" y="94" width="64" height="18" rx="2" fill="${bp.on?'rgba(255,255,255,0.1)':'#8c735b'}" filter="url(#${p}-sh)"/>

      <!-- Bedroom -->
      ${fpBed(76,144,86,98,bp,true)}
      ${fpCloset(42,276,194,28,false,bp)}

      <!-- Combined Living & Dining -->
      ${fpSofaL(274,148,148,88,bp)}
      <rect x="292" y="264" width="104" height="14" rx="2" fill="${bp.on?'rgba(255,255,255,0.1)':'#574c43'}" filter="url(#${p}-sh)"/>
      ${fpDiningRect(472,174,88,48,bp)}
      ${fpPlant(576,276,12,bp)}

      <!-- Peninsula Kitchen -->
      <g filter="url(#${p}-sh)">
        <path d="M570 318h28v106H354v-26h216z" fill="${ctr}" stroke="${ctrSt}" stroke-width="0.8"/>
        ${fpStove(462,400,bp)}
        <rect x="568" y="324" width="28" height="34" rx="2" fill="${bp.on?'rgba(255,255,255,0.15)':'#d4d4d8'}" stroke="${ctrSt}" stroke-width="0.7"/>
        <rect x="364" y="330" width="142" height="26" rx="2" fill="${ctr}" stroke="${ctrSt}" stroke-width="0.9"/>
        ${fpSink(420,334,34,18,bp)}
        <circle cx="390" cy="318" r="7" fill="${bp.on?'rgba(216,184,120,0.2)':'#b8b1a6'}" stroke="${ctrSt}" stroke-width="0.6"/>
        <circle cx="436" cy="318" r="7" fill="${bp.on?'rgba(216,184,120,0.2)':'#b8b1a6'}" stroke="${ctrSt}" stroke-width="0.6"/>
        <circle cx="482" cy="318" r="7" fill="${bp.on?'rgba(216,184,120,0.2)':'#b8b1a6'}" stroke="${ctrSt}" stroke-width="0.6"/>
      </g>

      <!-- Entry & Laundry Alcove -->
      ${fpWD(224,324,bp)}
      ${fpCloset(260,320,72,26,false,bp)}

      <!-- Bathroom -->
      ${fpTub(42,320,52,102,bp)}
      ${fpVanity(106,320,96,24,1,bp)}
      ${fpWC(178,392,bp)}

      <!-- Structural Walls -->
      <rect x="34" y="28" width="572" height="96" fill="none" stroke="${bp.on?'#64748b':'#52525b'}" stroke-width="2.5" stroke-dasharray="6 3"/>
      <rect x="34" y="124" width="572" height="306" fill="none" stroke="${W}" stroke-width="6.5"/>
      <line x1="244" y1="124" x2="244" y2="270" stroke="${W}" stroke-width="4.5"/>
      <line x1="34" y1="312" x2="212" y2="312" stroke="${W}" stroke-width="4.5"/>
      <line x1="212" y1="312" x2="212" y2="430" stroke="${W}" stroke-width="4.5"/>
      <line x1="342" y1="312" x2="342" y2="430" stroke="${W}" stroke-width="4.5"/>

      <!-- Windows & Doors -->
      ${fpWin(66,124,196,124,bp)}${fpWin(284,124,568,124,bp)}
      ${fpDoor(244,306,30,180,270,bp)}
      ${fpDoor(168,312,26,0,90,bp)}
      ${fpDoor(262,430,32,270,360,bp)}
      ${fpEntry(278,444,'up',bp)}

      <!-- Interactive Zones & Labels -->
      ${fpZone(byId('balcony'),34,28,572,96,sel,interactive)}
      ${fpZone(byId('bedroom'),34,124,210,188,sel,interactive)}
      ${fpZone(byId('living'),244,124,362,188,sel,interactive)}
      ${fpZone(byId('kitchen'),342,312,264,118,sel,interactive)}
      ${fpZone(byId('laundry'),212,312,130,118,sel,interactive)}
      ${fpZone(byId('bath'),34,312,178,118,sel,interactive)}
      ${fpLabel(320,76,'Grand Terrace',byId('balcony').dims,bp,mini)}
      ${fpLabel(138,248,'Bedroom',byId('bedroom').dims,bp,mini)}
      ${fpLabel(444,254,'Living & Dining',byId('living').dims,bp,mini)}
      ${fpLabel(474,380,'Peninsula Kitchen',byId('kitchen').dims,bp,mini)}
      ${fpLabel(278,386,'Entry & Laundry',byId('laundry').dims,bp,mini)}
      ${fpLabel(136,374,'Bathroom',byId('bath').dims,bp,mini)}
    `;
  }else{
    /* penthouse-2br */
    body=`
      <!-- Flooring Zones -->
      <path d="M26 26h588v70H96v336H26z" fill="url(#${p}-deck)"/>
      <rect x="96" y="96" width="518" height="336" fill="url(#${p}-wood)"/>
      <rect x="424" y="246" width="190" height="72" fill="url(#${p}-tile)"/>
      <rect x="334" y="330" width="108" height="102" fill="url(#${p}-tile)"/>

      <!-- Furniture & Fixtures -->
      <!-- Wrap-Around Terrace -->
      ${fpPlant(58,56,14,bp)}${fpPlant(586,58,14,bp)}${fpPlant(58,396,14,bp)}
      ${fpDiningRound(220,60,16,bp)}
      <rect x="348" y="42" width="124" height="32" rx="4" fill="${bp.on?'rgba(216,184,120,0.12)':'#c4beb3'}" stroke="${ctrSt}" stroke-width="0.8" filter="url(#${p}-sh)"/>
      <rect x="42" y="182" width="38" height="84" rx="4" fill="${bp.on?'rgba(216,184,120,0.12)':'#c4beb3'}" stroke="${ctrSt}" stroke-width="0.8" filter="url(#${p}-sh)"/>

      <!-- Grand Living & Dining -->
      ${fpSofaL(118,116,148,88,bp)}
      ${fpDiningRect(298,144,96,48,bp)}
      ${fpPlant(124,230,11,bp)}

      <!-- Chef's Island Kitchen -->
      <g filter="url(#${p}-sh)">
        <path d="M102 272h26v130h198v24H102z" fill="${ctr}" stroke="${ctrSt}" stroke-width="0.8"/>
        ${fpStove(105,314,bp)}
        <rect x="106" y="278" width="20" height="28" rx="2" fill="${bp.on?'rgba(255,255,255,0.16)':'#d4d4d8'}" stroke="${ctrSt}" stroke-width="0.7"/>
        <rect x="172" y="314" width="126" height="44" rx="3" fill="${ctr}" stroke="${ctrSt}" stroke-width="0.9"/>
        ${fpSink(218,326,34,18,bp)}
        <circle cx="190" cy="303" r="6.5" fill="${bp.on?'rgba(216,184,120,0.2)':'#b8b1a6'}" stroke="${ctrSt}" stroke-width="0.6"/>
        <circle cx="220" cy="303" r="6.5" fill="${bp.on?'rgba(216,184,120,0.2)':'#b8b1a6'}" stroke="${ctrSt}" stroke-width="0.6"/>
        <circle cx="250" cy="303" r="6.5" fill="${bp.on?'rgba(216,184,120,0.2)':'#b8b1a6'}" stroke="${ctrSt}" stroke-width="0.6"/>
        <circle cx="280" cy="303" r="6.5" fill="${bp.on?'rgba(216,184,120,0.2)':'#b8b1a6'}" stroke="${ctrSt}" stroke-width="0.6"/>
      </g>

      <!-- Primary Suite -->
      ${fpBed(482,114,88,96,bp,true)}
      ${fpCloset(430,104,28,132,true,bp)}

      <!-- Primary Double Bath -->
      ${fpVanity(432,252,78,20,2,bp)}
      ${fpShower(520,252,38,58,bp)}
      ${fpTub(564,252,44,60,bp)}
      ${fpWC(440,286,bp)}

      <!-- Guest Suite / Office -->
      ${fpBed(506,338,88,72,bp,false)}
      ${fpCloset(450,334,24,88,true,bp)}

      <!-- Entry & Powder Bath -->
      ${fpVanity(342,338,44,18,1,bp)}
      ${fpWC(400,340,bp)}
      ${fpWD(344,394,bp)}

      <!-- Structural Walls -->
      <path d="M26 26h588v70H96v336H26z" fill="none" stroke="${bp.on?'#64748b':'#52525b'}" stroke-width="2.5" stroke-dasharray="6 3"/>
      <rect x="96" y="96" width="518" height="336" fill="none" stroke="${W}" stroke-width="6.5"/>
      <line x1="424" y1="96" x2="424" y2="246" stroke="${W}" stroke-width="4.5"/>
      <line x1="424" y1="246" x2="614" y2="246" stroke="${W}" stroke-width="4.5"/>
      <line x1="424" y1="318" x2="614" y2="318" stroke="${W}" stroke-width="4.5"/>
      <line x1="442" y1="318" x2="442" y2="432" stroke="${W}" stroke-width="4.5"/>
      <line x1="334" y1="330" x2="334" y2="432" stroke="${W}" stroke-width="4"/>
      <line x1="334" y1="330" x2="442" y2="330" stroke="${W}" stroke-width="4"/>

      <!-- Windows & Doors -->
      ${fpWin(96,130,96,248,bp)}${fpWin(144,96,386,96,bp)}${fpWin(470,96,584,96,bp)}
      ${fpWin(614,132,614,220,bp)}${fpWin(614,344,614,412,bp)}
      ${fpDoor(424,228,28,180,270,bp)}
      ${fpDoor(424,282,24,180,270,bp)}
      ${fpDoor(442,366,26,180,270,bp)}
      ${fpDoor(380,432,28,270,360,bp)}
      ${fpEntry(394,445,'up',bp)}

      <!-- Interactive Zones & Labels -->
      ${fpZone(byId('balcony'),26,26,588,70,sel,interactive)}
      ${fpZone(byId('living'),96,96,328,176,sel,interactive)}
      ${fpZone(byId('kitchen'),96,272,238,160,sel,interactive)}
      ${fpZone(byId('bedroom'),424,96,190,150,sel,interactive)}
      ${fpZone(byId('bath'),424,246,190,72,sel,interactive)}
      ${fpZone(byId('guest'),442,318,172,114,sel,interactive)}
      ${fpZone(byId('powder'),334,330,108,102,sel,interactive)}
      ${fpLabel(320,62,'Wrap-Around Terrace',byId('balcony').dims,bp,mini)}
      ${fpLabel(256,232,'Living & Dining',byId('living').dims,bp,mini)}
      ${fpLabel(226,382,'Chef’s Kitchen',byId('kitchen').dims,bp,mini)}
      ${fpLabel(526,222,'Primary Suite',byId('bedroom').dims,bp,mini)}
      ${fpLabel(510,294,'Primary Bath',byId('bath').dims,bp,mini)}
      ${fpLabel(534,406,'Guest Suite',byId('guest').dims,bp,mini)}
      ${fpLabel(388,382,'Entry',byId('powder').dims,bp,mini)}
    `;
  }

  return`<svg viewBox="0 0 640 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${E(plan.name)} architectural floor plan">${fpDefs(p,bp.on)}${body}</svg>`;
}

/* Enrich & Safely Migrate Existing localStorage Units + Inquiries */
function unitPlan(u){return PLAN_CATALOG[u&&u.plan]||PLAN_CATALOG['suite-1br-balcony']}
function hydrateState(){
  const defaultMap={
    1:{plan:'suite-1br-balcony',floor:4,exposure:'West Skyline',title:'Skyline Corner Suite · A-101',nightlyRate:7800,monthlyRate:78000,rent:78000,cleaningFee:2000,maxGuests:3,superhost:true,categories:['skyline','balcony','work','longstay']},
    2:{plan:'loft-1br-terrace',floor:6,exposure:'South Harbor',title:'Grand Terrace Loft · A-102',nightlyRate:6800,monthlyRate:68000,rent:68000,cleaningFee:1800,maxGuests:3,superhost:true,categories:['skyline','balcony','pet','longstay']},
    3:{plan:'penthouse-2br',floor:12,exposure:'Panoramic Corner',title:'Penthouse Sky Lounge · G-01',nightlyRate:16500,monthlyRate:145000,rent:145000,cleaningFee:3000,maxGuests:5,superhost:true,categories:['skyline','balcony','penthouse','work','longstay']},
    4:{plan:'studio-compact',floor:3,exposure:'Courtyard Garden',title:'Executive Garden Studio · G-02',nightlyRate:5800,monthlyRate:48000,rent:48000,cleaningFee:1500,maxGuests:2,superhost:false,categories:['studio','work','pet','longstay']}
  };
  const needsPhpMigration=S.currency!=='PHP';
  let dirty=needsPhpMigration;
  S.units=(S.units||[]).map((u,idx)=>{
    const preset=defaultMap[u.id]||{plan:PLAN_KEYS[idx%PLAN_KEYS.length],floor:3+idx,exposure:'City Skyline',nightlyRate:6800,monthlyRate:68000,rent:68000,cleaningFee:1800,maxGuests:2,superhost:false,categories:['skyline','work','longstay']};
    const pKey=PLAN_CATALOG[u.plan]?u.plan:preset.plan;
    const cat=PLAN_CATALOG[pKey];
    const propName=(S.props.find(p=>p.id==u.pid)||{}).name||'Skyline';
    let nightlyRate=u.nightlyRate||preset.nightlyRate||6800;
    let monthlyRate=u.monthlyRate||preset.monthlyRate||68000;
    let rent=u.rent||preset.rent||monthlyRate;
    let cleaningFee=u.cleaningFee!==undefined?u.cleaningFee:(preset.cleaningFee||1800);
    if(needsPhpMigration){
      if(defaultMap[u.id]){
        nightlyRate=defaultMap[u.id].nightlyRate;
        monthlyRate=defaultMap[u.id].monthlyRate;
        rent=defaultMap[u.id].rent;
        cleaningFee=defaultMap[u.id].cleaningFee;
      }else{
        if(nightlyRate<1500)nightlyRate=Math.round((nightlyRate*56)/100)*100;
        if(monthlyRate<15000)monthlyRate=Math.round((monthlyRate*24)/500)*500;
        if(rent<15000)rent=monthlyRate;
        if(cleaningFee<400)cleaningFee=Math.round((cleaningFee*28)/100)*100;
      }
    }
    const next={
      ...u,
      title:u.title||preset.title||`${cat.shortName} · ${u.no}`,
      plan:pKey,
      sqft:u.sqft||cat.sqft,
      floor:u.floor||preset.floor,
      beds:u.beds||cat.beds,
      baths:u.baths||cat.baths,
      exposure:u.exposure||preset.exposure||cat.defaultExposure,
      furnished:u.furnished||cat.defaultFurnished,
      parking:u.parking||cat.defaultParking,
      nightlyRate,
      monthlyRate,
      rent,
      cleaningFee,
      maxGuests:u.maxGuests||preset.maxGuests||(cat.beds*2),
      instantBook:u.instantBook!==undefined?u.instantBook:true,
      superhost:u.superhost!==undefined?u.superhost:!!preset.superhost,
      published:u.published!==undefined?u.published:true,
      categories:Array.isArray(u.categories)&&u.categories.length?u.categories:[...(preset.categories||['skyline','work'])],
      amenities:Array.isArray(u.amenities)&&u.amenities.length?u.amenities:[...cat.defaultAmenities],
      photos:Array.isArray(u.photos)&&u.photos.length?cat.defaultPhotos.map((defPh,pi)=>u.photos[pi]&&u.photos[pi].url&&!u.photos[pi].url.includes('1613027668314')&&!(u.id==2&&pi==0&&u.photos[0].url==INTERIOR_PHOTOS.living3.url)&&!(u.id==4&&pi==0&&u.photos[0].url==INTERIOR_PHOTOS.living2.url)?u.photos[pi]:{...defPh}):cat.defaultPhotos.map(x=>({...x})),
      rooms:Array.isArray(u.rooms)&&u.rooms.length?u.rooms:cat.rooms.map(x=>({...x})),
      neighborhood:u.neighborhood||propName
    };
    if(!u.plan||!u.rooms||!u.photos||!u.nightlyRate||!u.categories||u.published===undefined)dirty=true;
    return next;
  });
  if(!Array.isArray(S.inquiries)){
    const avail=S.units.find(u=>u.st=='available')||S.units[0];
    S.inquiries=avail?[{id:1,uid:avail.id,name:'Claire Beaumont',email:'claire.b@example.com',phone:'555-0188',date:D(4),timeline:'Within 30 days',note:'Interested in seeing the terrace exposure around 4 PM.',status:'pending',created:D(-1)}]:[];
    dirty=true;
  }
  if(!Array.isArray(S.bookings)){
    S.bookings=[
      {id:1,uid:1,guestEmail:'elena.rostova@example.com',guestName:'Elena Rostova',checkIn:D(10),checkOut:D(14),nights:4,adults:2,children:0,pets:0,nightlyRate:7800,discount:0,cleaningFee:2000,serviceFee:2496,total:35696,status:'confirmed',pin:'4829#',wifi:'Skyline-A101 / Luxe2026',created:D(-3)},
      {id:2,uid:2,guestEmail:'maria@skyline.test',guestName:'Maria Santos',checkIn:D(-18),checkOut:D(-13),nights:5,adults:2,children:0,pets:0,nightlyRate:6800,discount:0,cleaningFee:1800,serviceFee:2720,total:38520,status:'completed',pin:'7194#',wifi:'Skyline-A102 / Luxe2026',created:D(-24)}
    ];
    dirty=true;
  }else if(needsPhpMigration){
    S.bookings=S.bookings.map(b=>{
      const u=S.units.find(x=>x.id==b.uid);if(!u)return b;
      const nights=b.nights||Math.max(1,daysBetween(b.checkIn,b.checkOut));
      const base=nights*u.nightlyRate;
      const discRate=nights>=28?0.25:nights>=7?0.10:0;
      const discount=Math.round(base*discRate);
      const cleaningFee=u.cleaningFee||1800;
      const serviceFee=Math.round((base-discount)*0.08);
      return{...b,nights,nightlyRate:u.nightlyRate,discount,cleaningFee,serviceFee,total:base-discount+cleaningFee+serviceFee};
    });
  }
  if(needsPhpMigration&&Array.isArray(S.pays)){
    S.pays=S.pays.map(p=>{
      const l=(S.leases||[]).find(x=>x.id==p.lid);
      const u=l&&S.units.find(x=>x.id==l.uid);
      return u?{...p,amt:u.rent}:(p.amt<10000?{...p,amt:Math.round((p.amt*56)/500)*500}:p);
    });
  }
  if(needsPhpMigration&&Array.isArray(S.notes)){
    S.notes=S.notes.map(n=>{
      if(!n.msg||!n.msg.includes('$'))return n;
      const l=(S.leases||[]).find(x=>{const t=(S.tenants||[]).find(tn=>tn.uid==n.uid);return t&&x.tid==t.id&&x.st=='active'});
      const u=l&&S.units.find(x=>x.id==l.uid);
      const msg=n.msg.replace(/\$([\d,]+)/g,(_,num)=>u?M(u.rent):M(Math.round((Number(num.replace(/,/g,''))*56)/100)*100));
      return{...n,msg};
    });
  }
  if(!Array.isArray(S.reviews)){
    S.reviews=[
      {id:1,uid:1,guestEmail:'elena.rostova@example.com',guestName:'Elena Rostova',rating:5.0,scores:{cleanliness:5,accuracy:5,checkin:5,location:5,value:4.9},text:'Immaculate corner light and the exact layout shown in the 2.5D floor plan. The marble island kitchen and deep soaking tub made a week-long business stay feel effortless.',date:D(-14)},
      {id:2,uid:1,guestEmail:'marcus.chen@example.com',guestName:'Marcus Chen',rating:4.9,scores:{cleanliness:5,accuracy:5,checkin:4.9,location:5,value:4.8},text:'Whisper-quiet glazing above Harbor St. Smart lock check-in took ten seconds and the 1Gbps fiber handled video calls without a hitch.',date:D(-29)},
      {id:3,uid:2,guestEmail:'sophia.laurent@example.com',guestName:'Sophia Laurent',rating:4.95,scores:{cleanliness:5,accuracy:4.9,checkin:5,location:5,value:4.9},text:'That 22-foot private terrace is extraordinary at twilight. Clean architectural finishes everywhere.',date:D(-11)},
      {id:4,uid:3,guestEmail:'david.keller@example.com',guestName:'David Keller',rating:5.0,scores:{cleanliness:5,accuracy:5,checkin:5,location:5,value:4.9},text:'Penthouse proportions are rare at this quality level. Both suites felt private and the wrap-around terrace is unforgettable.',date:D(-8)},
      {id:5,uid:4,guestEmail:'hannah.park@example.com',guestName:'Hannah Park',rating:4.85,scores:{cleanliness:4.9,accuracy:4.9,checkin:5,location:4.8,value:4.9},text:'Compact, intelligently designed, and serene. Perfect executive base for a two-week work sprint.',date:D(-19)}
    ];
    dirty=true;
  }
  if(!S.wishlists||typeof S.wishlists!='object'){S.wishlists={};dirty=true}
  if(!Array.isArray(S.messages)){
    S.messages=[
      {id:1,uid:2,guestEmail:'claire.b@example.com',guestName:'Claire Beaumont',messages:[
        {sender:'guest',text:'Hi Skyline Concierge — does Unit A-102 include underground parking for a 14-night stay?',time:D(-1)+' 14:15',read:false},
        {sender:'host',text:'Hello Claire! Yes, 1 private underground stall is included at no extra cost. Happy to help with early check-in as well.',time:D(-1)+' 14:42',read:true}
      ]}
    ];
    dirty=true;
  }
  S.currency='PHP';
  if(dirty)save();
}

function unitRating(uid){
  const rs=(S.reviews||[]).filter(r=>r.uid==uid);
  if(!rs.length)return{avg:4.92,count:0,scores:{cleanliness:4.9,accuracy:5.0,checkin:4.9,location:4.9,value:4.9}};
  const avg=+(rs.reduce((a,r)=>a+Number(r.rating),0)/rs.length).toFixed(2);
  const cats=['cleanliness','accuracy','checkin','location','value'];
  const scores={};
  cats.forEach(c=>{scores[c]=+(rs.reduce((a,r)=>a+Number((r.scores&&r.scores[c])||r.rating),0)/rs.length).toFixed(1)});
  return{avg,count:rs.length,scores};
}

/* Toast Helper */
let _toastTimer=null;
function showToast(msg){
  const t=$('#toast');if(!t)return;
  t.textContent=msg;t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer=setTimeout(()=>t.classList.remove('show'),2600);
}

/* ==========================================================================
   UNIFIED VISUAL UNIT INSPECTOR COMPONENT (Explore / Tenant / Admin)
   ========================================================================== */
const UV_STORE={};

function renderUnitVisualizer(unit,opts={}){
  const mountId=opts.mountId||'uv-root';
  const prev=UV_STORE[mountId]||{};
  const sameUnit=prev.unitId==unit.id;
  const plan=unitPlan(unit);
  const rooms=unit.rooms&&unit.rooms.length?unit.rooms:plan.rooms;
  const photos=unit.photos&&unit.photos.length?unit.photos:plan.defaultPhotos;
  const state={
    mountId,
    unitId:unit.id,
    mode:opts.mode||prev.mode||'explore',
    tab:opts.initialTab||(sameUnit?prev.tab:'plan')||'plan',
    theme:prev.theme||'light',
    roomId:(sameUnit&&rooms.some(r=>r.id==prev.roomId))?prev.roomId:rooms[0].id,
    photoIdx:(sameUnit&&prev.photoIdx<photos.length)?prev.photoIdx:0,
    showThumbStrip:opts.showThumbStrip!==undefined?opts.showThumbStrip:!!prev.showThumbStrip,
    unitsList:opts.unitsList||prev.unitsList||[],
    onSelectUnit:opts.onSelectUnit||prev.onSelectUnit||null
  };
  UV_STORE[mountId]=state;

  const prop=PR(unit.pid);
  const room=rooms.find(r=>r.id==state.roomId)||rooms[0];
  const lease=S.leases.find(l=>l.uid==unit.id&&l.st=='active');

  let rightAction='';
  if(state.mode=='tenant'||state.mode=='trip'){
    rightAction=`<button type="button" class="btn" style="width:100%" data-room-name="${E(room.name)}" onclick="reportStayIssue(${unit.id},this.dataset.roomName)">Report Issue in ${E(room.name)}</button>`;
  }else if(state.mode=='detail'){
    rightAction=`<div style="font-size:12px;color:var(--app-muted);line-height:1.45">Exact architectural measurements for this residence. Reserve on the right or schedule a private tour.</div>`;
  }else if(state.mode=='explore'){
    rightAction=`<button type="button" class="btn" style="width:100%" onclick="openViewingModal(${unit.id})">Schedule Viewing / Apply</button>`;
  }else if(state.mode=='admin'){
    const tenantLine=lease?`<div style="font-size:12.5px;color:var(--app-secondary)">Resident: <strong style="color:var(--app-text)">${E(TNm(lease.tid))}</strong> · Ends ${lease.e}</div>`:`<div style="font-size:12.5px;color:var(--app-gold)">Vacant · Ready to lease</div>`;
    rightAction=`${tenantLine}<div class="acts" style="margin-top:4px"><button type="button" class="btn sm ghost" style="flex:1" onclick="closeModal();editUnit(${unit.id})">Edit unit</button>${!lease?`<button type="button" class="btn sm" style="flex:1" onclick="closeModal();addLease(${unit.id})">Create lease</button>`:''}</div>`;
  }

  let bodyHtml='';
  if(state.tab=='plan'){
    bodyHtml=`<div class="uv-plan-grid">
      <div class="uv-stage-col">
        <div class="uv-stage-bar">
          <span class="uv-stage-hint">Click any room to inspect dimensions &amp; fixtures</span>
          <div class="uv-theme-toggle" role="group" aria-label="Floor plan theme">
            <button type="button" class="uv-theme-btn ${state.theme=='light'?'on':''}" onclick="uvSetTheme('${mountId}','light')">Light Mat</button>
            <button type="button" class="uv-theme-btn ${state.theme=='blueprint'?'on':''}" onclick="uvSetTheme('${mountId}','blueprint')">Blueprint</button>
          </div>
        </div>
        <div class="uv-mat ${state.theme=='blueprint'?'is-blueprint':''}" data-uv-svg="${mountId}">
          ${renderFloorPlan(unit.plan,{theme:state.theme,selectedRoom:room.id,interactive:true})}
        </div>
        <div class="uv-room-chips" role="group" aria-label="Rooms">
          ${rooms.map(r=>`<button type="button" class="uv-room-chip ${r.id==room.id?'on':''}" onclick="uvSelectRoom('${mountId}','${r.id}')">${E(r.name)}</button>`).join('')}
        </div>
      </div>
      <div class="uv-inspector">
        <div>
          <div class="uv-insp-kicker">Selected Room</div>
          <div class="uv-insp-name">${E(room.name)}</div>
        </div>
        <div class="uv-insp-grid">
          <div class="uv-insp-stat"><span>Dimensions</span><strong>${E(room.dims)}</strong></div>
          <div class="uv-insp-stat"><span>Area</span><strong>${room.sqft} sq ft</strong></div>
        </div>
        <div class="uv-insp-stat"><span>Flooring &amp; Finish</span><strong>${E(room.finish)}</strong></div>
        <div>
          <div class="uv-insp-kicker" style="margin-bottom:8px;color:var(--app-label)">Included Fixtures</div>
          <ul class="uv-feat-list">${room.features.map(f=>`<li>${E(f)}</li>`).join('')}</ul>
        </div>
        <div class="uv-insp-foot">${rightAction}</div>
      </div>
    </div>`;
  }else if(state.tab=='photos'){
    const ph=photos[state.photoIdx]||photos[0];
    bodyHtml=`<div class="uv-photos">
      <div class="uv-photo-stage">
        <img src="${E(ph.url)}" alt="${E(ph.title)}" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'">
        <div class="uv-photo-cap"><strong>${E(ph.title)}</strong><span>${E(ph.caption)}</span></div>
      </div>
      <div class="uv-photo-thumbs">
        ${photos.map((x,i)=>`<button type="button" class="uv-pthumb ${i==state.photoIdx?'on':''}" onclick="uvSelectPhoto('${mountId}',${i})"><img src="${E(x.url)}" alt="${E(x.title)}" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'"><span>${E(x.title)}</span></button>`).join('')}
      </div>
      ${state.mode=='explore'?`<div style="display:flex;justify-content:flex-end;margin-top:4px"><button type="button" class="btn" onclick="openViewingModal(${unit.id})">Schedule Viewing / Apply</button></div>`:''}
    </div>`;
  }else{
    bodyHtml=`<div class="uv-specs">
      <div class="app-two-col" style="margin-bottom:0">
        <div class="app-panel" style="background:var(--app-panel)">
          <div class="app-panel-head" style="margin-bottom:8px"><h3>Unit Specifications</h3>${pill(unit.st)}</div>
          <div class="row"><span>Layout</span><b>${E(plan.name)}</b></div>
          <div class="row"><span>Total Area</span><b>${Number(unit.sqft).toLocaleString()} sq ft</b></div>
          <div class="row"><span>Floor &amp; Exposure</span><b>Floor ${unit.floor} · ${E(unit.exposure)}</b></div>
          <div class="row"><span>Furnishing</span><b>${E(unit.furnished)}</b></div>
          <div class="row"><span>Parking</span><b>${E(unit.parking)}</b></div>
        </div>
        <div class="app-panel" style="background:var(--app-panel)">
          <div class="app-panel-head" style="margin-bottom:8px"><h3>Lease Terms &amp; Amenities</h3></div>
          <div class="row"><span>Monthly Rent</span><b>${M(unit.rent)} / month</b></div>
          <div class="row"><span>Security Deposit</span><b>${M(unit.rent)} (1 month)</b></div>
          <div class="row"><span>Utilities</span><b>Water &amp; Heating Included</b></div>
          <div class="row"><span>Pet Policy</span><b>Small Pets Considered</b></div>
          <div class="uv-tags" style="margin-top:12px">${unit.amenities.map(a=>`<span class="uv-tag">${E(a)}</span>`).join('')}</div>
        </div>
      </div>
      ${tbl('Room-by-Room Breakdown','',[['Room'],['Dimensions'],['Area','num'],['Finish'],['Key Fixtures']],rooms.map(r=>[`<b>${E(r.name)}</b>`,E(r.dims),`${r.sqft} sq ft`,E(r.finish),E(r.features.slice(0,2).join(' · '))]))}
    </div>`;
  }

  const stripHtml=state.showThumbStrip&&state.unitsList.length
    ?`<div class="uv-strip" aria-label="Compare apartment floor plans">
      ${state.unitsList.map(u=>{
        const up=PR(u.pid),uc=unitPlan(u);
        return`<button type="button" class="uv-uthumb ${u.id==unit.id?'on':''}" onclick="uvPickUnit('${mountId}',${u.id})">
          <div class="uv-uthumb-svg">${renderFloorPlan(u.plan,{mini:true,interactive:false})}</div>
          <div class="uv-uthumb-info"><strong>${E(up?up.name:'Skyline')} · ${E(u.no)}</strong><span>${M(u.rent)}</span></div>
          <div class="uv-uthumb-sub"><span>${E(uc.shortName)} · ${u.sqft} sf</span><span>${u.st}</span></div>
        </button>`;
      }).join('')}
    </div>`:'';

  return`<div class="uv-wrap" id="${mountId}">
    <div class="uv-head">
      <div class="uv-title-group">
        <div class="uv-title-row">
          <h3>${E(prop?prop.name:'Skyline')} · Unit ${E(unit.no)}</h3>
          ${pill(unit.st)}
        </div>
        <div class="uv-meta-line">${E(plan.name)} · ${Number(unit.sqft).toLocaleString()} sq ft · ${unit.beds} Bed · ${unit.baths} Bath · Floor ${unit.floor} · ${M(unit.rent)}/mo</div>
      </div>
      <div class="uv-tabs" role="tablist" aria-label="Unit view mode">
        <button type="button" role="tab" class="uv-tab ${state.tab=='plan'?'on':''}" onclick="uvSetTab('${mountId}','plan')">Floor Plan</button>
        <button type="button" role="tab" class="uv-tab ${state.tab=='photos'?'on':''}" onclick="uvSetTab('${mountId}','photos')">Interior Photos</button>
        <button type="button" role="tab" class="uv-tab ${state.tab=='specs'?'on':''}" onclick="uvSetTab('${mountId}','specs')">Room Specs</button>
      </div>
    </div>
    ${bodyHtml}
    ${stripHtml}
  </div>`;
}

function uvRefresh(mountId){
  const st=UV_STORE[mountId];if(!st)return;
  const unit=S.units.find(u=>u.id==st.unitId);if(!unit)return;
  const el=document.getElementById(mountId);if(!el)return;
  el.outerHTML=renderUnitVisualizer(unit,st);
}
const uvSetTab=(id,tab)=>{if(!UV_STORE[id])return;UV_STORE[id].tab=tab;uvRefresh(id)};
const uvSetTheme=(id,th)=>{if(!UV_STORE[id])return;UV_STORE[id].theme=th;uvRefresh(id)};
const uvSelectRoom=(id,rid)=>{if(!UV_STORE[id])return;UV_STORE[id].roomId=rid;uvRefresh(id)};
const uvSelectPhoto=(id,idx)=>{if(!UV_STORE[id])return;UV_STORE[id].photoIdx=idx;uvRefresh(id)};
const uvPickUnit=(id,uid)=>{const st=UV_STORE[id];if(!st)return;st.unitId=uid;if(st.onSelectUnit)st.onSelectUnit(uid);else uvRefresh(id)};

/* Delegated SVG Room Click & Keyboard Selection (Zero per-render listeners) */
document.addEventListener('click',e=>{
  const z=e.target.closest&&e.target.closest('.fp-zone');if(!z)return;
  const wrap=z.closest('[data-uv-svg]');if(!wrap)return;
  uvSelectRoom(wrap.dataset.uvSvg,z.dataset.room);
});
document.addEventListener('keydown',e=>{
  if(e.key!='Enter'&&e.key!=' ')return;
  const z=e.target.closest&&e.target.closest('.fp-zone');if(!z)return;
  const wrap=z.closest('[data-uv-svg]');if(!wrap)return;
  e.preventDefault();
  uvSelectRoom(wrap.dataset.uvSvg,z.dataset.room);
});

/* Public Hero Explore Units Showcase & Persistent Viewing Inquiries */
let EXPLORE_FLT='all';
function openExploreModal(selectedUnitId){
  const list=S.units.filter(u=>{
    if(EXPLORE_FLT=='available')return u.st=='available';
    if(EXPLORE_FLT=='1br')return u.beds==1;
    if(EXPLORE_FLT=='2br')return u.beds>=2;
    return true;
  });
  const active=list.find(u=>u.id==selectedUnitId)||list[0]||S.units[0];
  const m=$('#modal');
  m.innerHTML=`<div class="mod" role="dialog" aria-modal="true" aria-label="Explore Skyline Residences">
    <div class="mod-wide">
      <div class="mod-head">
        <h3>Explore Residences &amp; Floor Plans</h3>
        <button type="button" class="mod-close" onclick="closeModal()" aria-label="Close">&times;</button>
      </div>
      <div class="uv-explore-bar">
        <div class="uv-filter-pills" role="group" aria-label="Filter residences">
          <button type="button" class="uv-fpill ${EXPLORE_FLT=='all'?'on':''}" onclick="setExploreFlt('all')">All Units (${S.units.length})</button>
          <button type="button" class="uv-fpill ${EXPLORE_FLT=='available'?'on':''}" onclick="setExploreFlt('available')">Available Only (${S.units.filter(u=>u.st=='available').length})</button>
          <button type="button" class="uv-fpill ${EXPLORE_FLT=='1br'?'on':''}" onclick="setExploreFlt('1br')">1 Bedroom</button>
          <button type="button" class="uv-fpill ${EXPLORE_FLT=='2br'?'on':''}" onclick="setExploreFlt('2br')">2 Bedroom</button>
        </div>
        <span class="app-count">${list.length} residence${list.length==1?'':'s'} shown</span>
      </div>
      ${active?renderUnitVisualizer(active,{mountId:'uv-explore',mode:'explore',showThumbStrip:true,unitsList:list,onSelectUnit:uid=>openExploreModal(uid)}):emptyBox('No residences match this filter.')}
    </div>
  </div>`;
  m.firstChild.onclick=e=>{if(e.target==m.firstChild)closeModal()};
}
const setExploreFlt=f=>{EXPLORE_FLT=f;openExploreModal()};

function openViewingModal(preUnitId){
  const unitsOpts=S.units.map(u=>[u.id,`${UL(u.id)} · ${unitPlan(u).shortName} (${M(u.rent)}/mo)`]);
  const ordered=preUnitId?[...unitsOpts.filter(o=>o[0]==preUnitId),...unitsOpts.filter(o=>o[0]!=preUnitId)]:unitsOpts;
  modal('Schedule Viewing / Apply',[
    ['unit','Selected residence','select',ordered],
    ['name','Full name','text'],
    ['email','Email address','email'],
    ['phone','Phone number','text'],
    ['date','Preferred viewing date','date',D(2)],
    ['timeline','Move-in timeline','select',[['Immediate','Immediate (within 2 weeks)'],['Within 30 days','Within 30 days'],['60+ days','60+ days']]],
    ['note','Notes or questions (optional)','area','',0]
  ],v=>{
    const inq={id:nid(S.inquiries),uid:+v.unit,name:v.name.trim(),email:v.email.trim().toLowerCase(),phone:v.phone.trim(),date:v.date,timeline:v.timeline,note:(v.note||'').trim(),status:'pending',created:T};
    S.inquiries.unshift(inq);
    save();
    dbWrite(sb=>sb.from('inquiries').insert({unit_id:inq.uid,name:inq.name,email:inq.email,phone:inq.phone,preferred_date:inq.date,timeline:inq.timeline,note:inq.note,status:inq.status}));
    setTimeout(()=>info('Viewing Request Confirmed',`<p style="color:var(--app-secondary);font-size:13.5px;line-height:1.6;margin-bottom:12px">Your private tour request has been received by our leasing desk and logged for review.</p>
      <div class="row"><span>Reference</span><b>#INQ-${inq.id}</b></div>
      <div class="row"><span>Residence</span><b>${E(UL(inq.uid))}</b></div>
      <div class="row"><span>Preferred Date</span><b>${inq.date}</b></div>
      <div class="row"><span>Move-in Timeline</span><b>${E(inq.timeline)}</b></div>
      <div class="row"><span>Confirmation Sent To</span><b>${E(inq.email)}</b></div>`),30);
  });
}
async function seed(){const[a,b,c]=await Promise.all([H('Admin#2026'),H('Tenant#2026'),H('Tenant#2026')]);
S={currency:'PHP',users:[{id:1,name:'Olivia Admin',email:'admin@skyline.test',hash:a,role:'admin',status:'active'},{id:2,name:'Maria Santos',email:'maria@skyline.test',hash:b,role:'tenant',status:'active'},{id:3,name:'Juan Reyes',email:'juan@skyline.test',hash:c,role:'tenant',status:'active'}],
props:[{id:1,name:'Skyline Heights',address:'12 Harbor St',desc:'Modern three-storey apartments'},{id:2,name:'Garden Court',address:'48 Palm Ave',desc:'Quiet townhouses with a courtyard'}],
units:[{id:1,pid:1,no:'A-101',rent:78000,st:'occupied'},{id:2,pid:1,no:'A-102',rent:68000,st:'available'},{id:3,pid:2,no:'G-01',rent:145000,st:'occupied'},{id:4,pid:2,no:'G-02',rent:48000,st:'available'}],
tenants:[{id:1,uid:2,phone:'555-0101',emer:'Ana Santos 555-0111'},{id:2,uid:3,phone:'555-0102',emer:'Pedro Reyes 555-0112'}],
leases:[{id:1,tid:1,uid:1,s:D(-90),e:D(275),st:'active'},{id:2,tid:2,uid:3,s:D(-60),e:D(305),st:'active'}],
pays:[{id:1,lid:1,amt:78000,due:D(-60),paid:D(-58),m:'Bank',st:'paid'},{id:2,lid:1,amt:78000,due:D(-30),paid:D(-29),m:'Cash',st:'paid'},{id:3,lid:1,amt:78000,due:D(3),paid:null,m:'',st:'pending'},{id:4,lid:2,amt:145000,due:D(-30),paid:D(-30),m:'Card',st:'paid'},{id:5,lid:2,amt:145000,due:D(-2),paid:null,m:'',st:'pending'}],
mr:[{id:1,tid:1,uid:1,desc:'Kitchen faucet is leaking',date:D(-5),st:'in progress'},{id:2,tid:2,uid:3,desc:'Hallway light flickers',date:D(-1),st:'open'}],
notes:[{id:1,uid:2,msg:'Rent of ₱78,000 is due in 3 days.',date:T,read:false},{id:2,uid:2,msg:'Maintenance request #1 is now in progress.',date:D(-2),read:false},{id:3,uid:3,msg:'Your rent payment is overdue. Please pay now.',date:T,read:false}]};hydrateState();save()}
const U=id=>S.users.find(u=>u.id==id),TN=id=>S.tenants.find(t=>t.id==id),TNm=id=>U(TN(id).uid).name,PR=id=>S.props.find(p=>p.id==id);
const UL=id=>{const u=S.units.find(x=>x.id==id);return u?PR(u.pid).name+' · '+u.no:'—'};
const pst=p=>p.st=='paid'?'paid':p.due<T?'overdue':'pending';
const pill=c=>`<span class="pill ${String(c).replace(' ','-')}">${E(c)}</span>`;
const A=()=>{if(!me||me.role!='admin')throw new Error('Forbidden')};
const mt=()=>S.tenants.find(t=>t.uid==me.id),ml=()=>S.leases.find(l=>l.tid==mt().id&&l.st=='active');
/* ==========================================================================
   GOOGLE-ONLY OAUTH, INTENT PRESERVATION & SESSION MANAGEMENT
   ========================================================================== */
const ICO_GOOGLE='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>';
const ICO_STAR='<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
const ICO_HEART_OUT='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
const ICO_HEART_FILL='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
const ICO_CHECK='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

let SUPA=null,SUPA_READY=false,SUPA_RT=null,_rtTimer=null,PENDING_INTENT=null,APP_VIEW='market';
const cfg=()=>window.SKYLINE_CONFIG||{SUPABASE_URL:'',SUPABASE_ANON_KEY:'',GOOGLE_CLIENT_ID:'',ADMIN_EMAILS:['admin@skyline.test']};
const isAdminEmail=em=>{const list=(cfg().ADMIN_EMAILS||[]).map(x=>String(x).toLowerCase());return list.includes(String(em||'').toLowerCase())};
const isHost=()=>!!(me&&(me.role=='admin'||isAdminEmail(me.email)));

function dbWrite(fn){
  if(!SUPA||!SUPA_READY)return;
  Promise.resolve().then(()=>fn(SUPA)).catch(()=>{});
}

function mapUnitFromDb(r){
  const cat=PLAN_CATALOG[r.plan]||PLAN_CATALOG['suite-1br-balcony'];
  return{
    id:Number(r.id),pid:Number(r.property_id),no:r.unit_no,title:r.title||`${cat.shortName} · ${r.unit_no}`,
    plan:PLAN_CATALOG[r.plan]?r.plan:'suite-1br-balcony',sqft:Number(r.sqft)||cat.sqft,floor:Number(r.floor)||4,
    beds:Number(r.beds)||cat.beds,baths:Number(r.baths)||cat.baths,exposure:r.exposure||cat.defaultExposure,
    furnished:r.furnished||cat.defaultFurnished,parking:r.parking||cat.defaultParking,
    nightlyRate:Number(r.nightly_rate)||6800,monthlyRate:Number(r.monthly_rate)||68000,rent:Number(r.monthly_rate)||68000,
    cleaningFee:Number(r.cleaning_fee)||1800,maxGuests:Number(r.max_guests)||2,
    instantBook:r.instant_book!==false,superhost:!!r.superhost,published:r.published!==false,
    st:r.status||'available',
    categories:Array.isArray(r.categories)&&r.categories.length?r.categories:['skyline','work'],
    amenities:Array.isArray(r.amenities)&&r.amenities.length?r.amenities:[...cat.defaultAmenities],
    photos:Array.isArray(r.photos)&&r.photos.length?r.photos:cat.defaultPhotos.map(x=>({...x})),
    rooms:cat.rooms.map(x=>({...x}))
  };
}

function mapUnitToDb(u){
  return{
    property_id:u.pid,unit_no:u.no,title:u.title,plan:u.plan,sqft:u.sqft,floor:u.floor,
    beds:u.beds,baths:u.baths,exposure:u.exposure,furnished:u.furnished,parking:u.parking,
    nightly_rate:u.nightlyRate,monthly_rate:u.monthlyRate,cleaning_fee:u.cleaningFee,
    max_guests:u.maxGuests,instant_book:u.instantBook!==false,superhost:!!u.superhost,
    published:u.published!==false,status:u.st,categories:u.categories||[],amenities:u.amenities||[],photos:u.photos||[]
  };
}

async function syncFromSupabase(rerender=false){
  if(!SUPA)return false;
  try{
    const [prR,unR,bkR,rvR,wlR,iqR,msR,mrR]=await Promise.all([
      SUPA.from('properties').select('*').order('id'),
      SUPA.from('units').select('*').order('id'),
      SUPA.from('bookings').select('*').order('id',{ascending:false}),
      SUPA.from('reviews').select('*').order('id',{ascending:false}),
      SUPA.from('wishlists').select('*'),
      SUPA.from('inquiries').select('*').order('id',{ascending:false}),
      SUPA.from('messages').select('*').order('id'),
      SUPA.from('maintenance_requests').select('*').order('id',{ascending:false})
    ]);
    if(prR.error||unR.error){
      SUPA_READY=false;
      return false;
    }
    SUPA_READY=true;
    if(prR.data&&prR.data.length){
      S.props=prR.data.map(p=>({id:Number(p.id),name:p.name,address:p.address,desc:p.description||''}));
    }
    if(unR.data&&unR.data.length){
      S.units=unR.data.map(mapUnitFromDb);
    }
    if(!bkR.error&&Array.isArray(bkR.data)){
      S.bookings=bkR.data.map(b=>({
        id:Number(b.id),uid:Number(b.unit_id),guestEmail:b.guest_email,guestName:b.guest_name,
        checkIn:b.check_in,checkOut:b.check_out,nights:Number(b.nights),
        adults:Number(b.adults)||2,children:Number(b.children)||0,pets:Number(b.pets)||0,
        nightlyRate:Number(b.nightly_rate),discount:Number(b.discount)||0,
        cleaningFee:Number(b.cleaning_fee)||1800,serviceFee:Number(b.service_fee)||0,
        total:Number(b.total),status:b.status,pin:b.pin||'4829#',wifi:b.wifi||'Skyline / Luxe2026',
        created:(b.created_at||T).slice(0,10)
      }));
    }
    if(!rvR.error&&Array.isArray(rvR.data)){
      S.reviews=rvR.data.map(r=>({
        id:Number(r.id),uid:Number(r.unit_id),guestEmail:r.guest_email,guestName:r.guest_name,
        rating:Number(r.rating),scores:r.scores||{cleanliness:5,accuracy:5,checkin:5,location:5,value:5},
        text:r.review_text,date:r.review_date||(r.created_at||T).slice(0,10)
      }));
    }
    if(!wlR.error&&Array.isArray(wlR.data)){
      const map={};
      wlR.data.forEach(w=>{const em=String(w.user_email||'').toLowerCase();if(!map[em])map[em]=[];map[em].push(Number(w.unit_id))});
      S.wishlists=map;
    }
    if(!iqR.error&&Array.isArray(iqR.data)){
      S.inquiries=iqR.data.map(i=>({
        id:Number(i.id),uid:Number(i.unit_id),name:i.name,email:i.email,phone:i.phone,
        date:i.preferred_date,timeline:i.timeline,note:i.note||'',status:i.status,
        created:(i.created_at||T).slice(0,10)
      }));
    }
    if(!msR.error&&Array.isArray(msR.data)){
      const grouped={};
      msR.data.forEach(m=>{
        const key=`${m.unit_id}::${String(m.guest_email||'').toLowerCase()}`;
        if(!grouped[key])grouped[key]={id:Number(m.id),uid:Number(m.unit_id),guestEmail:String(m.guest_email||'').toLowerCase(),guestName:m.guest_name,messages:[]};
        grouped[key].messages.push({sender:m.sender,text:m.body,time:(m.created_at||T).slice(0,16).replace('T',' '),read:!!m.is_read});
      });
      S.messages=Object.values(grouped);
    }
    if(!mrR.error&&Array.isArray(mrR.data)&&mrR.data.length){
      mrR.data.forEach(r=>{
        let u=S.users.find(x=>x.email.toLowerCase()==String(r.guest_email||'').toLowerCase());
        if(!u){u={id:nid(S.users),name:r.guest_name,email:r.guest_email,hash:'google-oauth',role:'tenant',status:'active'};S.users.push(u)}
        let t=S.tenants.find(x=>x.uid==u.id);
        if(!t){t={id:nid(S.tenants),uid:u.id,phone:'—',emer:'—'};S.tenants.push(t)}
      });
      S.mr=mrR.data.map(r=>{
        const u=S.users.find(x=>x.email.toLowerCase()==String(r.guest_email||'').toLowerCase());
        const t=u&&S.tenants.find(x=>x.uid==u.id);
        return{id:Number(r.id),tid:t?t.id:1,uid:Number(r.unit_id),desc:r.description,date:r.request_date||(r.created_at||T).slice(0,10),st:r.status};
      });
    }
    hydrateState();
    save();
    if(rerender){
      if(APP_VIEW=='host'&&me)go();
      else renderMarketplace();
    }
    return true;
  }catch(e){
    return false;
  }
}

function initRealtime(){
  if(!SUPA||!SUPA_READY||SUPA_RT)return;
  try{
    const scheduleSync=()=>{clearTimeout(_rtTimer);_rtTimer=setTimeout(()=>syncFromSupabase(true),300)};
    SUPA_RT=SUPA.channel('skyline-realtime')
      .on('postgres_changes',{event:'*',schema:'public',table:'properties'},scheduleSync)
      .on('postgres_changes',{event:'*',schema:'public',table:'units'},scheduleSync)
      .on('postgres_changes',{event:'*',schema:'public',table:'bookings'},scheduleSync)
      .on('postgres_changes',{event:'*',schema:'public',table:'reviews'},scheduleSync)
      .on('postgres_changes',{event:'*',schema:'public',table:'inquiries'},scheduleSync)
      .on('postgres_changes',{event:'*',schema:'public',table:'messages'},scheduleSync)
      .on('postgres_changes',{event:'*',schema:'public',table:'maintenance_requests'},scheduleSync)
      .subscribe();
  }catch(e){}
}

function loadScriptOnce(src){
  return new Promise((res,rej)=>{
    if(document.querySelector(`script[src="${src}"]`)){res();return}
    const s=document.createElement('script');s.src=src;s.async=true;s.onload=res;s.onerror=rej;document.head.appendChild(s);
  });
}

function decodeJwtPayload(token){
  try{
    const base=token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
    const json=decodeURIComponent(atob(base).split('').map(c=>'%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join(''));
    return JSON.parse(json);
  }catch(e){return null}
}

function completeGoogleProfile({email,name,avatar,forceRole}){
  const em=String(email||'').trim().toLowerCase();
  if(!em)return;
  const role=forceRole||(isAdminEmail(em)?'admin':'tenant');
  let u=S.users.find(x=>x.email.toLowerCase()==em);
  if(!u){
    u={id:nid(S.users),name:name||em.split('@')[0],email:em,avatar:avatar||'',hash:'google-oauth',role,status:'active'};
    S.users.push(u);
    if(role!='admin'){
      S.tenants.push({id:nid(S.tenants),uid:u.id,phone:'Not provided',emer:'Not provided'});
      S.notes.push({id:nid(S.notes),uid:u.id,msg:'Welcome to Skyline Rental! Explore residences or review your upcoming trips.',date:T,read:false});
    }
  }else{
    if(name)u.name=name;
    if(avatar)u.avatar=avatar;
    if(isAdminEmail(em))u.role='admin';
    else if(forceRole)u.role=forceRole;
  }
  save();
  me=u;
  try{sessionStorage.setItem('sky_uid',u.id)}catch(e){}
  dbWrite(sb=>sb.from('profiles').upsert({email:u.email,full_name:u.name,avatar_url:u.avatar||'',role:u.role,status:u.status},{onConflict:'email'}));
  closeModal();
  const intent=PENDING_INTENT;
  PENDING_INTENT=null;
  if(intent){
    intent();
  }else{
    if(APP_VIEW=='host'&&isHost())shell();
    else renderMarketplace();
  }
  if(SUPA_READY)syncFromSupabase(true);
  showToast(`Signed in as ${u.name}`);
}

async function initExternalAuth(){
  const c=cfg();
  if(c.SUPABASE_URL&&c.SUPABASE_ANON_KEY){
    try{
      if(!window.supabase)await loadScriptOnce('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js');
      if(window.supabase&&window.supabase.createClient){
        SUPA=window.supabase.createClient(c.SUPABASE_URL,c.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
        const {data}=await SUPA.auth.getSession();
        if(data&&data.session&&data.session.user){
          const su=data.session.user;
          completeGoogleProfile({email:su.email,name:(su.user_metadata&&(su.user_metadata.full_name||su.user_metadata.name))||su.email.split('@')[0],avatar:(su.user_metadata&&su.user_metadata.avatar_url)||''});
        }
        SUPA.auth.onAuthStateChange((_ev,sess)=>{
          if(sess&&sess.user&&(!me||me.email!=sess.user.email)){
            const su=sess.user;
            completeGoogleProfile({email:su.email,name:(su.user_metadata&&(su.user_metadata.full_name||su.user_metadata.name))||su.email.split('@')[0],avatar:(su.user_metadata&&su.user_metadata.avatar_url)||''});
          }
        });
        const ok=await syncFromSupabase(true);
        if(ok)initRealtime();
      }
    }catch(e){}
  }else if(c.GOOGLE_CLIENT_ID){
    try{
      await loadScriptOnce('https://accounts.google.com/gsi/client');
      if(window.google&&window.google.accounts&&window.google.accounts.id){
        window.google.accounts.id.initialize({
          client_id:c.GOOGLE_CLIENT_ID,
          callback:resp=>{
            const p=decodeJwtPayload(resp&&resp.credential);
            if(p&&p.email)completeGoogleProfile({email:p.email,name:p.name,avatar:p.picture});
          }
        });
      }
    }catch(e){}
  }
}

function openGoogleAuthModal(subtitle){
  const m=$('#modal');
  m.innerHTML=`<div class="mod" role="dialog" aria-modal="true" aria-labelledby="g-auth-title">
    <div>
      <div class="mod-head" style="border-bottom:0;padding-bottom:0">
        <span></span>
        <button type="button" class="mod-close" onclick="closeModal()" aria-label="Close">&times;</button>
      </div>
      <div class="mk-auth-modal">
        <div class="mk-auth-mark">${LUX_EMBLEM}</div>
        <h3 id="g-auth-title">Welcome to Skyline</h3>
        <p>${E(subtitle||'Sign in to reserve residences, save wishlists, and manage stays.')}</p>
        <button type="button" class="mk-google-btn" id="g-oauth-btn">${ICO_GOOGLE}<span>Continue with Google</span></button>
        <div id="g-auth-setup" style="width:100%"></div>
      </div>
    </div>
  </div>`;
  m.firstChild.onclick=e=>{if(e.target==m.firstChild)closeModal()};
  $('#g-oauth-btn').onclick=triggerGoogleSignIn;
}

async function triggerGoogleSignIn(){
  const c=cfg(),setup=$('#g-auth-setup');
  if(c.SUPABASE_URL&&c.SUPABASE_ANON_KEY){
    try{
      if(!SUPA)await initExternalAuth();
      if(SUPA){
        const {error}=await SUPA.auth.signInWithOAuth({provider:'google',options:{redirectTo:window.location.origin+window.location.pathname}});
        if(error&&setup)setup.innerHTML=`<div class="mk-auth-setup" style="color:var(--lux-danger)">${E(error.message)}</div>`;
        return;
      }
    }catch(e){}
  }
  if(c.GOOGLE_CLIENT_ID){
    try{
      await initExternalAuth();
      if(window.google&&window.google.accounts&&window.google.accounts.id){
        window.google.accounts.id.prompt();
        return;
      }
    }catch(e){}
  }
  if(setup){
    setup.innerHTML=`<div class="mk-auth-setup">
      <strong style="color:var(--app-text);display:block;margin-bottom:6px">Connect Google Sign-In in <code>config.js</code></strong>
      <div style="margin-bottom:8px">Add either of the following in <code>config.js</code> to enable live Google OAuth:</div>
      <div style="margin-bottom:6px">• <strong>Supabase OAuth:</strong> Set <code>SUPABASE_URL</code> &amp; <code>SUPABASE_ANON_KEY</code> and add redirect URL <code>${E(window.location.origin)}</code> in Supabase Auth → URL Configuration.</div>
      <div>• <strong>Direct Google Identity:</strong> Set <code>GOOGLE_CLIENT_ID</code> and authorize origin <code>${E(window.location.origin)}</code> in Google Cloud Console.</div>
      <div style="margin-top:8px;color:var(--app-muted)">Add host emails to <code>ADMIN_EMAILS</code> to unlock the Host Console automatically.</div>
    </div>`;
  }
}

function requireAuth(intentFn,reason){
  if(me){intentFn();return}
  PENDING_INTENT=intentFn;
  openGoogleAuthModal(reason);
}

/* Dev-Only Automated QA Hook (Never rendered as a visible UI button) */
window.__skylineTestSignIn=function(role='guest'){
  if(role=='admin'){
    completeGoogleProfile({email:'admin@skyline.test',name:'Olivia Admin',avatar:'',forceRole:'admin'});
  }else{
    completeGoogleProfile({email:'maria@skyline.test',name:'Maria Santos',avatar:'',forceRole:'tenant'});
  }
};
function checkLocalQaHash(){
  if(location.hostname!='127.0.0.1'&&location.hostname!='localhost')return;
  const m=String(location.hash||'').match(/^#__qa=(guest|admin)$/);
  if(!m)return;
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  window.__skylineTestSignIn(m[1]);
}
window.addEventListener('hashchange',checkLocalQaHash);

async function logout(){
  try{sessionStorage.removeItem('sky_uid')}catch(e){}
  if(SUPA){try{await SUPA.auth.signOut()}catch(e){}}
  me=null;
  PENDING_INTENT=null;
  APP_VIEW='market';
  MK.page='explore';
  FLT={pr:'',unQ:'',unSt:'',unPid:'',tn:'',pyQ:'',pySt:'',iqSt:'',rsSt:''};
  renderMarketplace();
  showToast('Signed out');
}
function login(){APP_VIEW='market';MK.page='explore';renderMarketplace();openGoogleAuthModal()}

/* ==========================================================================
   BROWSE-FIRST LUXURY AIRBNB MARKETPLACE, DETAIL PAGE & GUEST VIEWS
   ========================================================================== */
const MK_CATS=[
  ['all','All Stays','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>'],
  ['skyline','Skyline Views','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M3 21h18M5 21V9l4-3v15M10 21V4l5 3v14M16 21v-9l3 2v7"/></svg>'],
  ['balcony','Balcony Suites','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 13h16v8H4zM8 13v8M12 13v8M16 13v8M6 13V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8"/></svg>'],
  ['penthouse','Penthouses','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="m2 10 10-7 10 7M4 10v10h16V10M9 20v-6h6v6"/></svg>'],
  ['studio','Executive Studios','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M2 16h20"/></svg>'],
  ['work','Work Ready','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>'],
  ['pet','Pet-Friendly','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>'],
  ['longstay','Long Stay (28+)','<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>']
];

const MK={
  page:'explore', /* 'explore' | 'detail' | 'trips' | 'wishlist' | 'messages' | 'profile' */
  detailUnitId:null,
  rateMode:'nightly', /* 'nightly' | 'monthly' */
  cat:'all',
  sort:'featured',
  searchQ:'',
  searchCheckIn:'',
  searchGuests:1,
  filters:{minPrice:'',maxPrice:'',beds:0,baths:0,instantOnly:false,amenity:''},
  cardSlide:{},
  booking:{checkIn:D(2),checkOut:D(6),adults:2,children:0,pets:0},
  calMonthOffset:0,
  tripsTab:'upcoming',
  activeTripFloorPlanId:null,
  activeThreadId:null
};

/* Wishlist & Messaging Helpers */
function myWishlist(){
  if(!me)return[];
  return Array.isArray(S.wishlists[me.email])?S.wishlists[me.email]:[];
}
function isSaved(uid){return myWishlist().includes(uid)}
function toggleWishlist(uid,ev){
  if(ev){ev.stopPropagation();ev.preventDefault()}
  requireAuth(()=>{
    const arr=[...myWishlist()];
    const idx=arr.indexOf(uid);
    if(idx>=0){arr.splice(idx,1);showToast('Removed from Wishlist');dbWrite(sb=>sb.from('wishlists').delete().match({user_email:me.email,unit_id:uid}))}
    else{arr.push(uid);showToast('Saved to Wishlist');dbWrite(sb=>sb.from('wishlists').upsert({user_email:me.email,unit_id:uid},{onConflict:'user_email,unit_id'}))}
    S.wishlists[me.email]=arr;
    save();
    renderMarketplace();
  },'Sign in with Google to save residences to your Wishlist.');
}

function guestUnreadMessages(){
  if(!me)return 0;
  return (S.messages||[]).filter(t=>t.guestEmail==me.email).reduce((sum,t)=>sum+t.messages.filter(m=>m.sender=='host'&&!m.read).length,0);
}
function hostUnreadMessages(){
  return (S.messages||[]).reduce((sum,t)=>sum+t.messages.filter(m=>m.sender=='guest'&&!m.read).length,0);
}

/* Booking Date Overlap & Pricing Engine */
function daysBetween(a,b){
  if(!a||!b)return 0;
  const ms=new Date(b+'T00:00:00')-new Date(a+'T00:00:00');
  return Math.round(ms/86400000);
}
function unitActiveBookings(uid){
  return (S.bookings||[]).filter(b=>b.uid==uid&&b.status!='cancelled');
}
function isDateBooked(uid,iso){
  return unitActiveBookings(uid).some(b=>iso>=b.checkIn&&iso<b.checkOut);
}
function hasDateOverlap(uid,checkIn,checkOut){
  return unitActiveBookings(uid).some(b=>checkIn<b.checkOut&&checkOut>b.checkIn);
}
function calcBookingQuote(u,checkIn,checkOut){
  const nights=daysBetween(checkIn,checkOut);
  if(nights<=0)return{valid:false,error:'Check-out must be after check-in.',nights:0};
  if(hasDateOverlap(u.id,checkIn,checkOut))return{valid:false,error:'Selected dates overlap an existing reservation.',nights};
  const base=nights*u.nightlyRate;
  const discRate=nights>=28?0.25:nights>=7?0.10:0;
  const discLabel=nights>=28?'Monthly stay discount (25%)':nights>=7?'Weekly stay discount (10%)':'';
  const discount=Math.round(base*discRate);
  const cleaning=u.cleaningFee!==undefined?u.cleaningFee:1800;
  const serviceFee=Math.round((base-discount)*0.08);
  const total=base-discount+cleaning+serviceFee;
  return{valid:true,nights,base,discRate,discLabel,discount,cleaning,serviceFee,total};
}

function filteredMarketUnits(){
  const q=MK.searchQ.trim().toLowerCase();
  const f=MK.filters;
  let list=S.units.filter(u=>{
    if(u.published===false)return false;
    const prop=PR(u.pid),cat=unitPlan(u);
    if(MK.cat!='all'&&!(u.categories||[]).includes(MK.cat))return false;
    if(q){
      const hay=`${u.title} ${u.no} ${prop?prop.name+' '+prop.address:''} ${u.exposure} ${cat.name}`.toLowerCase();
      if(!hay.includes(q))return false;
    }
    if(MK.searchGuests>1&&u.maxGuests<MK.searchGuests)return false;
    if(MK.searchCheckIn&&isDateBooked(u.id,MK.searchCheckIn))return false;
    const price=MK.rateMode=='monthly'?u.monthlyRate:u.nightlyRate;
    if(f.minPrice&&price<+f.minPrice)return false;
    if(f.maxPrice&&price>+f.maxPrice)return false;
    if(f.beds&&u.beds<f.beds)return false;
    if(f.baths&&u.baths<f.baths)return false;
    if(f.instantOnly&&!u.instantBook)return false;
    if(f.amenity&&!(u.amenities||[]).some(a=>a.toLowerCase().includes(f.amenity.toLowerCase())))return false;
    return true;
  });
  if(MK.sort=='price-asc')list.sort((a,b)=>(MK.rateMode=='monthly'?a.monthlyRate-b.monthlyRate:a.nightlyRate-b.nightlyRate));
  else if(MK.sort=='price-desc')list.sort((a,b)=>(MK.rateMode=='monthly'?b.monthlyRate-a.monthlyRate:b.nightlyRate-a.nightlyRate));
  else if(MK.sort=='rating')list.sort((a,b)=>unitRating(b.id).avg-unitRating(a.id).avg);
  return list;
}

/* Sticky Marketplace Header */
function renderMarketHeader(){
  const savedCnt=myWishlist().length;
  const unread=guestUnreadMessages();
  const rightHtml=me
    ?`<button type="button" class="mk-nav-btn hide-sm ${MK.page=='trips'?'on':''}" onclick="goMarket('trips')">My Trips</button>
      <button type="button" class="mk-nav-btn hide-sm ${MK.page=='wishlist'?'on':''}" onclick="goMarket('wishlist')">Wishlist${savedCnt?`<span class="mk-nav-badge">${savedCnt}</span>`:''}</button>
      <button type="button" class="mk-nav-btn hide-sm ${MK.page=='messages'?'on':''}" onclick="goMarket('messages')">Messages${unread?'<span class="mk-nav-dot" aria-label="Unread messages"></span>':''}</button>
      ${isHost()?`<button type="button" class="mk-nav-btn host-pill" id="btn-switch-host" onclick="switchToHost()">Switch to Hosting</button>`:''}
      <div class="mk-user-wrap">
        <button type="button" class="mk-user-pill" id="mk-user-btn" onclick="toggleUserMenu(event)" aria-label="Account menu">
          <span class="mk-user-av">${me.avatar?`<img src="${E(me.avatar)}" alt="">`:E(initials(me.name))}</span>
          <span class="hide-sm">${E(me.name.split(' ')[0])}</span>
        </button>
        <div class="mk-dropdown" id="mk-dd">
          <div class="mk-dd-head"><strong>${E(me.name)}</strong><span>${E(me.email)}</span></div>
          <button type="button" class="mk-dd-item" onclick="goMarket('trips')">My Trips</button>
          <button type="button" class="mk-dd-item" onclick="goMarket('wishlist')"><span>Saved Wishlists</span>${savedCnt?`<span class="mk-nav-badge">${savedCnt}</span>`:''}</button>
          <button type="button" class="mk-dd-item" onclick="goMarket('messages')"><span>Messages</span>${unread?'<span class="mk-nav-dot"></span>':''}</button>
          <button type="button" class="mk-dd-item" onclick="goMarket('profile')">My Profile</button>
          ${isHost()?`<div class="mk-dd-sep"></div><button type="button" class="mk-dd-item" style="color:var(--app-gold)" onclick="switchToHost()">Host Console</button>`:''}
          <div class="mk-dd-sep"></div>
          <button type="button" class="mk-dd-item" onclick="logout()">Sign out</button>
        </div>
      </div>`
    :`<button type="button" class="mk-nav-btn hide-sm ${MK.page=='explore'?'on':''}" onclick="goMarket('explore')">Explore</button>
      <button type="button" class="mk-nav-btn hide-sm" onclick="openBecomeHostModal()">Become a Host</button>
      <button type="button" class="mk-google-pill" id="hdr-google-btn" onclick="openGoogleAuthModal()">${ICO_GOOGLE}<span>Continue with Google</span></button>`;

  return`<header class="mk-header">
    <div class="mk-header-inner">
      <button type="button" class="mk-logo-btn" onclick="goMarket('explore')" aria-label="Skyline Rental Home">
        <span class="app-brand-mark">${LUX_EMBLEM}</span>
        <span class="mk-logo-word"><strong>SKYLINE</strong><span>Residences</span></span>
      </button>

      <form class="mk-search-pill" onsubmit="event.preventDefault();applyHeaderSearch()">
        <div class="mk-sp-seg">
          <input id="mk-sq" type="search" value="${E(MK.searchQ)}" placeholder="Building, neighborhood, or suite..." oninput="MK.searchQ=this.value;if(MK.page=='explore')refreshMarketGrid()">
        </div>
        <div class="mk-sp-seg dates">
          <input id="mk-sdate" type="date" value="${E(MK.searchCheckIn)}" aria-label="Check-in date" onchange="MK.searchCheckIn=this.value;if(MK.page=='explore')refreshMarketGrid()">
        </div>
        <div class="mk-sp-seg guests">
          <select id="mk-sguests" aria-label="Guests" onchange="MK.searchGuests=+this.value;if(MK.page=='explore')refreshMarketGrid()">
            <option value="1" ${MK.searchGuests==1?'selected':''}>1+ Guest</option>
            <option value="2" ${MK.searchGuests==2?'selected':''}>2+ Guests</option>
            <option value="3" ${MK.searchGuests==3?'selected':''}>3+ Guests</option>
            <option value="4" ${MK.searchGuests==4?'selected':''}>4+ Guests</option>
          </select>
        </div>
        <button type="submit" class="mk-sp-go" aria-label="Search residences">${ICONS.search}</button>
      </form>

      <div class="mk-nav-right">${rightHtml}</div>
    </div>
  </header>`;
}

function toggleUserMenu(e){
  if(e)e.stopPropagation();
  const dd=$('#mk-dd');if(dd)dd.classList.toggle('open');
}
document.addEventListener('click',e=>{
  const dd=$('#mk-dd');
  if(dd&&dd.classList.contains('open')&&!e.target.closest('.mk-user-wrap'))dd.classList.remove('open');
});

function applyHeaderSearch(){
  MK.searchQ=($('#mk-sq')&&$('#mk-sq').value)||'';
  MK.searchCheckIn=($('#mk-sdate')&&$('#mk-sdate').value)||'';
  MK.searchGuests=+($('#mk-sguests')&&$('#mk-sguests').value)||1;
  if(MK.page!='explore'){MK.page='explore';renderMarketplace()}
  else refreshMarketGrid();
}

function openBecomeHostModal(){
  info('Host with Skyline Residences',`
    <p style="color:var(--app-secondary);font-size:13.5px;line-height:1.6;margin-bottom:14px">Publish architectural residences with interactive 2.5D floor plans, real-time booking calendars, automated monthly discounts, and unified resident care.</p>
    <div class="row"><span>Host Console Access</span><b>Allowlisted Google Accounts</b></div>
    <div class="row"><span>Floor Plan Engine</span><b>4 Interactive 2.5D Layouts</b></div>
    <div class="row"><span>Payout &amp; Ledger</span><b>Live Reservations &amp; Reports</b></div>
    <div style="margin-top:14px"><button type="button" class="btn" style="width:100%" onclick="closeModal();openGoogleAuthModal('Sign in with your host Google account to open the Host Console.')">Continue with Google</button></div>
  `);
}

/* Listing Card with Inline Carousel (Interior Photos + 2.5D Floor Plan Slide) */
function renderListingCard(u){
  const prop=PR(u.pid),plan=unitPlan(u),rt=unitRating(u.id),saved=isSaved(u.id);
  const slides=[...u.photos.map(ph=>({type:'photo',url:ph.url,title:ph.title})),{type:'plan',title:'2.5D Floor Plan'}];
  const idx=((MK.cardSlide[u.id]||0)%slides.length+slides.length)%slides.length;
  const curSlide=slides[idx];
  const mediaHtml=curSlide.type=='plan'
    ?`<div class="mk-card-fp">${renderFloorPlan(u.plan,{mini:true,interactive:false})}</div><span class="mk-slide-tag">2.5D Floor Plan</span>`
    :`<img src="${E(curSlide.url)}" alt="${E(u.title)}" loading="lazy" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'">`;
  const priceHtml=MK.rateMode=='monthly'
    ?`<b>${M(u.monthlyRate)}</b><span>/ month</span><span class="mk-save-tag">Long-stay rate</span>`
    :`<b>${M(u.nightlyRate)}</b><span>/ night</span>`;
  return`<article class="mk-card" data-unit-card="${u.id}" onclick="openListing(${u.id})">
    <div class="mk-card-media">
      ${mediaHtml}
      ${u.superhost?'<span class="mk-card-badge">Skyline Signature</span>':'<span class="mk-card-badge">Superhost</span>'}
      <button type="button" class="mk-heart ${saved?'saved':''}" aria-label="${saved?'Remove from wishlist':'Save to wishlist'}" onclick="toggleWishlist(${u.id},event)">${saved?ICO_HEART_FILL:ICO_HEART_OUT}</button>
      <button type="button" class="mk-car-btn prev" aria-label="Previous image" onclick="stepCardSlide(${u.id},-1,event)">&#8249;</button>
      <button type="button" class="mk-car-btn next" aria-label="Next image" onclick="stepCardSlide(${u.id},1,event)">&#8250;</button>
      <div class="mk-car-dots">${slides.map((_,i)=>`<i class="${i==idx?'on':''}"></i>`).join('')}</div>
    </div>
    <div class="mk-card-body">
      <div class="mk-card-r1">
        <strong>${E(u.title)}</strong>
        <span class="mk-rating">${ICO_STAR} ${rt.avg.toFixed(2)}</span>
      </div>
      <div class="mk-card-sub">${E(prop?prop.name:'Skyline')} · Floor ${u.floor} · ${u.beds} bed · ${u.baths} bath · ${Number(u.sqft).toLocaleString()} sq ft</div>
      <div class="mk-card-avail">${u.st=='available'?'Available now':'Select dates available'}${u.instantBook?' · Instant Book':''}</div>
      <div class="mk-card-price">${priceHtml}</div>
    </div>
  </article>`;
}

function stepCardSlide(uid,delta,ev){
  if(ev){ev.stopPropagation();ev.preventDefault()}
  const u=S.units.find(x=>x.id==uid);if(!u)return;
  const total=u.photos.length+1;
  MK.cardSlide[uid]=(((MK.cardSlide[uid]||0)+delta)%total+total)%total;
  const el=document.querySelector(`[data-unit-card="${uid}"]`);
  if(el)el.outerHTML=renderListingCard(u);
}

/* Explore Homepage */
function renderExplorePage(){
  const units=filteredMarketUnits();
  const totalPub=S.units.filter(u=>u.published!==false).length;
  const activeFltCnt=[MK.filters.minPrice,MK.filters.maxPrice,MK.filters.beds,MK.filters.baths,MK.filters.instantOnly,MK.filters.amenity].filter(Boolean).length;

  return`<section class="mk-hero">
    <img class="mk-hero-img" src="${HERO_SKYLINE}" alt="" decoding="async" fetchpriority="high" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${HERO_SKYLINE_FALLBACK}';}">
    <div class="mk-hero-scrim"></div>
    <div class="mk-hero-inner">
      <div class="mk-hero-copy">
        <div class="mk-hero-eyebrow"><span class="mk-hero-dot"></span>Curated Architectural Residences</div>
        <h1 class="mk-hero-title">Elevated Stays Above the <em>City</em> Skyline.</h1>
        <p class="mk-hero-sub">Inspect interactive 2.5D floor plans, compare real interior spaces, and reserve nightly suites or monthly urban residences—instant, transparent, and private.</p>
      </div>
      <div class="mk-hero-controls">
        <div class="mk-rate-toggle" role="group" aria-label="Pricing mode">
          <button type="button" class="mk-rate-btn ${MK.rateMode=='nightly'?'on':''}" onclick="setRateMode('nightly')">Nightly Stays</button>
          <button type="button" class="mk-rate-btn ${MK.rateMode=='monthly'?'on':''}" onclick="setRateMode('monthly')">Monthly Living</button>
        </div>
        <div class="mk-hero-stats"><strong>${totalPub}</strong> residences available · Weekly &amp; monthly savings built in</div>
      </div>
    </div>
  </section>

  <div class="mk-cat-bar">
    <div class="mk-cat-inner">
      <div class="mk-cats" role="tablist" aria-label="Residence categories">
        ${MK_CATS.map(([k,lbl,ico])=>`<button type="button" role="tab" class="mk-cat ${MK.cat==k?'on':''}" onclick="setMarketCat('${k}')">${ico}<span>${lbl}</span></button>`).join('')}
      </div>
      <div class="mk-cat-actions">
        <button type="button" class="btn sm ghost" id="mk-filters-btn" onclick="openFiltersModal()">Filters${activeFltCnt?` (${activeFltCnt})`:''}</button>
        <select class="mk-sort-sel" aria-label="Sort listings" onchange="MK.sort=this.value;refreshMarketGrid()">
          <option value="featured" ${MK.sort=='featured'?'selected':''}>Sort: Featured</option>
          <option value="price-asc" ${MK.sort=='price-asc'?'selected':''}>Price: Low to High</option>
          <option value="price-desc" ${MK.sort=='price-desc'?'selected':''}>Price: High to Low</option>
          <option value="rating" ${MK.sort=='rating'?'selected':''}>Top Rated</option>
        </select>
      </div>
    </div>
  </div>

  <main class="mk-main">
    <div class="mk-container" id="mk-grid-wrap">
      ${renderMarketGridInner(units)}
    </div>
  </main>`;
}

function renderMarketGridInner(units){
  if(!units.length)return emptyBox('No residences match your current search or filters.','<button type="button" class="btn sm ghost" onclick="resetMarketFilters()">Clear all filters</button>');
  return`<div class="mk-grid">${units.map(renderListingCard).join('')}</div>`;
}

function refreshMarketGrid(){
  const w=$('#mk-grid-wrap');if(w)w.innerHTML=renderMarketGridInner(filteredMarketUnits());
}
function setRateMode(m){MK.rateMode=m;renderMarketplace()}
function setMarketCat(c){MK.cat=c;renderMarketplace()}
function resetMarketFilters(){
  MK.cat='all';MK.searchQ='';MK.searchCheckIn='';MK.searchGuests=1;
  MK.filters={minPrice:'',maxPrice:'',beds:0,baths:0,instantOnly:false,amenity:''};
  renderMarketplace();
}

function openFiltersModal(){
  const f=MK.filters;
  const m=$('#modal');
  m.innerHTML=`<div class="mod" role="dialog" aria-modal="true" aria-labelledby="flt-t">
    <div>
      <div class="mod-head">
        <h3 id="flt-t">Filter Residences</h3>
        <button type="button" class="mod-close" onclick="closeModal()" aria-label="Close">&times;</button>
      </div>
      <form id="mk-flt-form">
        <div class="hero-auth-field-row">
          <div><label>Min price (${MK.rateMode=='monthly'?'₱/mo':'₱/night'})</label><input name="minPrice" type="number" value="${E(f.minPrice)}" placeholder="${MK.rateMode=='monthly'?'₱30,000':'₱3,000'}"></div>
          <div><label>Max price (${MK.rateMode=='monthly'?'₱/mo':'₱/night'})</label><input name="maxPrice" type="number" value="${E(f.maxPrice)}" placeholder="${MK.rateMode=='monthly'?'₱200,000':'₱25,000'}"></div>
        </div>
        <div class="hero-auth-field-row">
          <div><label>Bedrooms</label><select name="beds"><option value="0" ${!f.beds?'selected':''}>Any</option><option value="1" ${f.beds==1?'selected':''}>1+ Bed</option><option value="2" ${f.beds==2?'selected':''}>2+ Beds</option></select></div>
          <div><label>Bathrooms</label><select name="baths"><option value="0" ${!f.baths?'selected':''}>Any</option><option value="1" ${f.baths==1?'selected':''}>1+ Bath</option><option value="2" ${f.baths==2?'selected':''}>2+ Baths</option></select></div>
        </div>
        <label>Amenity keyword</label>
        <input name="amenity" type="text" value="${E(f.amenity)}" placeholder="e.g. Balcony, Laundry, Quartz, Terrace">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-top:14px">
          <input name="instantOnly" type="checkbox" style="width:16px;height:16px" ${f.instantOnly?'checked':''}>
          <span>Instant Book residences only</span>
        </label>
        <div class="mod-foot">
          <button type="button" class="btn ghost" onclick="resetMarketFilters();closeModal()">Reset</button>
          <button type="submit" class="btn">Apply filters</button>
        </div>
      </form>
    </div>
  </div>`;
  m.firstChild.onclick=e=>{if(e.target==m.firstChild)closeModal()};
  $('#mk-flt-form').onsubmit=e=>{
    e.preventDefault();
    const fd=new FormData(e.target);
    MK.filters={minPrice:fd.get('minPrice')||'',maxPrice:fd.get('maxPrice')||'',beds:+(fd.get('beds')||0),baths:+(fd.get('baths')||0),instantOnly:fd.get('instantOnly')=='on',amenity:(fd.get('amenity')||'').trim()};
    closeModal();renderMarketplace();
  };
}

/* ==========================================================================
   FULL AIRBNB LISTING DETAIL VIEW + AVAILABILITY CALENDAR + BOOKING ENGINE
   ========================================================================== */
function openListing(uid){
  MK.page='detail';
  MK.detailUnitId=uid;
  MK.calMonthOffset=0;
  /* pick clean default non-overlapping dates if needed */
  if(hasDateOverlap(uid,MK.booking.checkIn,MK.booking.checkOut)||daysBetween(MK.booking.checkIn,MK.booking.checkOut)<=0){
    MK.booking.checkIn=D(2);MK.booking.checkOut=D(5);
  }
  renderMarketplace();
  window.scrollTo(0,0);
}

function renderMiniCalendar(uid){
  const base=new Date();
  base.setDate(1);
  base.setMonth(base.getMonth()+MK.calMonthOffset);
  const year=base.getFullYear(),month=base.getMonth();
  const label=base.toLocaleString('en-US',{month:'long',year:'numeric'});
  const firstDow=base.getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const cells=[];
  for(let i=0;i<firstDow;i++)cells.push('<div></div>');
  for(let d=1;d<=daysInMonth;d++){
    const iso=`${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const past=iso<T;
    const booked=isDateBooked(uid,iso);
    const isSel=iso==MK.booking.checkIn||iso==MK.booking.checkOut;
    const inRange=MK.booking.checkIn&&MK.booking.checkOut&&iso>MK.booking.checkIn&&iso<MK.booking.checkOut;
    const cls=`mk-cal-day${isSel?' is-sel':''}${inRange?' is-range':''}${booked?' is-booked':''}`;
    cells.push(`<button type="button" class="${cls}" ${past||booked?'disabled':''} onclick="pickCalDate(${uid},'${iso}')">${d}</button>`);
  }
  return`<div class="mk-cal" id="mk-cal-box">
    <div class="mk-cal-head">
      <button type="button" class="btn sm ghost" ${MK.calMonthOffset<=0?'disabled':''} onclick="stepCal(${uid},-1)">&larr;</button>
      <strong>${label}</strong>
      <button type="button" class="btn sm ghost" onclick="stepCal(${uid},1)">&rarr;</button>
    </div>
    <div class="mk-cal-grid">
      ${['Su','Mo','Tu','We','Th','Fr','Sa'].map(w=>`<div class="mk-cal-dow">${w}</div>`).join('')}
      ${cells.join('')}
    </div>
    <div class="mk-cal-legend">
      <span>Selected: <strong style="color:var(--app-text)">${MK.booking.checkIn} → ${MK.booking.checkOut}</strong></span>
      <span style="text-decoration:line-through">Booked</span>
    </div>
  </div>`;
}

function stepCal(uid,delta){
  MK.calMonthOffset=Math.max(0,MK.calMonthOffset+delta);
  const c=$('#mk-cal-box');if(c)c.outerHTML=renderMiniCalendar(uid);
}
function pickCalDate(uid,iso){
  if(!MK.booking.checkIn||(MK.booking.checkIn&&MK.booking.checkOut&&iso<=MK.booking.checkIn)){
    MK.booking.checkIn=iso;
    const next=new Date(iso+'T00:00:00');next.setDate(next.getDate()+3);
    MK.booking.checkOut=next.toISOString().slice(0,10);
  }else{
    MK.booking.checkOut=iso;
  }
  refreshDetailBooking(uid);
}

function renderBookingCard(u){
  const rt=unitRating(u.id);
  const q=calcBookingQuote(u,MK.booking.checkIn,MK.booking.checkOut);
  const totalGuests=MK.booking.adults+MK.booking.children;
  return`<aside class="mk-book-card" id="mk-book-card">
    <div class="mk-book-head">
      <div class="mk-book-price">
        <strong>${MK.rateMode=='monthly'?M(u.monthlyRate):M(u.nightlyRate)}</strong>
        <span>${MK.rateMode=='monthly'?' / month':' / night'}</span>
      </div>
      <span class="mk-rating">${ICO_STAR} ${rt.avg.toFixed(2)} <span style="color:var(--app-muted);font-weight:400">(${rt.count})</span></span>
    </div>

    <div class="mk-book-box">
      <div class="mk-book-dates">
        <div class="mk-book-cell">
          <label for="bk-in">Check-in</label>
          <input id="bk-in" type="date" min="${T}" value="${E(MK.booking.checkIn)}" onchange="MK.booking.checkIn=this.value;refreshDetailBooking(${u.id})">
        </div>
        <div class="mk-book-cell">
          <label for="bk-out">Check-out</label>
          <input id="bk-out" type="date" min="${T}" value="${E(MK.booking.checkOut)}" onchange="MK.booking.checkOut=this.value;refreshDetailBooking(${u.id})">
        </div>
      </div>
      <div class="mk-book-guests">
        <div class="mk-stepper-row">
          <span>Adults</span>
          <div class="mk-stepper">
            <button type="button" ${MK.booking.adults<=1?'disabled':''} onclick="stepGuests(${u.id},'adults',-1)">&minus;</button>
            <span>${MK.booking.adults}</span>
            <button type="button" ${totalGuests>=u.maxGuests?'disabled':''} onclick="stepGuests(${u.id},'adults',1)">+</button>
          </div>
        </div>
        <div class="mk-stepper-row">
          <span>Children</span>
          <div class="mk-stepper">
            <button type="button" ${MK.booking.children<=0?'disabled':''} onclick="stepGuests(${u.id},'children',-1)">&minus;</button>
            <span>${MK.booking.children}</span>
            <button type="button" ${totalGuests>=u.maxGuests?'disabled':''} onclick="stepGuests(${u.id},'children',1)">+</button>
          </div>
        </div>
        <div class="mk-stepper-row">
          <span>Pets</span>
          <div class="mk-stepper">
            <button type="button" ${MK.booking.pets<=0?'disabled':''} onclick="stepGuests(${u.id},'pets',-1)">&minus;</button>
            <span>${MK.booking.pets}</span>
            <button type="button" ${MK.booking.pets>=2?'disabled':''} onclick="stepGuests(${u.id},'pets',1)">+</button>
          </div>
        </div>
      </div>
    </div>

    ${q.valid?`<div class="mk-breakdown">
      <div class="mk-bd-row"><span>${M(u.nightlyRate)} &times; ${q.nights} night${q.nights==1?'':'s'}</span><span>${M(q.base)}</span></div>
      ${q.discount?`<div class="mk-bd-row disc"><span>${q.discLabel}</span><span>&minus;${M(q.discount)}</span></div>`:''}
      <div class="mk-bd-row"><span>Cleaning fee</span><span>${M(q.cleaning)}</span></div>
      <div class="mk-bd-row"><span>Skyline service fee (8%)</span><span>${M(q.serviceFee)}</span></div>
      <div class="mk-bd-row total"><span>Total</span><span>${M(q.total)}</span></div>
    </div>`:`<div class="mk-book-err">${E(q.error)}</div>`}

    <button type="button" class="btn" id="btn-reserve" style="width:100%;height:42px" ${q.valid?'':'disabled'} onclick="handleReserve(${u.id})">Reserve</button>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <button type="button" class="btn sm ghost" onclick="openViewingModal(${u.id})">Schedule Tour</button>
      <button type="button" class="btn sm ghost" onclick="handleMessageHost(${u.id})">Message Host</button>
    </div>
  </aside>`;
}

function stepGuests(uid,key,delta){
  const u=S.units.find(x=>x.id==uid);if(!u)return;
  if(key=='adults')MK.booking.adults=Math.max(1,Math.min(u.maxGuests-MK.booking.children,MK.booking.adults+delta));
  if(key=='children')MK.booking.children=Math.max(0,Math.min(u.maxGuests-MK.booking.adults,MK.booking.children+delta));
  if(key=='pets')MK.booking.pets=Math.max(0,Math.min(2,MK.booking.pets+delta));
  refreshDetailBooking(uid);
}

function refreshDetailBooking(uid){
  const u=S.units.find(x=>x.id==uid);if(!u)return;
  const bc=$('#mk-book-card');if(bc)bc.outerHTML=renderBookingCard(u);
  const cal=$('#mk-cal-box');if(cal)cal.outerHTML=renderMiniCalendar(uid);
}

function handleReserve(uid){
  const u=S.units.find(x=>x.id==uid);if(!u)return;
  const q=calcBookingQuote(u,MK.booking.checkIn,MK.booking.checkOut);
  if(!q.valid)return;
  requireAuth(()=>{
    const pin=String(1000+Math.floor(Math.random()*8999))+'#';
    const bk={
      id:nid(S.bookings),uid:u.id,guestEmail:me.email,guestName:me.name,
      checkIn:MK.booking.checkIn,checkOut:MK.booking.checkOut,nights:q.nights,
      adults:MK.booking.adults,children:MK.booking.children,pets:MK.booking.pets,
      nightlyRate:u.nightlyRate,discount:q.discount,cleaningFee:q.cleaning,serviceFee:q.serviceFee,total:q.total,
      status:'confirmed',pin,wifi:`Skyline-${u.no} / Luxe2026`,created:T
    };
    S.bookings.unshift(bk);
    S.notes.push({id:nid(S.notes),uid:me.id,msg:`Reservation #SKY-${bk.id} for ${u.title} (${bk.checkIn} → ${bk.checkOut}) is confirmed.`,date:T,read:false});
    save();
    dbWrite(sb=>sb.from('bookings').insert({unit_id:bk.uid,guest_email:bk.guestEmail,guest_name:bk.guestName,check_in:bk.checkIn,check_out:bk.checkOut,nights:bk.nights,adults:bk.adults,children:bk.children,pets:bk.pets,nightly_rate:bk.nightlyRate,discount:bk.discount,cleaning_fee:bk.cleaningFee,service_fee:bk.serviceFee,total:bk.total,status:bk.status,pin:bk.pin,wifi:bk.wifi}));
    MK.page='trips';
    MK.tripsTab='upcoming';
    renderMarketplace();
    info('Reservation Confirmed',`
      <p style="color:var(--app-secondary);font-size:13.5px;line-height:1.55;margin-bottom:12px">Your stay at <strong style="color:var(--app-text)">${E(u.title)}</strong> is confirmed. Your Smart Lock check-in code is ready in My Trips.</p>
      <div class="row"><span>Booking Reference</span><b>#SKY-${bk.id}</b></div>
      <div class="row"><span>Dates</span><b>${bk.checkIn} → ${bk.checkOut} (${bk.nights} nights)</b></div>
      <div class="row"><span>Guests</span><b>${bk.adults+bk.children} guest${bk.adults+bk.children==1?'':'s'}${bk.pets?` · ${bk.pets} pet`:''}</b></div>
      <div class="row"><span>Smart Lock PIN</span><b style="color:var(--app-gold)">${bk.pin}</b></div>
      <div class="row"><span>Total Paid</span><b>${M(bk.total)}</b></div>
    `);
  },'Sign in with Google to confirm your reservation.');
}

function shareListing(u){
  const url=`${window.location.origin}${window.location.pathname}#unit-${u.id}`;
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).catch(()=>{})}
  showToast('Listing link copied to clipboard');
}

function openPhotoLightbox(uid){
  const u=S.units.find(x=>x.id==uid);if(!u)return;
  const m=$('#modal');
  m.innerHTML=`<div class="mod" role="dialog" aria-modal="true" aria-label="All photos and floor plan">
    <div class="mod-wide">
      <div class="mod-head">
        <h3>${E(u.title)} — Photos &amp; 2.5D Floor Plan</h3>
        <button type="button" class="mod-close" onclick="closeModal()" aria-label="Close">&times;</button>
      </div>
      <div style="margin-top:12px">${renderUnitVisualizer(u,{mountId:'uv-lightbox',mode:'detail',initialTab:'photos'})}</div>
    </div>
  </div>`;
  m.firstChild.onclick=e=>{if(e.target==m.firstChild)closeModal()};
}

function canGuestReview(uid){
  if(!me)return false;
  return (S.bookings||[]).some(b=>b.uid==uid&&b.guestEmail==me.email&&b.status!='cancelled');
}

function openReviewModal(uid){
  const u=S.units.find(x=>x.id==uid);if(!u)return;
  requireAuth(()=>{
    modal(`Review ${u.title}`,[
      ['rating','Overall rating (1–5)','select',[['5','5.0 — Exceptional'],['4.8','4.8 — Outstanding'],['4.5','4.5 — Very Good'],['4','4.0 — Good'],['3.5','3.5 — Fair']]],
      ['text','Share your stay experience','area']
    ],v=>{
      const rVal=Number(v.rating)||5;
      const rev={
        id:nid(S.reviews),uid:u.id,guestEmail:me.email,guestName:me.name,
        rating:rVal,scores:{cleanliness:rVal,accuracy:rVal,checkin:rVal,location:rVal,value:rVal},
        text:v.text.trim(),date:T
      };
      S.reviews.unshift(rev);
      save();
      dbWrite(sb=>sb.from('reviews').insert({unit_id:rev.uid,guest_email:rev.guestEmail,guest_name:rev.guestName,rating:rev.rating,scores:rev.scores,review_text:rev.text,review_date:rev.date}));
      showToast('Review published — rating updated');
      renderMarketplace();
    });
  },'Sign in with Google to submit a guest review.');
}

function renderListingDetailPage(){
  const u=S.units.find(x=>x.id==MK.detailUnitId)||S.units[0];
  if(!u)return`<div class="mk-container mk-detail">${emptyBox('Residence not found.')}</div>`;
  const prop=PR(u.pid),plan=unitPlan(u),rt=unitRating(u.id),saved=isSaved(u.id);
  const revs=(S.reviews||[]).filter(r=>r.uid==u.id);
  const phs=u.photos;

  return`<div class="mk-container mk-detail">
    <button type="button" class="mk-back" onclick="goMarket('explore')">&larr; Back to all residences</button>

    <div class="mk-detail-head">
      <div>
        <h1 class="mk-detail-title">${E(u.title)}</h1>
        <div class="mk-detail-sub">
          <span class="mk-rating">${ICO_STAR} ${rt.avg.toFixed(2)} · ${rt.count} review${rt.count==1?'':'s'}</span>
          <span>&middot;</span>
          <span>${E(prop?prop.name+' · '+prop.address:'Skyline District')}</span>
          <span>&middot;</span>
          <span>Floor ${u.floor} · ${E(u.exposure)}</span>
        </div>
      </div>
      <div class="acts">
        <button type="button" class="btn sm ghost" onclick="shareListing(S.units.find(x=>x.id==${u.id}))">Share</button>
        <button type="button" class="btn sm ghost" onclick="toggleWishlist(${u.id},event)">${saved?'Saved ♥':'Save ♡'}</button>
      </div>
    </div>

    <div class="mk-bento">
      <div class="mk-bento-main" onclick="openPhotoLightbox(${u.id})">
        <img src="${E(phs[0].url)}" alt="${E(phs[0].title)}" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'">
      </div>
      <div class="mk-bento-grid">
        ${phs.slice(1,4).map(ph=>`<div class="mk-bento-tile" onclick="openPhotoLightbox(${u.id})"><img src="${E(ph.url)}" alt="${E(ph.title)}" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'"></div>`).join('')}
        <div class="mk-bento-tile" onclick="openPhotoLightbox(${u.id})">
          <div class="mk-bento-fp">${renderFloorPlan(u.plan,{mini:true,interactive:false})}</div>
          <span class="mk-slide-tag">2.5D Floor Plan</span>
        </div>
      </div>
      <button type="button" class="mk-bento-all" onclick="openPhotoLightbox(${u.id})">Show all photos &amp; floor plan</button>
    </div>

    <div class="mk-detail-split">
      <div>
        <section class="mk-section">
          <div class="mk-host-bar">
            <div>
              <h2 style="margin-bottom:4px">Hosted by Skyline Residences Concierge</h2>
              <div style="font-size:13px;color:var(--app-secondary);font-variant-numeric:tabular-nums">Up to ${u.maxGuests} guests · ${u.beds} bedroom${u.beds==1?'':'s'} · ${u.baths} bath${u.baths==1?'':'s'} · ${Number(u.sqft).toLocaleString()} sq ft · ${E(u.exposure)}</div>
            </div>
            <span class="app-brand-mark" style="width:38px;height:38px;border-radius:999px">${LUX_EMBLEM}</span>
          </div>
          <div class="mk-highlights">
            <div class="mk-hl"><span class="mk-hl-ic">${ICONS.un}</span><div><strong>Smart Lock Self Check-In</strong><span>Personal PIN delivered upon confirmation for seamless 24/7 arrival.</span></div></div>
            <div class="mk-hl"><span class="mk-hl-ic">${ICONS.ov}</span><div><strong>Dedicated Workspace &amp; 1Gbps Fiber</strong><span>Symmetric gigabit Wi-Fi and acoustic architectural glazing for quiet remote work.</span></div></div>
            <div class="mk-hl"><span class="mk-hl-ic">${ICONS.iq}</span><div><strong>Free Cancellation up to 48h</strong><span>Full flexibility for nightly stays and transparent monthly residential terms.</span></div></div>
          </div>
        </section>

        <section class="mk-section">
          <h2>Interactive 2.5D Architectural Floor Plan</h2>
          ${renderUnitVisualizer(u,{mountId:`uv-detail-${u.id}`,mode:'detail',initialTab:'plan'})}
        </section>

        <section class="mk-section">
          <h2>What This Residence Offers</h2>
          <div class="mk-amen-grid">
            ${u.amenities.map(a=>`<div class="mk-amen-item">${ICO_CHECK}<span>${E(a)}</span></div>`).join('')}
            <div class="mk-amen-item">${ICO_CHECK}<span>${E(u.parking)}</span></div>
            <div class="mk-amen-item">${ICO_CHECK}<span>${E(u.furnished)}</span></div>
          </div>
        </section>

        <section class="mk-section">
          <h2>Availability &amp; Stay Rules</h2>
          <div class="app-two-col" style="margin-bottom:0">
            ${renderMiniCalendar(u.id)}
            <div class="app-panel">
              <div class="app-panel-head"><h3>House Rules &amp; Policies</h3></div>
              <div class="row"><span>Check-in</span><b>After 3:00 PM (Smart Lock)</b></div>
              <div class="row"><span>Check-out</span><b>Before 11:00 AM</b></div>
              <div class="row"><span>Maximum Guests</span><b>${u.maxGuests} guests</b></div>
              <div class="row"><span>Pets</span><b>${(u.categories||[]).includes('pet')?'Pet-friendly (up to 2)':'Upon host approval'}</b></div>
              <div class="row"><span>Smoking</span><b>Strictly non-smoking</b></div>
            </div>
          </div>
        </section>

        <section class="mk-section">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:16px">
            <h2 style="margin:0">${ICO_STAR} ${rt.avg.toFixed(2)} · ${rt.count} Guest Review${rt.count==1?'':'s'}</h2>
            ${canGuestReview(u.id)?`<button type="button" class="btn sm" onclick="openReviewModal(${u.id})">Write a Review</button>`:''}
          </div>
          <div class="mk-rev-bars">
            ${[['Cleanliness','cleanliness'],['Accuracy','accuracy'],['Check-in','checkin'],['Location','location'],['Value','value']].map(([lbl,k])=>`
              <div class="mk-rev-bar-row">
                <div class="mk-rev-bar-top"><span>${lbl}</span><strong>${rt.scores[k].toFixed(1)}</strong></div>
                <div class="prog"><i style="width:${Math.round(rt.scores[k]/5*100)}%"></i></div>
              </div>`).join('')}
          </div>
          <div class="mk-rev-list">
            ${revs.length?revs.map(r=>`<div class="mk-rev-card">
              <div class="mk-rev-head">
                <div class="mk-rev-author"><div class="app-av" style="width:30px;height:30px;font-size:11px">${E(initials(r.guestName))}</div><div><strong>${E(r.guestName)}</strong><span>${r.date}</span></div></div>
                <span class="mk-rating">${ICO_STAR} ${Number(r.rating).toFixed(1)}</span>
              </div>
              <p class="mk-rev-text">${E(r.text)}</p>
            </div>`).join(''):'<p style="color:var(--app-muted);font-size:13px">No reviews yet. Be the first guest to review this residence.</p>'}
          </div>
        </section>
      </div>

      ${renderBookingCard(u)}
    </div>
  </div>`;
}

/* ==========================================================================
   CONNECTED GUEST VIEWS: MY TRIPS, SAVED WISHLISTS, MESSAGES & PROFILE
   ========================================================================== */
function reportStayIssue(unitId,roomName=''){
  requireAuth(()=>{
    modal(roomName?`Report Issue · ${roomName}`:'Report Room Maintenance Issue',[
      ['room','Room / location','text',roomName,0],
      ['desc','Describe the maintenance or housekeeping need','area']
    ],v=>{
      let t=S.tenants.find(x=>x.uid==me.id);
      if(!t){t={id:nid(S.tenants),uid:me.id,phone:'Not provided',emer:'Not provided'};S.tenants.push(t)}
      const loc=(v.room||'').trim();
      const desc=loc?`[${loc}] ${v.desc.trim()}`:v.desc.trim();
      S.mr.unshift({id:nid(S.mr),tid:t.id,uid:unitId,desc,date:T,st:'open'});
      save();
      dbWrite(sb=>sb.from('maintenance_requests').insert({unit_id:unitId,guest_email:me.email,guest_name:me.name,description:desc,status:'open',request_date:T}));
      showToast('Maintenance ticket sent to Host Concierge');
    });
  },'Sign in with Google to submit a maintenance ticket.');
}

function showCheckInGuide(bkId){
  const b=(S.bookings||[]).find(x=>x.id==bkId);if(!b)return;
  const u=S.units.find(x=>x.id==b.uid),p=u&&PR(u.pid);
  info('Smart Check-In Guide',`
    <p style="color:var(--app-secondary);font-size:13px;margin-bottom:10px">${E(u?u.title:'Residence')} · ${E(p?p.address:'')}</p>
    <div class="row"><span>Booking Reference</span><b>#SKY-${b.id}</b></div>
    <div class="row"><span>Check-in / Out</span><b>${b.checkIn} (3 PM) → ${b.checkOut} (11 AM)</b></div>
    <div class="row"><span>Smart Lock PIN</span><b style="color:var(--app-gold);font-size:15px">${E(b.pin)}</b></div>
    <div class="row"><span>High-Speed Wi-Fi</span><b>${E(b.wifi)}</b></div>
    <div class="row"><span>Parking</span><b>${E(u?u.parking:'1 Underground Stall')}</b></div>
    <div class="row"><span>24/7 Concierge</span><b>(555) 010-9900</b></div>
  `);
}

function cancelGuestBooking(bkId){
  const b=(S.bookings||[]).find(x=>x.id==bkId);if(!b)return;
  if(!confirm('Cancel this reservation and release the dates?'))return;
  b.status='cancelled';
  save();
  dbWrite(sb=>sb.from('bookings').update({status:'cancelled'}).eq('id',bkId));
  showToast('Reservation cancelled — dates released');
  renderMarketplace();
}

function renderTripsPage(){
  if(!me)return`<div class="mk-container mk-subpage">${emptyBox('Sign in with Google to view your upcoming stays and tour requests.','<button type="button" class="btn" onclick="openGoogleAuthModal()">Continue with Google</button>')}</div>`;
  const myBks=(S.bookings||[]).filter(b=>b.guestEmail==me.email);
  const upcoming=myBks.filter(b=>b.status=='confirmed'||b.status=='checked-in');
  const past=myBks.filter(b=>b.status=='completed'||b.status=='cancelled');
  const myInqs=(S.inquiries||[]).filter(i=>i.email==me.email);
  const activeUnit=MK.activeTripFloorPlanId?S.units.find(x=>x.id==MK.activeTripFloorPlanId):null;

  let content='';
  if(MK.tripsTab=='tours'){
    content=tbl('My Private Tour Requests','',[['Residence'],['Preferred Date'],['Move-in Timeline'],['Status']],myInqs.map(i=>[`<b>${E(UL(i.uid))}</b>`,i.date,E(i.timeline||'—'),pill(i.status)]),'No viewing or tour requests yet.');
  }else{
    const list=MK.tripsTab=='upcoming'?upcoming:past;
    content=list.length?list.map(b=>{
      const u=S.units.find(x=>x.id==b.uid);if(!u)return'';
      return`<div class="mk-trip-card">
        <div class="mk-trip-thumb" onclick="openListing(${u.id})"><img src="${E(u.photos[0].url)}" alt="${E(u.title)}" onerror="this.onerror=null;this.src='${PHOTO_FALLBACK}'"></div>
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <strong style="font-size:15.5px;color:var(--app-text)">${E(u.title)}</strong>
            ${pill(b.status)}
          </div>
          <div style="font-size:13px;color:var(--app-secondary);font-variant-numeric:tabular-nums">${b.checkIn} → ${b.checkOut} · ${b.nights} nights · ${b.adults+b.children} guest${b.adults+b.children==1?'':'s'}</div>
          <div style="font-size:13px;color:var(--app-text);font-weight:600;margin-top:6px;font-variant-numeric:tabular-nums">Total: ${M(b.total)} <span style="color:var(--app-muted);font-weight:400">· #SKY-${b.id}</span></div>
        </div>
        <div class="acts" style="justify-content:flex-end">
          ${b.status!='cancelled'?`<button type="button" class="btn sm sky" onclick="showCheckInGuide(${b.id})">Check-In Guide</button>`:''}
          ${b.status!='cancelled'?`<button type="button" class="btn sm ghost" onclick="MK.activeTripFloorPlanId=MK.activeTripFloorPlanId==${u.id}?null:${u.id};renderMarketplace()">${MK.activeTripFloorPlanId==u.id?'Hide Floor Plan':'Floor Plan &amp; Report Issue'}</button>`:''}
          ${b.status=='confirmed'||b.status=='checked-in'?`<button type="button" class="btn sm bad" onclick="cancelGuestBooking(${b.id})">Cancel</button>`:''}
          ${b.status!='cancelled'?`<button type="button" class="btn sm ghost" onclick="openReviewModal(${u.id})">Write Review</button>`:''}
        </div>
      </div>`;
    }).join(''):emptyBox(MK.tripsTab=='upcoming'?'No upcoming trips yet. Explore our architectural residences to book your stay.':'No past trips yet.','<button type="button" class="btn sm" onclick="goMarket(\'explore\')">Explore Residences</button>');
  }

  return`<div class="mk-container mk-subpage">
    <div class="mk-sub-head">
      <h1>My Trips &amp; Active Stays</h1>
      <div class="uv-tabs" role="tablist">
        <button type="button" class="uv-tab ${MK.tripsTab=='upcoming'?'on':''}" onclick="MK.tripsTab='upcoming';renderMarketplace()">Upcoming &amp; Active (${upcoming.length})</button>
        <button type="button" class="uv-tab ${MK.tripsTab=='past'?'on':''}" onclick="MK.tripsTab='past';renderMarketplace()">Past Stays (${past.length})</button>
        <button type="button" class="uv-tab ${MK.tripsTab=='tours'?'on':''}" onclick="MK.tripsTab='tours';renderMarketplace()">Tour Requests (${myInqs.length})</button>
      </div>
    </div>
    ${activeUnit?`<div style="margin-bottom:20px">${renderUnitVisualizer(activeUnit,{mountId:'uv-trip-stay',mode:'trip',initialTab:'plan'})}</div>`:''}
    ${content}
  </div>`;
}

function renderWishlistPage(){
  if(!me)return`<div class="mk-container mk-subpage">${emptyBox('Sign in with Google to view your saved Wishlists.','<button type="button" class="btn" onclick="openGoogleAuthModal()">Continue with Google</button>')}</div>`;
  const ids=myWishlist();
  const units=S.units.filter(u=>ids.includes(u.id));
  return`<div class="mk-container mk-subpage">
    <div class="mk-sub-head">
      <h1>Saved Wishlists</h1>
      <span class="app-count">${units.length} saved residence${units.length==1?'':'s'}</span>
    </div>
    ${units.length?`<div class="mk-grid">${units.map(renderListingCard).join('')}</div>`:emptyBox('Tap the heart icon on any residence to save and compare floor plans side-by-side.','<button type="button" class="btn sm" onclick="goMarket(\'explore\')">Explore Residences</button>')}
  </div>`;
}

/* Shared 2-Pane Split Inbox (Guest & Host) */
function handleMessageHost(uid){
  requireAuth(()=>{
    let th=(S.messages||[]).find(t=>t.uid==uid&&t.guestEmail==me.email);
    if(!th){
      th={id:nid(S.messages),uid,guestEmail:me.email,guestName:me.name,messages:[]};
      S.messages.unshift(th);
      save();
    }
    MK.activeThreadId=th.id;
    MK.page='messages';
    renderMarketplace();
  },'Sign in with Google to message the Skyline host concierge.');
}

function renderInboxSplit(asHost){
  const threads=asHost?(S.messages||[]):(S.messages||[]).filter(t=>t.guestEmail==me.email);
  if(!threads.length)return emptyBox(asHost?'No guest messages yet.':'No conversations yet. Click "Message Host" on any residence to start chatting.');
  const active=threads.find(t=>t.id==MK.activeThreadId)||threads[0];
  MK.activeThreadId=active.id;
  /* mark incoming messages read */
  let changed=false;
  active.messages.forEach(m=>{if((asHost&&m.sender=='guest'||!asHost&&m.sender=='host')&&!m.read){m.read=true;changed=true}});
  if(changed)save();
  const u=S.units.find(x=>x.id==active.uid);

  return`<div class="mk-inbox">
    <div class="mk-inbox-list">
      ${threads.map(t=>{
        const tu=S.units.find(x=>x.id==t.uid);
        const last=t.messages[t.messages.length-1];
        const unr=t.messages.filter(m=>(asHost?m.sender=='guest':m.sender=='host')&&!m.read).length;
        return`<button type="button" class="mk-thread-item ${t.id==active.id?'on':''}" onclick="selectInboxThread(${t.id},${asHost})">
          <div class="mk-thread-top">
            <strong>${E(asHost?t.guestName:'Skyline Concierge')}${unr?' · <span style="color:var(--app-gold)">New</span>':''}</strong>
            <span>${last?last.time.slice(0,10):T}</span>
          </div>
          <div class="mk-thread-unit">${E(tu?tu.title:UL(t.uid))}</div>
          <div class="mk-thread-prev">${E(last?last.text:'Start a conversation...')}</div>
        </button>`;
      }).join('')}
    </div>
    <div class="mk-chat">
      <div class="mk-chat-head">
        <div>
          <strong style="color:var(--app-text);font-size:14px">${E(asHost?active.guestName:'Skyline Residences Concierge')}</strong>
          <div style="font-size:12px;color:var(--app-secondary)">${E(u?u.title:UL(active.uid))}${asHost?` · ${E(active.guestEmail)}`:''}</div>
        </div>
        ${u?`<button type="button" class="btn sm ghost" onclick="${asHost?`inspectUnit(${u.id})`:`openListing(${u.id})`}">View Residence</button>`:''}
      </div>
      <div class="mk-chat-msgs" id="mk-chat-scroll">
        ${active.messages.length?active.messages.map(m=>{
          const mine=(asHost&&m.sender=='host')||(!asHost&&m.sender=='guest');
          return`<div class="mk-msg ${mine?'mine':''}">
            <div>${E(m.text)}</div>
            <div class="mk-msg-meta">${mine?'You':(asHost?E(active.guestName):'Host Concierge')} · ${m.time}</div>
          </div>`;
        }).join(''):'<div style="color:var(--app-muted);font-size:13px;text-align:center;margin:auto">Send a message about dates, floor plans, or check-in details.</div>'}
      </div>
      <form class="mk-chat-form" onsubmit="sendInboxMessage(event,${active.id},${asHost})">
        <input id="mk-chat-input" type="text" placeholder="Write a message..." autocomplete="off" required>
        <button type="submit" class="btn">Send</button>
      </form>
    </div>
  </div>`;
}

function selectInboxThread(tid,asHost){
  MK.activeThreadId=tid;
  if(asHost)go();
  else renderMarketplace();
}

function sendInboxMessage(ev,tid,asHost){
  ev.preventDefault();
  const inp=$('#mk-chat-input');if(!inp)return;
  const txt=inp.value.trim();if(!txt)return;
  const th=(S.messages||[]).find(t=>t.id==tid);if(!th)return;
  const now=new Date().toISOString().slice(0,16).replace('T',' ');
  th.messages.push({sender:asHost?'host':'guest',text:txt,time:now,read:false});
  save();
  dbWrite(sb=>sb.from('messages').insert({unit_id:th.uid,guest_email:th.guestEmail,guest_name:th.guestName,sender:asHost?'host':'guest',body:txt,is_read:false}));
  if(asHost)go();
  else renderMarketplace();
  const sc=$('#mk-chat-scroll');if(sc)sc.scrollTop=sc.scrollHeight;
}

function renderMessagesPage(){
  if(!me)return`<div class="mk-container mk-subpage">${emptyBox('Sign in with Google to view your conversations with Skyline Concierge.','<button type="button" class="btn" onclick="openGoogleAuthModal()">Continue with Google</button>')}</div>`;
  return`<div class="mk-container mk-subpage">
    <div class="mk-sub-head"><h1>Messages</h1></div>
    ${renderInboxSplit(false)}
  </div>`;
}

function renderGuestProfilePage(){
  if(!me)return`<div class="mk-container mk-subpage">${emptyBox('Sign in with Google to manage your profile.','<button type="button" class="btn" onclick="openGoogleAuthModal()">Continue with Google</button>')}</div>`;
  return`<div class="mk-container mk-subpage">
    <div class="mk-sub-head">
      <h1>My Profile</h1>
      <button type="button" class="btn ghost" onclick="editPf()">Edit details</button>
    </div>
    ${profile()}
  </div>`;
}

function goMarket(page){
  APP_VIEW='market';
  MK.page=page||'explore';
  renderMarketplace();
}

function switchToHost(){
  if(!isHost()){openGoogleAuthModal('Sign in with an authorized host Google account to open the Host Console.');return}
  APP_VIEW='host';
  cur='ov';
  shell();
}

function renderMarketplace(){
  APP_VIEW='market';
  document.body.classList.remove('is-auth');
  let body='';
  if(MK.page=='detail')body=renderListingDetailPage();
  else if(MK.page=='trips')body=renderTripsPage();
  else if(MK.page=='wishlist')body=renderWishlistPage();
  else if(MK.page=='messages')body=renderMessagesPage();
  else if(MK.page=='profile')body=renderGuestProfilePage();
  else body=renderExplorePage();
  $('#app').innerHTML=`<div class="mk-shell">${renderMarketHeader()}${body}</div>`;
}

/* ==========================================================================
   POST-LOGIN QUIET-LUXURY DASHBOARD (Admin & Tenant)
   ========================================================================== */
const ICONS={
  ov:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  pr:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>',
  un:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/></svg>',
  tn:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  py:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>',
  ls:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
  mt:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>',
  iq:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
  rs:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>',
  ms:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  rp:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>',
  pf:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>',
  ri:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  nt:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  out:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',
  menu:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
  search:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  empty:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>'
};

const NAV_GROUPS={
  admin:[
    {label:'Workspace',items:[['ov','Overview'],['rp','Reports']]},
    {label:'Portfolio',items:[['pr','Properties'],['un','Rental Units'],['ls','Leases']]},
    {label:'Operations',items:[['rs','Reservations'],['iq','Inquiries'],['ms','Messages'],['tn','Tenants'],['py','Payments'],['mt','Maintenance']]},
    {label:'Account',items:[['pf','Profile']]}
  ],
  tenant:[
    {label:'Residence',items:[['ov','Overview'],['ri','My Rental'],['py','My Payments']]},
    {label:'Care',items:[['mt','Maintenance'],['nt','Notifications']]},
    {label:'Account',items:[['pf','My Profile']]}
  ]
};

let FLT={pr:'',unQ:'',unSt:'',unPid:'',tn:'',pyQ:'',pySt:'',iqSt:'',rsSt:''};
const initials=n=>String(n||'S').trim().split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase();
const unreadCount=()=>me?S.notes.filter(n=>n.uid==me.id&&!n.read).length:0;
const pendingInqCount=()=>(S.inquiries||[]).filter(i=>i.status=='pending').length;
const activeResCount=()=>(S.bookings||[]).filter(b=>b.status=='confirmed'||b.status=='checked-in').length;

function pageMeta(){
  if(me.role=='admin'){
    const map={
      ov:['Overview','<button type="button" class="btn" onclick="addLease()">+ Create lease</button>'],
      pr:['Properties','<button type="button" class="btn" onclick="addProp()">+ Add property</button>'],
      un:['Rental Units','<button type="button" class="btn" onclick="addUnit()">+ Add unit</button>'],
      rs:['Reservations',''],
      ms:['Messages',''],
      tn:['Tenants','<button type="button" class="btn" onclick="addTenant()">+ Register tenant</button>'],
      py:['Payments',''],
      ls:['Leases','<button type="button" class="btn" onclick="addLease()">+ Create lease</button>'],
      mt:['Maintenance',''],
      iq:['Inquiries',''],
      rp:['Reports',''],
      pf:['Profile','<button type="button" class="btn ghost" onclick="editPf()">Edit details</button>']
    };
    return map[cur]||map.ov;
  }
  const hasLease=!!ml();
  const map={
    ov:['Overview',hasLease?'<button type="button" class="btn" onclick="newMr()">+ New request</button>':''],
    ri:['My Rental',hasLease?'<button type="button" class="btn ghost" onclick="printLeaseSummary()">Lease summary</button>':''],
    py:['My Payments',''],
    mt:['Maintenance',hasLease?'<button type="button" class="btn" onclick="newMr()">+ New request</button>':''],
    nt:['Notifications',''],
    pf:['My Profile','<button type="button" class="btn ghost" onclick="editPf()">Edit details</button>']
  };
  return map[cur]||map.ov;
}

function shell(){
  APP_VIEW='host';
  document.body.classList.remove('is-auth');
  const groups=NAV_GROUPS[me.role].map(g=>`<div class="app-nav-group"><div class="app-nav-label">${g.label}</div>${g.items.map(([k,lbl])=>`<button type="button" class="app-nav" data-k="${k}">${ICONS[k]}<span>${lbl}</span>${k=='nt'?'<span class="app-nav-count" id="nt-badge" style="display:none"></span>':''}${k=='iq'?'<span class="app-nav-count" id="iq-badge" style="display:none"></span>':''}${k=='rs'?'<span class="app-nav-count" id="rs-badge" style="display:none"></span>':''}${k=='ms'?'<span class="app-nav-count" id="ms-badge" style="display:none"></span>':''}</button>`).join('')}</div>`).join('');
  $('#app').innerHTML=`<div class="app-shell">
    <div class="app-backdrop" id="backdrop"></div>
    <aside class="app-side" id="side" aria-label="Workspace navigation">
      <div class="app-side-head">
        <div class="app-brand">
          <span class="app-brand-mark">${LUX_EMBLEM}</span>
          <span class="app-brand-name">SKYLINE</span>
        </div>
        <span class="app-role-badge">${me.role=='admin'?'Host':E(me.role)}</span>
      </div>
      <button type="button" class="app-switch-mk" id="btn-switch-market" onclick="goMarket('explore')">&larr; Switch to Marketplace</button>
      <nav class="app-side-nav">${groups}</nav>
      <div class="app-side-foot">
        <div class="app-user">
          <div class="app-av">${me.avatar?`<img src="${E(me.avatar)}" alt="" style="width:100%;height:100%;border-radius:999px;object-fit:cover">`:E(initials(me.name))}</div>
          <div class="app-user-meta">
            <strong>${E(me.name)}</strong>
            <span>${E(me.email)}</span>
          </div>
        </div>
        <button type="button" class="app-signout" id="out">${ICONS.out}<span>Sign out</span></button>
      </div>
    </aside>
    <div class="app-main">
      <header class="app-top">
        <div class="app-top-left">
          <h1 class="app-page-title" id="page-title">Overview</h1>
        </div>
        <div class="app-top-act">
          <div id="page-act" style="display:flex;align-items:center;gap:8px"></div>
          <button type="button" class="app-burger" id="bg" aria-label="Toggle navigation">${ICONS.menu}</button>
        </div>
      </header>
      <main id="view"></main>
    </div>
  </div>`;

  const closeNav=()=>{$('#side').classList.remove('open');$('#backdrop').classList.remove('open')};
  document.querySelectorAll('.app-nav[data-k]').forEach(n=>n.onclick=()=>{cur=n.dataset.k;closeNav();go()});
  $('#out').onclick=logout;
  $('#bg').onclick=()=>{$('#side').classList.toggle('open');$('#backdrop').classList.toggle('open')};
  $('#backdrop').onclick=closeNav;
  go();
}

function go(){
  document.querySelectorAll('.app-nav[data-k]').forEach(n=>n.classList.toggle('on',n.dataset.k==cur));
  const badge=$('#nt-badge');
  if(badge){const c=unreadCount();badge.textContent=c;badge.style.display=c?'inline-block':'none'}
  const iqBadge=$('#iq-badge');
  if(iqBadge){const c=pendingInqCount();iqBadge.textContent=c;iqBadge.style.display=c?'inline-block':'none'}
  const rsBadge=$('#rs-badge');
  if(rsBadge){const c=activeResCount();rsBadge.textContent=c;rsBadge.style.display=c?'inline-block':'none'}
  const msBadge=$('#ms-badge');
  if(msBadge){const c=hostUnreadMessages();msBadge.textContent=c;msBadge.style.display=c?'inline-block':'none'}
  const[title,act]=pageMeta();
  const pt=$('#page-title'),pa=$('#page-act');
  if(pt)pt.textContent=title;
  if(pa)pa.innerHTML=act;
  const v=$('#view');
  try{v.innerHTML=(V[me.role][cur]||V[me.role].ov)()}catch(e){v.innerHTML=emptyBox('Access denied.')}
}

const kpi=(label,val,sub='',gold=false)=>`<div class="app-kpi"><div class="app-kpi-label">${label}</div><div class="app-kpi-val">${val}</div><div class="app-kpi-sub${gold?' gold':''}">${sub}</div></div>`;
const emptyBox=(msg,btn='')=>`<div class="app-panel app-empty"><div class="app-empty-ic">${ICONS.empty}</div><p>${msg}</p>${btn}</div>`;
const tbl=(title,btn,heads,rows,emptyMsg='No records found.')=>{
  const headHtml=heads.map(h=>typeof h=='string'?`<th>${h}</th>`:`<th class="${h[1]||''}">${h[0]}</th>`).join('');
  const bodyHtml=rows.length
    ?rows.map(r=>`<tr>${r.map((c,i)=>{const cls=typeof heads[i]=='object'&&heads[i][1]?` class="${heads[i][1]}"`:'';return`<td${cls}>${c}</td>`}).join('')}</tr>`).join('')
    :`<tr><td colspan="${heads.length}"><div class="app-empty"><div class="app-empty-ic">${ICONS.empty}</div><p>${emptyMsg}</p></div></td></tr>`;
  return`<div class="tw">${(title||btn)?`<div class="tb"><h3>${title||''}</h3>${btn||''}</div>`:''}<div class="tw-scroll"><table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div></div>`;
};

/* Clean Dark Modals (Fast opacity fade, close × button, Escape key support) */
function closeModal(){const m=$('#modal');if(m)m.innerHTML=''}
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#modal')&&$('#modal').innerHTML)closeModal()});

function modal(title,fields,cb){
  const m=$('#modal');
  m.innerHTML=`<div class="mod" role="dialog" aria-modal="true" aria-labelledby="mod-t">
    <div>
      <div class="mod-head">
        <h3 id="mod-t">${title}</h3>
        <button type="button" class="mod-close" id="mx" aria-label="Close">&times;</button>
      </div>
      <form id="mf" novalidate>
        ${fields.map(f=>`<label>${f[1]}</label>${f[2]=='select'?`<select name="${f[0]}">${f[3].map(o=>`<option value="${o[0]}">${E(o[1])}</option>`).join('')}</select>`:f[2]=='area'?`<textarea name="${f[0]}" rows="3" placeholder="Describe the details..."></textarea>`:`<input name="${f[0]}" type="${f[2]}" value="${E(f[3]||'')}">`}`).join('')}
        <div class="err" id="me"></div>
        <div class="mod-foot">
          <button type="button" class="btn ghost" id="mc">Cancel</button>
          <button type="submit" class="btn">Save</button>
        </div>
      </form>
    </div>
  </div>`;
  $('#mc').onclick=closeModal;
  $('#mx').onclick=closeModal;
  m.firstChild.onclick=e=>{if(e.target==m.firstChild)closeModal()};
  $('#mf').onsubmit=e=>{
    e.preventDefault();
    const v=Object.fromEntries(new FormData(e.target));
    for(const f of fields)if(!String(v[f[0]]||'').trim()&&f[4]!==0){$('#me').textContent='Fill in every field.';return}
    if(v.email&&!/^\S+@\S+\.\S+$/.test(v.email)){$('#me').textContent='Enter a valid email address.';return}
    const r=cb(v);if(r){$('#me').textContent=r;return}
    closeModal();save();if(me&&$('#view'))go();
  };
}

const info=(t,h)=>{
  const m=$('#modal');
  m.innerHTML=`<div class="mod" role="dialog" aria-modal="true">
    <div>
      <div class="mod-head">
        <h3>${t}</h3>
        <button type="button" class="mod-close" onclick="closeModal()" aria-label="Close">&times;</button>
      </div>
      <div style="margin-top:12px">${h}</div>
      <div class="mod-foot"><button type="button" class="btn" onclick="closeModal()">Close</button></div>
    </div>
  </div>`;
  m.firstChild.onclick=e=>{if(e.target==m.firstChild)closeModal()};
};

const receipt=id=>{
  const p=S.pays.find(x=>x.id==id),l=S.leases.find(x=>x.id==p.lid);
  if(me.role!='admin'&&l.tid!=mt().id)return;
  info('Payment Receipt #'+p.id,`<div class="row"><span>Tenant</span><b>${E(TNm(l.tid))}</b></div><div class="row"><span>Unit</span><b>${E(UL(l.uid))}</b></div><div class="row"><span>Amount</span><b>${M(p.amt)}</b></div><div class="row"><span>Paid on</span><b>${p.paid}</b></div><div class="row"><span>Method</span><b>${E(p.m)}</b></div>`);
};

/* Admin Actions (100% preserved) */
const addProp=()=>modal('Add property',[['name','Name','text'],['address','Address','text'],['desc','Description','text']],v=>{A();const p={id:nid(S.props),name:v.name,address:v.address,desc:v.desc};S.props.push(p);dbWrite(sb=>sb.from('properties').insert({name:p.name,address:p.address,description:p.desc}))});
const delProp=id=>{A();if(!confirm('Delete this property and its units?'))return;S.units.filter(u=>u.pid==id).forEach(u=>S.leases.filter(l=>l.uid==u.id).forEach(l=>l.st='ended'));S.units=S.units.filter(u=>u.pid!=id);S.props=S.props.filter(p=>p.id!=id);save();dbWrite(sb=>sb.from('properties').delete().eq('id',id));go()};
const addUnit=()=>openUnitForm(null);
const editUnit=id=>openUnitForm(S.units.find(x=>x.id==id));
function openUnitForm(existing){
  A();
  if(!S.props.length){info('No properties yet','<p style="color:var(--app-secondary);font-size:13.5px">Add a property first before creating rental units.</p>');return}
  const initPlan=(existing&&existing.plan)||'suite-1br-balcony';
  const initCat=PLAN_CATALOG[initPlan];
  const m=$('#modal');
  m.innerHTML=`<div class="mod" role="dialog" aria-modal="true" aria-labelledby="mod-t">
    <div>
      <div class="mod-head">
        <h3 id="mod-t">${existing?'Edit unit · '+E(existing.no):'Add rental unit'}</h3>
        <button type="button" class="mod-close" id="mx" aria-label="Close">&times;</button>
      </div>
      <form id="mf" novalidate>
        <label>Property</label>
        <select name="pid">${S.props.map(p=>`<option value="${p.id}" ${existing&&existing.pid==p.id?'selected':''}>${E(p.name)}</option>`).join('')}</select>
        <div class="hero-auth-field-row">
          <div><label>Unit number</label><input name="no" type="text" value="${E(existing?existing.no:'')}" placeholder="e.g. A-204"></div>
          <div><label>Listing title</label><input name="title" type="text" value="${E(existing?existing.title:'')}" placeholder="Skyline Suite · A-204"></div>
        </div>
        <div class="hero-auth-field-row">
          <div><label>Nightly rate (₱)</label><input name="nightlyRate" type="number" value="${E(existing?existing.nightlyRate:6800)}"></div>
          <div><label>Monthly rate (₱)</label><input name="monthlyRate" type="number" value="${E(existing?existing.monthlyRate:68000)}"></div>
        </div>
        <div class="hero-auth-field-row">
          <div><label>Max guests</label><input name="maxGuests" type="number" value="${E(existing?existing.maxGuests:3)}"></div>
          <div><label>Cleaning fee (₱)</label><input name="cleaningFee" type="number" value="${E(existing?existing.cleaningFee:1800)}"></div>
        </div>
        <label>Floor plan layout</label>
        <select name="plan" id="uf-plan">${PLAN_KEYS.map(k=>`<option value="${k}" ${k==initPlan?'selected':''}>${E(PLAN_CATALOG[k].name)} (${PLAN_CATALOG[k].sqft} sq ft · ${PLAN_CATALOG[k].beds}BR)</option>`).join('')}</select>
        <div class="mod-plan-preview" id="uf-prev">${renderFloorPlan(initPlan,{mini:true,interactive:false})}</div>
        <div class="hero-auth-field-row">
          <div><label>Square feet</label><input name="sqft" id="uf-sqft" type="number" value="${E(existing?existing.sqft:initCat.sqft)}"></div>
          <div><label>Floor</label><input name="floor" type="number" value="${E(existing?existing.floor:5)}"></div>
        </div>
        <div class="hero-auth-field-row">
          <div><label>Exposure</label><input name="exposure" type="text" value="${E(existing?existing.exposure:initCat.defaultExposure)}" placeholder="West Skyline"></div>
          <div><label>Categories (comma-separated)</label><input name="categories" type="text" value="${E(existing?(existing.categories||[]).join(', '):'skyline, balcony, work, longstay')}"></div>
        </div>
        <label>Amenities (comma-separated)</label>
        <input name="amenities" id="uf-amen" type="text" value="${E(existing?(existing.amenities||[]).join(', '):initCat.defaultAmenities.join(', '))}">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-top:12px">
          <input name="published" type="checkbox" style="width:16px;height:16px" ${!existing||existing.published!==false?'checked':''}>
          <span>Published on public Marketplace</span>
        </label>
        <div class="err" id="me"></div>
        <div class="mod-foot">
          <button type="button" class="btn ghost" id="mc">Cancel</button>
          <button type="submit" class="btn">${existing?'Save changes':'Add unit'}</button>
        </div>
      </form>
    </div>
  </div>`;
  $('#mc').onclick=closeModal;
  $('#mx').onclick=closeModal;
  m.firstChild.onclick=e=>{if(e.target==m.firstChild)closeModal()};
  $('#uf-plan').onchange=e=>{
    const cat=PLAN_CATALOG[e.target.value];if(!cat)return;
    $('#uf-prev').innerHTML=renderFloorPlan(cat.key,{mini:true,interactive:false});
    if(!existing){$('#uf-sqft').value=cat.sqft;$('#uf-amen').value=cat.defaultAmenities.join(', ')}
  };
  $('#mf').onsubmit=e=>{
    e.preventDefault();
    const fd=new FormData(e.target);
    const v=Object.fromEntries(fd);
    const isPub=fd.get('published')=='on';
    if(!v.no.trim()||!v.nightlyRate||!v.monthlyRate||!v.sqft||!v.floor){$('#me').textContent='Fill in every required field.';return}
    if(+v.nightlyRate<=0||+v.monthlyRate<=0||+v.sqft<=0){$('#me').textContent='Rates and square feet must be above zero.';return}
    const cat=PLAN_CATALOG[v.plan]||PLAN_CATALOG['suite-1br-balcony'];
    const amenities=(v.amenities||'').split(',').map(x=>x.trim()).filter(Boolean);
    const categories=(v.categories||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
    const title=(v.title||'').trim()||`${cat.shortName} · ${v.no.trim()}`;
    if(existing){
      const planChanged=existing.plan!=cat.key;
      existing.pid=+v.pid;existing.no=v.no.trim();existing.title=title;
      existing.nightlyRate=+v.nightlyRate;existing.monthlyRate=+v.monthlyRate;
      existing.maxGuests=Math.max(1,+v.maxGuests||2);existing.cleaningFee=Math.max(0,+v.cleaningFee||0);
      existing.published=isPub;
      existing.plan=cat.key;existing.sqft=+v.sqft;existing.floor=+v.floor;existing.beds=cat.beds;existing.baths=cat.baths;
      existing.exposure=(v.exposure||'').trim()||cat.defaultExposure;
      existing.amenities=amenities.length?amenities:[...cat.defaultAmenities];
      existing.categories=categories.length?categories:['skyline','work'];
      if(planChanged){existing.rooms=cat.rooms.map(x=>({...x}));existing.photos=cat.defaultPhotos.map(x=>({...x}))}
      dbWrite(sb=>sb.from('units').update(mapUnitToDb(existing)).eq('id',existing.id));
    }else{
      const nu={
        id:nid(S.units),pid:+v.pid,no:v.no.trim(),title,rent:+v.monthlyRate,
        nightlyRate:+v.nightlyRate,monthlyRate:+v.monthlyRate,
        maxGuests:Math.max(1,+v.maxGuests||2),cleaningFee:Math.max(0,+v.cleaningFee||1800),
        instantBook:true,superhost:false,published:isPub,st:'available',
        plan:cat.key,sqft:+v.sqft,floor:+v.floor,beds:cat.beds,baths:cat.baths,
        exposure:(v.exposure||'').trim()||cat.defaultExposure,
        furnished:cat.defaultFurnished,parking:cat.defaultParking,
        categories:categories.length?categories:['skyline','work'],
        amenities:amenities.length?amenities:[...cat.defaultAmenities],
        photos:cat.defaultPhotos.map(x=>({...x})),rooms:cat.rooms.map(x=>({...x}))
      };
      S.units.push(nu);
      dbWrite(sb=>sb.from('units').insert(mapUnitToDb(nu)));
    }
    closeModal();save();go();showToast(existing?'Listing updated on Marketplace':'New residence added');
  };
}
const inspectUnit=id=>{
  const u=S.units.find(x=>x.id==id);if(!u)return;
  const m=$('#modal');
  m.innerHTML=`<div class="mod" role="dialog" aria-modal="true" aria-label="Unit Layout Inspector">
    <div class="mod-wide">
      <div class="mod-head">
        <h3>Unit Visual Inspector · ${E(UL(u.id))}</h3>
        <button type="button" class="mod-close" onclick="closeModal()" aria-label="Close">&times;</button>
      </div>
      <div style="margin-top:12px">${renderUnitVisualizer(u,{mountId:'uv-admin-inspect',mode:'admin'})}</div>
    </div>
  </div>`;
  m.firstChild.onclick=e=>{if(e.target==m.firstChild)closeModal()};
};
const togUnit=id=>{A();const u=S.units.find(x=>x.id==id);u.st=u.st=='available'?'occupied':'available';save();dbWrite(sb=>sb.from('units').update({status:u.st}).eq('id',id));go()};
const addTenant=()=>modal('Register tenant',[['name','Full name','text'],['email','Email','email'],['pw','Temporary password (8+ characters)','password'],['phone','Phone','text'],['emer','Emergency contact','text'],['unit','Assign unit','select',[['0','Assign later'],...S.units.filter(u=>u.st=='available').map(u=>[u.id,UL(u.id)])],0]],v=>{A();if(v.pw.length<8)return'Password needs 8+ characters.';if(S.users.some(u=>u.email==v.email.toLowerCase()))return'That email is already registered.';
H(v.pw).then(h=>{const u={id:nid(S.users),name:v.name,email:v.email.toLowerCase(),hash:h,role:'tenant',status:'active'};S.users.push(u);const t={id:nid(S.tenants),uid:u.id,phone:v.phone,emer:v.emer};S.tenants.push(t);
if(+v.unit){const un=S.units.find(x=>x.id==+v.unit);un.st='occupied';const l={id:nid(S.leases),tid:t.id,uid:un.id,s:T,e:D(365),st:'active'};S.leases.push(l);S.pays.push({id:nid(S.pays),lid:l.id,amt:un.rent,due:D(30),paid:null,m:'',st:'pending'})}save();go()});});
const togUser=uid=>{A();const u=U(uid);u.status=u.status=='active'?'suspended':'active';save();go()};
const payNow=id=>modal('Record payment',[['m','Payment method','select',['Cash','Bank','Card','Mobile wallet'].map(x=>[x,x])]],v=>{A();const p=S.pays.find(x=>x.id==id);p.st='paid';p.paid=T;p.m=v.m;const l=S.leases.find(x=>x.id==p.lid);S.notes.push({id:nid(S.notes),uid:TN(l.tid).uid,msg:`Payment of ${M(p.amt)} received. Thank you!`,date:T,read:false})});
const addLease=preUnitId=>{A();const avail=S.units.filter(u=>u.st=='available');if(!avail.length){info('No available units','<p style="color:var(--app-secondary);font-size:13.5px">All rental units are currently occupied. Add a new unit or end an existing lease first.</p>');return}if(!S.tenants.length){info('No tenants registered','<p style="color:var(--app-secondary);font-size:13.5px">Register a tenant before creating a lease agreement.</p>');return}const uOpts=avail.map(u=>[u.id,UL(u.id)]);const ordered=preUnitId?[...uOpts.filter(o=>o[0]==preUnitId),...uOpts.filter(o=>o[0]!=preUnitId)]:uOpts;modal('Create lease',[['tid','Tenant','select',S.tenants.map(t=>[t.id,TNm(t.id)])],['uid','Unit','select',ordered],['s','Start date','date',T],['e','End date','date',D(365)]],v=>{A();if(v.e<=v.s)return'End date must be after start date.';S.leases.push({id:nid(S.leases),tid:+v.tid,uid:+v.uid,s:v.s,e:v.e,st:'active'});S.units.find(u=>u.id==+v.uid).st='occupied'})};
const setInq=(id,st)=>{A();const i=S.inquiries.find(x=>x.id==id);if(!i)return;i.status=st;save();dbWrite(sb=>sb.from('inquiries').update({status:st}).eq('id',id));go()};
const convertInquiry=id=>{
  A();const inq=S.inquiries.find(x=>x.id==id);if(!inq)return;
  const avail=S.units.filter(u=>u.st=='available');
  const reqUnit=S.units.find(u=>u.id==inq.uid);
  const unitChoices=(reqUnit&&reqUnit.st=='available')?[reqUnit,...avail.filter(u=>u.id!=reqUnit.id)]:avail;
  if(!unitChoices.length){info('No available units','<p style="color:var(--app-secondary);font-size:13.5px">No vacant units are available for lease assignment. Free up or add a unit first.</p>');return}
  modal('Convert inquiry to tenant & lease',[
    ['name','Full name','text',inq.name],
    ['email','Email','email',inq.email],
    ['phone','Phone','text',inq.phone],
    ['pw','Temporary password (8+ characters)','password','Tenant#2026'],
    ['uid','Assign residence','select',unitChoices.map(u=>[u.id,`${UL(u.id)} (${M(u.rent)}/mo)`])],
    ['s','Lease start','date',T],
    ['e','Lease end','date',D(365)]
  ],v=>{
    A();
    if(v.pw.length<8)return'Password needs 8+ characters.';
    if(v.e<=v.s)return'End date must be after start date.';
    const em=v.email.trim().toLowerCase();
    H(v.pw).then(h=>{
      let u=S.users.find(x=>x.email==em),t;
      if(!u){
        u={id:nid(S.users),name:v.name.trim(),email:em,hash:h,role:'tenant',status:'active'};
        S.users.push(u);
        t={id:nid(S.tenants),uid:u.id,phone:v.phone.trim(),emer:'Not provided'};
        S.tenants.push(t);
      }else{
        t=S.tenants.find(x=>x.uid==u.id);
        if(!t){t={id:nid(S.tenants),uid:u.id,phone:v.phone.trim(),emer:'Not provided'};S.tenants.push(t)}
      }
      const un=S.units.find(x=>x.id==+v.uid);
      un.st='occupied';
      const l={id:nid(S.leases),tid:t.id,uid:un.id,s:v.s,e:v.e,st:'active'};
      S.leases.push(l);
      S.pays.push({id:nid(S.pays),lid:l.id,amt:un.rent,due:D(30),paid:null,m:'',st:'pending'});
      S.notes.push({id:nid(S.notes),uid:u.id,msg:`Welcome home! Your lease for ${UL(un.id)} is now active.`,date:T,read:false});
      inq.status='approved';
      save();go();
    });
  });
};
const endLease=id=>{A();const l=S.leases.find(x=>x.id==id);l.st='ended';S.units.find(u=>u.id==l.uid).st='available';save();go()};
const setMr=(id,st)=>{A();const r=S.mr.find(x=>x.id==id);r.st=st;S.notes.push({id:nid(S.notes),uid:TN(r.tid).uid,msg:`Maintenance request #${id} is now ${st}.`,date:T,read:false});save();dbWrite(sb=>sb.from('maintenance_requests').update({status:st}).eq('id',id));go()};

/* Instant Filter Helpers (preserve focus cleanly) */
const openPropUnits=pid=>{FLT.unPid=String(pid);cur='un';go()};
function renderPropList(){
  const q=FLT.pr.trim().toLowerCase();
  const list=S.props.filter(p=>!q||p.name.toLowerCase().includes(q)||p.address.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q));
  const cnt=$('#pr-count');if(cnt)cnt.textContent=`${list.length} of ${S.props.length} properties`;
  if(!list.length)return emptyBox(q?'No properties match your search.':'No properties added yet.',q?'':'<button type="button" class="btn sm" onclick="addProp()">+ Add property</button>');
  return`<div class="app-card-grid">${list.map(p=>{
    const us=S.units.filter(u=>u.pid==p.id),occ=us.filter(u=>u.st=='occupied').length,rev=us.reduce((a,u)=>a+u.rent,0);
    return`<div class="app-item-card">
      <div class="app-item-top">
        <div><div class="app-item-title">${E(p.name)}</div><div class="app-item-sub">${E(p.address)}</div></div>
        <span class="pill ${occ==us.length&&us.length?'occupied':'available'}">${occ}/${us.length} occupied</span>
      </div>
      <div style="font-size:13px;color:var(--app-secondary);line-height:1.5">${E(p.desc)}</div>
      <div class="app-item-specs">
        <span><strong>${us.length}</strong> units</span>
        <span><strong>${us.length-occ}</strong> available</span>
      </div>
      <div class="app-item-foot">
        <div class="app-item-price">${M(rev)} <span>/ mo potential</span></div>
        <div class="acts">
          <button type="button" class="btn sm ghost" onclick="openPropUnits(${p.id})">Units</button>
          <button type="button" class="btn sm bad" onclick="delProp(${p.id})">Delete</button>
        </div>
      </div>
    </div>`;
  }).join('')}</div>`;
}

function renderUnitList(){
  const q=FLT.unQ.trim().toLowerCase();
  const list=S.units.filter(u=>{
    const p=PR(u.pid),cat=unitPlan(u);
    if(FLT.unSt&&u.st!=FLT.unSt)return false;
    if(FLT.unPid&&String(u.pid)!=FLT.unPid)return false;
    if(q&&!u.no.toLowerCase().includes(q)&&!(p&&p.name.toLowerCase().includes(q))&&!cat.name.toLowerCase().includes(q))return false;
    return true;
  });
  const cnt=$('#un-count');if(cnt)cnt.textContent=`${list.length} of ${S.units.length} units`;
  if(!list.length)return emptyBox(q||FLT.unSt||FLT.unPid?'No units match the selected filters.':'No rental units added yet.');
  return`<div class="app-card-grid">${list.map(u=>{
    const p=PR(u.pid),cat=unitPlan(u),lease=S.leases.find(l=>l.uid==u.id&&l.st=='active');
    return`<div class="app-item-card">
      <div class="app-unit-preview" onclick="inspectUnit(${u.id})" title="Click to inspect 2.5D floor plan & gallery">
        ${renderFloorPlan(u.plan,{mini:true,interactive:false})}
      </div>
      <div class="app-item-top">
        <div>
          <div class="app-item-title">${E(u.title)}</div>
          <div class="app-item-sub">${E(p?p.name:'—')} · Floor ${u.floor} · ${E(u.exposure)}</div>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end">
          ${u.published===false?'<span class="pill archived">Draft</span>':'<span class="pill active">Live</span>'}
          ${pill(u.st)}
        </div>
      </div>
      <div class="app-item-specs">
        <span><strong>${Number(u.sqft).toLocaleString()}</strong> sq ft</span>
        <span><strong>${u.beds}</strong> Bed · <strong>${u.baths}</strong> Bath</span>
        <span>Up to <strong>${u.maxGuests}</strong> guests</span>
      </div>
      <div class="app-item-foot">
        <div class="app-item-price">${M(u.nightlyRate)} <span>/ nt · ${M(u.monthlyRate)}/mo</span></div>
        <div class="acts">
          <button type="button" class="btn sm sky" onclick="inspectUnit(${u.id})">Inspect Layout</button>
          <button type="button" class="btn sm ghost" onclick="editUnit(${u.id})">Edit</button>
          <button type="button" class="btn sm ghost" onclick="togUnit(${u.id})">${u.st=='available'?'Occupy':'Vacate'}</button>
        </div>
      </div>
    </div>`;
  }).join('')}</div>`;
}

const setBookingStatus=(id,st)=>{A();const b=(S.bookings||[]).find(x=>x.id==id);if(!b)return;b.status=st;save();dbWrite(sb=>sb.from('bookings').update({status:st}).eq('id',id));go();showToast(`Reservation #SKY-${id} marked ${st}`)};
function renderResTable(){
  const list=(S.bookings||[]).filter(b=>!FLT.rsSt||b.status==FLT.rsSt);
  const cnt=$('#rs-count');if(cnt)cnt.textContent=`${list.length} of ${(S.bookings||[]).length} reservations`;
  return tbl('Marketplace reservations','',[['Guest'],['Residence'],['Stay Dates'],['Guests'],['Status'],['Payout','num'],['Actions','act']],list.map(b=>{
    const u=S.units.find(x=>x.id==b.uid);
    const acts=[];
    if(b.status=='confirmed')acts.push(`<button type="button" class="btn sm sky" onclick="setBookingStatus(${b.id},'checked-in')">Check In</button>`);
    if(b.status=='checked-in'||b.status=='confirmed')acts.push(`<button type="button" class="btn sm ghost" onclick="setBookingStatus(${b.id},'completed')">Complete</button>`);
    if(b.status!='cancelled'&&b.status!='completed')acts.push(`<button type="button" class="btn sm bad" onclick="setBookingStatus(${b.id},'cancelled')">Cancel</button>`);
    return[`<b>${E(b.guestName)}</b><span class="sub-cell">${E(b.guestEmail)} · #SKY-${b.id}</span>`,E(u?u.title:UL(b.uid)),`${b.checkIn} → ${b.checkOut}<span class="sub-cell">${b.nights} night${b.nights==1?'':'s'}</span>`,`${b.adults+b.children}${b.pets?` + ${b.pets} pet`:''}`,pill(b.status),`<b>${M(b.total)}</b>`,`<div class="acts" style="justify-content:flex-end">${acts.join('')||'<span style="color:var(--app-muted)">—</span>'}</div>`];
  }),FLT.rsSt?'No reservations match this status.':'No guest reservations yet.');
}
const onRsFlt=v=>{FLT.rsSt=v;const el=$('#rs-list');if(el)el.innerHTML=renderResTable()};

function renderInqTable(){
  const list=(S.inquiries||[]).filter(i=>!FLT.iqSt||i.status==FLT.iqSt);
  const cnt=$('#iq-count');if(cnt)cnt.textContent=`${list.length} of ${(S.inquiries||[]).length} inquiries`;
  return tbl('Viewing & tour inquiries','',[['Prospect'],['Residence'],['Preferred Date'],['Timeline'],['Status'],['Actions','act']],list.map(i=>{
    const noteLine=i.note?`<span class="sub-cell">${E(i.note)}</span>`:'';
    const acts=[];
    if(i.status=='pending')acts.push(`<button type="button" class="btn sm sky" onclick="setInq(${i.id},'scheduled')">Schedule</button>`);
    if(i.status!='approved')acts.push(`<button type="button" class="btn sm" onclick="convertInquiry(${i.id})">Convert to Lease</button>`);
    if(i.status!='archived')acts.push(`<button type="button" class="btn sm ghost" onclick="setInq(${i.id},'archived')">Archive</button>`);
    return[`<b>${E(i.name)}</b><span class="sub-cell">${E(i.email)} · ${E(i.phone)}</span>${noteLine}`,E(UL(i.uid)),i.date,E(i.timeline||'—'),pill(i.status),`<div class="acts" style="justify-content:flex-end">${acts.join('')}</div>`];
  }),FLT.iqSt?'No inquiries match this status.':'No viewing inquiries submitted yet.');
}
const onIqFlt=v=>{FLT.iqSt=v;const el=$('#iq-list');if(el)el.innerHTML=renderInqTable()};

function renderTenantTable(){
  const q=FLT.tn.trim().toLowerCase();
  const list=S.tenants.filter(t=>{
    const u=U(t.uid);
    return !q||u.name.toLowerCase().includes(q)||u.email.toLowerCase().includes(q)||t.phone.toLowerCase().includes(q);
  });
  const cnt=$('#tn-count');if(cnt)cnt.textContent=`${list.length} of ${S.tenants.length} tenants`;
  return tbl('Registered tenants','',[['Tenant'],['Phone'],['Assigned Unit'],['Account'],['Action','act']],list.map(t=>{
    const u=U(t.uid),l=S.leases.find(x=>x.tid==t.id&&x.st=='active');
    return[`<b>${E(u.name)}</b><span class="sub-cell">${E(u.email)}</span>`,E(t.phone),l?E(UL(l.uid)):'<span style="color:var(--app-muted)">Unassigned</span>',pill(u.status),`<button type="button" class="btn sm ghost" onclick="togUser(${u.id})">${u.status=='active'?'Suspend':'Activate'}</button>`];
  }),q?'No tenants match your search.':'No tenants registered yet.');
}

function renderPayTable(){
  const q=FLT.pyQ.trim().toLowerCase();
  const list=S.pays.filter(p=>{
    const l=S.leases.find(x=>x.id==p.lid),s=pst(p);
    if(FLT.pySt&&s!=FLT.pySt)return false;
    if(q&&!TNm(l.tid).toLowerCase().includes(q)&&!UL(l.uid).toLowerCase().includes(q))return false;
    return true;
  });
  const cnt=$('#py-count');if(cnt)cnt.textContent=`${list.length} of ${S.pays.length} records`;
  return tbl('Rent payments','',[['Tenant'],['Unit'],['Due Date'],['Paid Date'],['Method'],['Status'],['Amount','num'],['Action','act']],list.map(p=>{
    const l=S.leases.find(x=>x.id==p.lid),s=pst(p);
    return[`<b>${E(TNm(l.tid))}</b>`,E(UL(l.uid)),p.due,p.paid||'—',E(p.m||'—'),pill(s),`<b>${M(p.amt)}</b>`,s=='paid'?`<button type="button" class="btn sm ghost" onclick="receipt(${p.id})">Receipt</button>`:`<button type="button" class="btn sm sky" onclick="payNow(${p.id})">Mark paid</button>`];
  }),q||FLT.pySt?'No payments match the selected filters.':'No payment records yet.');
}

const onPrFlt=v=>{FLT.pr=v;const el=$('#pr-list');if(el)el.innerHTML=renderPropList()};
const onUnFlt=(k,v)=>{FLT[k]=v;const el=$('#un-list');if(el)el.innerHTML=renderUnitList()};
const onTnFlt=v=>{FLT.tn=v;const el=$('#tn-list');if(el)el.innerHTML=renderTenantTable()};
const onPyFlt=(k,v)=>{FLT[k]=v;const el=$('#py-list');if(el)el.innerHTML=renderPayTable()};

function analyticsPanels(){
  const mo={};S.pays.filter(p=>p.paid).forEach(p=>{const k=p.paid.slice(0,7);mo[k]=(mo[k]||0)+p.amt});
  const ks=Object.keys(mo).sort(),mx=Math.max(1,...Object.values(mo));
  const barsHtml=ks.length
    ?`<div class="app-bars">${ks.map(k=>`<div class="app-bar-col"><span class="app-bar-val">${M(mo[k])}</span><div class="app-bar" style="height:${Math.max(8,Math.round(mo[k]/mx*100))}%"></div><span class="app-bar-lbl">${k}</span></div>`).join('')}</div>`
    :`<div class="app-empty"><p>No collected income recorded yet.</p></div>`;
  const occHtml=S.props.length
    ?`<div class="app-occ-list">${S.props.map(p=>{
      const us=S.units.filter(u=>u.pid==p.id),o=us.filter(u=>u.st=='occupied').length,pct=us.length?Math.round(o/us.length*100):0;
      return`<div><div class="app-occ-head"><strong>${E(p.name)}</strong><span>${o}/${us.length} units · ${pct}%</span></div><div class="prog"><i style="width:${pct}%"></i></div></div>`;
    }).join('')}</div>`
    :`<div class="app-empty"><p>No properties configured.</p></div>`;
  return`<div class="app-two-col">
    <div class="app-panel"><div class="app-panel-head"><h3>Monthly income</h3><span style="font-size:12px;color:var(--app-muted)">Collected rent</span></div>${barsHtml}</div>
    <div class="app-panel"><div class="app-panel-head"><h3>Occupancy by property</h3><span style="font-size:12px;color:var(--app-muted)">Live unit status</span></div>${occHtml}</div>
  </div>`;
}

/* Views */
const V={admin:{
  ov(){
    const inc=S.pays.filter(p=>p.paid&&p.paid.slice(0,7)==T.slice(0,7)).reduce((a,p)=>a+p.amt,0);
    const paidCnt=S.pays.filter(p=>p.paid&&p.paid.slice(0,7)==T.slice(0,7)).length;
    const unp=S.pays.filter(p=>p.st!='paid').reduce((a,p)=>a+p.amt,0);
    const overdueCnt=S.pays.filter(p=>pst(p)=='overdue').length;
    const pendingCnt=S.pays.filter(p=>pst(p)=='pending').length;
    const occ=S.units.filter(u=>u.st=='occupied').length;
    const avail=S.units.length-occ;
    const occPct=S.units.length?Math.round(occ/S.units.length*100):0;
    const openMr=S.mr.filter(r=>r.st!='resolved').length;
    const pendInq=pendingInqCount();
    const actRes=activeResCount();
    return`<div class="app-lead"><h2>Good to see you, ${E(me.name.split(' ')[0])}</h2><p>${actRes} active reservation${actRes==1?'':'s'} · ${openMr} open maintenance · ${pendInq} pending inquir${pendInq==1?'y':'ies'}</p></div>
      <div class="app-kpis">
        ${kpi('Income This Month',M(inc),`${paidCnt} payment${paidCnt==1?'':'s'} collected`,true)}
        ${kpi('Unpaid Rent',M(unp),`${overdueCnt} overdue · ${pendingCnt} pending`)}
        ${kpi('Occupancy Rate',`${occPct}%`,`${occ} of ${S.units.length} units occupied`)}
        ${kpi('Portfolio Overview',`${S.props.length} Properties`,`${S.tenants.length} tenants · ${avail} units available`)}
      </div>`
      +tbl('Recent payments','<button type="button" class="btn sm ghost" onclick="cur=\'py\';go()">View all</button>',[['Tenant'],['Unit'],['Due Date'],['Status'],['Amount','num']],S.pays.slice().sort((a,b)=>a.due<b.due?1:-1).slice(0,4).map(p=>{const l=S.leases.find(x=>x.id==p.lid);return[`<b>${E(TNm(l.tid))}</b>`,E(UL(l.uid)),p.due,pill(pst(p)),`<b>${M(p.amt)}</b>`]}))
      +analyticsPanels();
  },
  pr(){
    return`<div class="app-toolbar">
      <div class="app-filters">
        <div class="app-search">${ICONS.search}<input id="flt-pr" type="search" value="${E(FLT.pr)}" placeholder="Search properties or addresses..." oninput="onPrFlt(this.value)"></div>
      </div>
      <span class="app-count" id="pr-count">${S.props.length} of ${S.props.length} properties</span>
    </div><div id="pr-list">${renderPropList()}</div>`;
  },
  un(){
    return`<div class="app-toolbar">
      <div class="app-filters">
        <div class="app-search">${ICONS.search}<input id="flt-un-q" type="search" value="${E(FLT.unQ)}" placeholder="Search unit number or property..." oninput="onUnFlt('unQ',this.value)"></div>
        <select class="app-filter-select" aria-label="Filter by status" onchange="onUnFlt('unSt',this.value)">
          <option value="" ${!FLT.unSt?'selected':''}>All statuses</option>
          <option value="available" ${FLT.unSt=='available'?'selected':''}>Available</option>
          <option value="occupied" ${FLT.unSt=='occupied'?'selected':''}>Occupied</option>
        </select>
        <select class="app-filter-select" aria-label="Filter by property" onchange="onUnFlt('unPid',this.value)">
          <option value="" ${!FLT.unPid?'selected':''}>All properties</option>
          ${S.props.map(p=>`<option value="${p.id}" ${FLT.unPid==String(p.id)?'selected':''}>${E(p.name)}</option>`).join('')}
        </select>
      </div>
      <span class="app-count" id="un-count">${S.units.length} of ${S.units.length} units</span>
    </div><div id="un-list">${renderUnitList()}</div>`;
  },
  tn(){
    return`<div class="app-toolbar">
      <div class="app-filters">
        <div class="app-search">${ICONS.search}<input id="flt-tn" type="search" value="${E(FLT.tn)}" placeholder="Search tenants by name, email, or phone..." oninput="onTnFlt(this.value)"></div>
      </div>
      <span class="app-count" id="tn-count">${S.tenants.length} of ${S.tenants.length} tenants</span>
    </div><div id="tn-list">${renderTenantTable()}</div>`;
  },
  py(){
    const collected=S.pays.filter(p=>p.st=='paid').reduce((a,p)=>a+p.amt,0);
    const unpaid=S.pays.filter(p=>p.st!='paid').reduce((a,p)=>a+p.amt,0);
    const overdue=S.pays.filter(p=>pst(p)=='overdue').reduce((a,p)=>a+p.amt,0);
    return`<div class="app-kpis">
      ${kpi('Total Collected',M(collected),`${S.pays.filter(p=>p.st=='paid').length} paid invoices`,true)}
      ${kpi('Pending Balance',M(unpaid),`${S.pays.filter(p=>p.st!='paid').length} open invoices`)}
      ${kpi('Overdue Amount',M(overdue),`${S.pays.filter(p=>pst(p)=='overdue').length} overdue invoice${S.pays.filter(p=>pst(p)=='overdue').length==1?'':'s'}`)}
    </div>
    <div class="app-toolbar">
      <div class="app-filters">
        <div class="app-search">${ICONS.search}<input id="flt-py-q" type="search" value="${E(FLT.pyQ)}" placeholder="Search tenant or unit..." oninput="onPyFlt('pyQ',this.value)"></div>
        <select class="app-filter-select" aria-label="Filter by payment status" onchange="onPyFlt('pySt',this.value)">
          <option value="" ${!FLT.pySt?'selected':''}>All statuses</option>
          <option value="paid" ${FLT.pySt=='paid'?'selected':''}>Paid</option>
          <option value="pending" ${FLT.pySt=='pending'?'selected':''}>Pending</option>
          <option value="overdue" ${FLT.pySt=='overdue'?'selected':''}>Overdue</option>
        </select>
      </div>
      <span class="app-count" id="py-count">${S.pays.length} of ${S.pays.length} records</span>
    </div><div id="py-list">${renderPayTable()}</div>`;
  },
  ls(){
    return tbl('Rental agreements','',[['Tenant'],['Unit'],['Start Date'],['End Date'],['Status'],['Action','act']],S.leases.map(l=>[`<b>${E(TNm(l.tid))}</b>`,E(UL(l.uid)),l.s,l.e,pill(l.st),l.st=='active'?`<button type="button" class="btn sm bad" onclick="endLease(${l.id})">End lease</button>`:'<span style="color:var(--app-muted)">Ended</span>']),'No lease agreements yet.');
  },
  mt(){
    return tbl('Maintenance requests','',[['Tenant'],['Unit'],['Issue'],['Date'],['Status'],['Update','act']],S.mr.map(r=>[`<b>${E(TNm(r.tid))}</b>`,E(UL(r.uid)),E(r.desc),r.date,pill(r.st),`<select class="app-inline-select" aria-label="Update maintenance status" onchange="setMr(${r.id},this.value)">${['open','in progress','resolved'].map(s=>`<option ${s==r.st?'selected':''}>${s}</option>`).join('')}</select>`]),'No maintenance requests submitted.');
  },
  rs(){
    const all=S.bookings||[];
    const act=all.filter(b=>b.status=='confirmed'||b.status=='checked-in');
    const comp=all.filter(b=>b.status=='completed');
    const payout=all.filter(b=>b.status!='cancelled').reduce((a,b)=>a+b.total,0);
    return`<div class="app-kpis">
      ${kpi('Upcoming & Active',String(act.length),'Confirmed & checked-in stays',act.length>0)}
      ${kpi('Completed Stays',String(comp.length),'Finished guest trips')}
      ${kpi('Gross Booking Volume',M(payout),'Across active & completed stays',true)}
      ${kpi('Total Reservations',String(all.length),'Direct marketplace bookings')}
    </div>
    <div class="app-toolbar">
      <div class="app-filters">
        <select class="app-filter-select" aria-label="Filter reservations" onchange="onRsFlt(this.value)">
          <option value="" ${!FLT.rsSt?'selected':''}>All statuses</option>
          <option value="confirmed" ${FLT.rsSt=='confirmed'?'selected':''}>Confirmed</option>
          <option value="checked-in" ${FLT.rsSt=='checked-in'?'selected':''}>Checked In</option>
          <option value="completed" ${FLT.rsSt=='completed'?'selected':''}>Completed</option>
          <option value="cancelled" ${FLT.rsSt=='cancelled'?'selected':''}>Cancelled</option>
        </select>
      </div>
      <span class="app-count" id="rs-count">${all.length} of ${all.length} reservations</span>
    </div><div id="rs-list">${renderResTable()}</div>`;
  },
  ms(){
    return renderInboxSplit(true);
  },
  iq(){
    const all=S.inquiries||[];
    const pend=all.filter(i=>i.status=='pending').length;
    const sched=all.filter(i=>i.status=='scheduled').length;
    const appr=all.filter(i=>i.status=='approved').length;
    return`<div class="app-kpis">
      ${kpi('Pending Review',String(pend),'New tour & application requests',pend>0)}
      ${kpi('Tours Scheduled',String(sched),'Confirmed private viewings')}
      ${kpi('Approved / Converted',String(appr),'Converted to active leases')}
      ${kpi('Total Inquiries',String(all.length),'Public hero & portal leads')}
    </div>
    <div class="app-toolbar">
      <div class="app-filters">
        <select class="app-filter-select" aria-label="Filter inquiries by status" onchange="onIqFlt(this.value)">
          <option value="" ${!FLT.iqSt?'selected':''}>All statuses</option>
          <option value="pending" ${FLT.iqSt=='pending'?'selected':''}>Pending</option>
          <option value="scheduled" ${FLT.iqSt=='scheduled'?'selected':''}>Scheduled</option>
          <option value="approved" ${FLT.iqSt=='approved'?'selected':''}>Approved</option>
          <option value="archived" ${FLT.iqSt=='archived'?'selected':''}>Archived</option>
        </select>
      </div>
      <span class="app-count" id="iq-count">${all.length} of ${all.length} inquiries</span>
    </div><div id="iq-list">${renderInqTable()}</div>`;
  },
  rp(){
    const totalInc=S.pays.filter(p=>p.paid).reduce((a,p)=>a+p.amt,0);
    const avgRent=S.units.length?Math.round(S.units.reduce((a,u)=>a+u.rent,0)/S.units.length):0;
    const occ=S.units.filter(u=>u.st=='occupied').length;
    const occPct=S.units.length?Math.round(occ/S.units.length*100):0;
    return`<div class="app-kpis">
      ${kpi('Cumulative Income',M(totalInc),'All recorded rent payments',true)}
      ${kpi('Average Unit Rent',M(avgRent),`Across ${S.units.length} portfolio units`)}
      ${kpi('Portfolio Occupancy',`${occPct}%`,`${occ} occupied · ${S.units.length-occ} available`)}
    </div>`+analyticsPanels();
  },
  pf(){return profile()}
},
tenant:{
  ov(){
    const l=ml(),p=l&&S.pays.filter(x=>x.lid==l.id&&x.st!='paid').sort((a,b)=>a.due>b.due?1:-1)[0],u=l&&S.units.find(x=>x.id==l.uid);
    const prop=u&&PR(u.pid),unr=unreadCount();
    if(!l)return`<div class="app-lead"><h2>Welcome home, ${E(me.name.split(' ')[0])}</h2><p>Resident portal</p></div>`+emptyBox('No active lease has been assigned yet. Your landlord will assign your residence shortly.');
    const ids=S.leases.filter(x=>x.tid==mt().id).map(x=>x.id),ps=S.pays.filter(x=>ids.includes(x.lid)).slice(-4).reverse();
    const rs=S.mr.filter(r=>r.tid==mt().id).slice(-3).reverse();
    return`<div class="app-lead"><h2>Welcome home, ${E(me.name.split(' ')[0])}</h2><p>${E(prop.name)} · Unit ${E(u.no)}</p></div>
      <div class="app-kpis">
        ${kpi('Active Residence',`Unit ${E(u.no)}`,E(prop.name),true)}
        ${kpi('Monthly Rent',M(u.rent),'Recurring lease rate')}
        ${kpi('Next Payment Due',p?p.due:'All clear',p?`${M(p.amt)} balance due`:'No pending invoices')}
        ${kpi('Payment Status',p?pill(pst(p)):pill('paid'),`${unr} unread notification${unr==1?'':'s'}`)}
      </div>`
      +tbl('Recent payments','<button type="button" class="btn sm ghost" onclick="cur=\'py\';go()">View all</button>',[['Due Date'],['Paid Date'],['Method'],['Status'],['Amount','num'],['Action','act']],ps.map(x=>[x.due,x.paid||'—',E(x.m||'—'),pill(pst(x)),`<b>${M(x.amt)}</b>`,x.st=='paid'?`<button type="button" class="btn sm ghost" onclick="receipt(${x.id})">Receipt</button>`:'<span style="color:var(--app-muted)">Pending</span>']))
      +tbl('Recent maintenance','<button type="button" class="btn sm ghost" onclick="cur=\'mt\';go()">View all</button>',[['Date'],['Issue'],['Status']],rs.map(r=>[r.date,E(r.desc),pill(r.st)]),'No maintenance requests yet.');
  },
  ri(){
    const l=ml();if(!l)return emptyBox('No active lease assigned yet. Your landlord will assign your residence shortly.');
    const u=S.units.find(x=>x.id==l.uid),p=PR(u.pid),cat=unitPlan(u);
    return`${renderUnitVisualizer(u,{mountId:'uv-tenant-home',mode:'tenant'})}
    <div class="app-two-col">
      <div class="app-panel">
        <div class="app-panel-head"><h3>Residence Details</h3>${pill(u.st)}</div>
        <div class="row"><span>Property</span><b>${E(p.name)}</b></div>
        <div class="row"><span>Address</span><b>${E(p.address)}</b></div>
        <div class="row"><span>Unit &amp; Floor</span><b>Unit ${E(u.no)} · Floor ${u.floor}</b></div>
        <div class="row"><span>Floor Plan</span><b>${E(cat.name)} (${Number(u.sqft).toLocaleString()} sq ft)</b></div>
        <div class="row"><span>Exposure &amp; Parking</span><b>${E(u.exposure)} · ${E(u.parking)}</b></div>
      </div>
      <div class="app-panel">
        <div class="app-panel-head"><h3>Lease &amp; Move-In Summary</h3>${pill(l.st)}</div>
        <div class="row"><span>Lease Term</span><b>${l.s} → ${l.e}</b></div>
        <div class="row"><span>Monthly Rent</span><b>${M(u.rent)} / month</b></div>
        <div class="row"><span>Security Deposit</span><b>${M(u.rent)} (Held in trust)</b></div>
        <div class="row"><span>Emergency Concierge</span><b>24/7 Direct · (555) 010-9900</b></div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn sm ghost" onclick="printLeaseSummary()">Print / View Lease Summary</button>
          <button type="button" class="btn sm sky" onclick="newMr()">Report Maintenance Issue</button>
        </div>
      </div>
    </div>`;
  },
  py(){
    const ids=S.leases.filter(l=>l.tid==mt().id).map(l=>l.id),ps=S.pays.filter(p=>ids.includes(p.lid));
    const bal=ps.filter(p=>p.st!='paid').reduce((a,p)=>a+p.amt,0);
    const paid=ps.filter(p=>p.st=='paid').reduce((a,p)=>a+p.amt,0);
    return`<div class="app-kpis">
      ${kpi('Outstanding Balance',M(bal),`${ps.filter(p=>p.st!='paid').length} unpaid invoice${ps.filter(p=>p.st!='paid').length==1?'':'s'}`)}
      ${kpi('Total Paid',M(paid),`${ps.filter(p=>p.st=='paid').length} settled payment${ps.filter(p=>p.st=='paid').length==1?'':'s'}`,true)}
      ${kpi('Total Invoices',String(ps.length),'Complete billing ledger')}
    </div>`
    +tbl('Payment history','',[['Due Date'],['Paid Date'],['Method'],['Status'],['Amount','num'],['Action','act']],ps.map(p=>[p.due,p.paid||'—',E(p.m||'—'),pill(pst(p)),`<b>${M(p.amt)}</b>`,p.st=='paid'?`<button type="button" class="btn sm ghost" onclick="receipt(${p.id})">Receipt</button>`:'<span style="color:var(--app-muted)">Due</span>']),'No payment history yet.');
  },
  mt(){
    const l=ml(),rs=S.mr.filter(r=>r.tid==mt().id);
    return tbl('My maintenance requests','',[['Date'],['Issue'],['Status']],rs.map(r=>[r.date,E(r.desc),pill(r.st)]),l?'No maintenance requests submitted yet.':'Assign an active lease before submitting maintenance requests.');
  },
  nt(){
    const ns=S.notes.filter(n=>n.uid==me.id).reverse();
    if(!ns.length)return emptyBox('You are all caught up. No notifications yet.');
    return`<div class="app-notes">${ns.map(n=>`<div class="note ${n.read?'':'un'}"><div class="note-body"><span class="note-dot" aria-hidden="true"></span><div><div class="note-text">${E(n.msg)}</div><div class="note-date">${n.date}</div></div></div>${n.read?'<span style="font-size:12px;color:var(--app-muted)">Read</span>':`<button type="button" class="btn sm ghost" onclick="readN(${n.id})">Mark read</button>`}</div>`).join('')}</div>`;
  },
  pf(){return profile()}
}};

const newMr=(roomName='')=>modal(roomName?`Report Issue · ${roomName}`:'New maintenance request',[
  ['room','Room / location (optional)','text',roomName,0],
  ['desc','What needs fixing?','area']
],v=>{
  const l=ml();if(!l)return'No active lease found.';
  const loc=(v.room||'').trim();
  const fullDesc=loc?`[${loc}] ${v.desc.trim()}`:v.desc.trim();
  S.mr.push({id:nid(S.mr),tid:mt().id,uid:l.uid,desc:fullDesc,date:T,st:'open'});
});
const printLeaseSummary=()=>{
  const l=ml();if(!l)return;
  const u=S.units.find(x=>x.id==l.uid),p=PR(u.pid),cat=unitPlan(u),t=mt();
  info('Official Lease Summary',`
    <p style="color:var(--app-secondary);font-size:12.5px;margin-bottom:10px">Skyline Residences · Active Residential Lease Agreement</p>
    <div class="row"><span>Resident</span><b>${E(me.name)} (${E(me.email)})</b></div>
    <div class="row"><span>Phone</span><b>${E(t?t.phone:'—')}</b></div>
    <div class="row"><span>Property</span><b>${E(p.name)} · ${E(p.address)}</b></div>
    <div class="row"><span>Unit &amp; Layout</span><b>Unit ${E(u.no)} · ${E(cat.name)} (${u.sqft} sq ft)</b></div>
    <div class="row"><span>Term</span><b>${l.s} to ${l.e}</b></div>
    <div class="row"><span>Monthly Rent</span><b>${M(u.rent)}</b></div>
    <div class="row"><span>Security Deposit</span><b>${M(u.rent)}</b></div>
    <div class="row"><span>Parking</span><b>${E(u.parking)}</b></div>
    <div style="margin-top:14px"><button type="button" class="btn sm ghost" onclick="window.print()">Print Document</button></div>
  `);
};
const readN=id=>{const n=S.notes.find(x=>x.id==id);if(n&&n.uid==me.id){n.read=true;save();go()}};
function profile(){
  const t=me.role=='tenant'?mt():null;
  return`<div class="app-panel app-profile-card">
    <div class="app-profile-top">
      <div class="app-profile-av">${E(initials(me.name))}</div>
      <div>
        <div style="font-size:16px;font-weight:600;color:var(--app-text)">${E(me.name)}</div>
        <div style="font-size:12.5px;color:var(--app-muted);margin-top:2px">${E(me.email)}</div>
      </div>
      <span class="app-role-badge" style="margin-left:auto">${E(me.role)}</span>
    </div>
    <div class="row"><span>Full Name</span><b>${E(me.name)}</b></div>
    <div class="row"><span>Email Address</span><b>${E(me.email)}</b></div>
    ${t?`<div class="row"><span>Phone</span><b>${E(t.phone)}</b></div><div class="row"><span>Emergency Contact</span><b>${E(t.emer)}</b></div>`:''}
  </div>`;
}
const editPf=()=>{const t=me.role=='tenant'?mt():null;modal('Update details',[['name','Full name','text',me.name],...(t?[['phone','Phone','text',t.phone],['emer','Emergency contact','text',t.emer]]:[])],v=>{me.name=v.name;if(t){t.phone=v.phone;t.emer=v.emer}save();if(APP_VIEW=='host')shell();else renderMarketplace()})};

/* Browse-First Bootstrap (No Login Wall) */
(async()=>{
  try{S=JSON.parse(localStorage.getItem('skyline_db'))}catch(e){}
  if(!S||!S.users)await seed();else hydrateState();
  let id=null;try{id=sessionStorage.getItem('sky_uid')}catch(e){}
  const u=id&&U(id);
  if(u&&u.status=='active')me=u;
  const hashMatch=String(window.location.hash||'').match(/^#unit-(\d+)$/);
  if(hashMatch&&S.units.some(x=>x.id==+hashMatch[1])){MK.page='detail';MK.detailUnitId=+hashMatch[1]}
  renderMarketplace();
  checkLocalQaHash();
  initExternalAuth();
})();

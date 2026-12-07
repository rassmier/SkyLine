const LOGO='<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#38bdf8"/><path d="M9 24V15l5-4v13M15 24V9l6 4v11M22 24v-8l4 3v5" stroke="#0b1f3a" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>';
const LUX_EMBLEM='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V11l5-3.5V20M10 20V5l6 3.5V20M17 20v-7l3 2v5M2.5 20h19" stroke="#D8B878" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICO_ARROW='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>';
const ICO_EYE='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
const ICO_EYE_OFF='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>';
const HERO_SKYLINE='https://images.unsplash.com/photo-1593981551608-e2faa3126833?auto=format&fit=crop&w=2400&q=85';
const HERO_SKYLINE_FALLBACK='https://images.unsplash.com/photo-1767749580008-9f836a3849a9?auto=format&fit=crop&w=2400&q=85';
const $=s=>document.querySelector(s),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),M=n=>'\u20B1'+Math.round(Number(n)||0).toLocaleString('en-PH'),fmtMoney=M;
const T=new Date().toISOString().slice(0,10),D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
async function H(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
let S,me=null,cur='ov';
const save=()=>{try{localStorage.setItem('skyline_db',JSON.stringify(S))}catch(e){}};
const nid=a=>Math.max(0,...a.map(x=>x.id))+1;

/* ==========================================================================
   ARCHITECTURAL 2.5D FLOOR PLAN CATALOG & INLINE SVG ENGINE
   ========================================================================== */
const PHOTO_FALLBACK="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#141418"/><rect x="40" y="40" width="720" height="420" rx="8" fill="none" stroke="#2a2a32" stroke-width="2"/><text x="400" y="242" text-anchor="middle" fill="#D8B878" font-family="sans-serif" font-size="14" letter-spacing="4">SKYLINE CEBU RESIDENCES</text><text x="400" y="270" text-anchor="middle" fill="#71717A" font-family="sans-serif" font-size="12">Architectural Interior Preview</text></svg>');

const INTERIOR_PHOTOS={
  living1:{url:'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?auto=format&fit=crop&w=1400&q=82',title:'Living Lounge',caption:'Floor-to-ceiling twilight glazing with warm recessed architectural lighting'},
  living2:{url:'https://images.unsplash.com/photo-1591965293284-79d4586f4520?auto=format&fit=crop&w=1400&q=82',title:'Sunlit Living & Dining',caption:'Wide-plank light oak flooring with open sightlines to the terrace'},
  living3:{url:'https://images.unsplash.com/photo-1747253523783-e680e3682020?auto=format&fit=crop&w=1400&q=82',title:'Panoramic Glass Salon',caption:'Corner architectural glass walls with seamless indoor-outdoor flow'},
  kitchen1:{url:'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1400&q=82',title:'Marble Galley & Island',caption:'Honed marble counters, matte custom millwork, and integrated appliances'},
  kitchen2:{url:'https://images.unsplash.com/photo-1792541706809-e1e3046e7784?auto=format&fit=crop&w=1400&q=82',title:'Chef\u2019s Quartz Island',caption:'Waterfall marble island with breakfast seating and induction cooktop'},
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
    defaultExposure:'Cebu IT Park & Tops View',
    defaultFurnished:'Semi-Furnished',
    defaultParking:'1 Underground Stall',
    defaultAmenities:['Private Corner Balcony','Quartz Kitchen Island','Separate Tub & Glass Shower','In-Suite Laundry Room','Walk-In Closet','Floor-to-Ceiling Glass'],
    defaultPhotos:[INTERIOR_PHOTOS.living1,INTERIOR_PHOTOS.kitchen2,INTERIOR_PHOTOS.bedroom1,INTERIOR_PHOTOS.bath1],
    rooms:[
      {id:'balcony',name:'Private Balcony',dims:"18'5\" \u00D7 6'3\"",sqft:115,finish:'Architectural Concrete Pavers',features:['Full-length west-facing balcony','Bistro dining set for two','Dual sliding glass door access','Exterior electrical outlet']},
      {id:'living',name:'Living Room',dims:"13'6\" \u00D7 10'11\"",sqft:148,finish:'Warm Light-Oak Plank',features:['Floor-to-ceiling corner glazing','Pre-wired fiber & media wall','Recessed dimmable LED lighting','Acoustic double-pane glass']},
      {id:'dining',name:'Dining Area',dims:"13'6\" \u00D7 10'1\"",sqft:136,finish:'Warm Light-Oak Plank',features:['Seats 6 comfortably','Open sightline to island kitchen','Pendant light junction box','Direct balcony access']},
      {id:'kitchen',name:'Island Kitchen',dims:"8'11\" \u00D7 13'6\"",sqft:120,finish:'Warm Oak & Honed Quartz',features:['Waterfall marble island with 3 barstools','4-burner induction cooktop','Undermount stainless double sink','Integrated fridge & dishwasher']},
      {id:'bedroom',name:'Primary Bedroom',dims:"11'3\" \u00D7 11'9\"",sqft:132,finish:'Warm Light-Oak Plank',features:['Accommodates King bed & nightstands','Walk-in wardrobe with dual rails','Blackout roller shade track','Private acoustic wall insulation']},
      {id:'bath',name:'Spa Bathroom',dims:"9'6\" \u00D7 11'8\"",sqft:111,finish:'Honed Grey Stone Tile',features:['Deep freestanding soaking tub','Frameless walk-in glass rain shower','Floating marble vanity & backlit mirror','Heated stone tile floor']},
      {id:'laundry',name:'Laundry & Entry',dims:"5'6\" \u00D7 7'10\"",sqft:83,finish:'Cool Concrete Stone Tile',features:['Full-size washer & heat-pump dryer','Built-in entry coat closet','Folding quartz shelf','Smart keyless entry lock']}
    ]
  },
  'studio-compact':{
    key:'studio-compact',
    name:'Executive Compact 1BR',
    shortName:'Compact 1BR',
    sqft:590,beds:1,baths:1,
    defaultExposure:'Banilad Garden Courtyard',
    defaultFurnished:'Furnished',
    defaultParking:'Bike Locker + Street Permit',
    defaultAmenities:['Marble Galley Kitchen','Walk-In Glass Shower','In-Suite Stacked Laundry','Panoramic South Glazing','Smart Entry Lock'],
    defaultPhotos:[INTERIOR_PHOTOS.kitchen1,INTERIOR_PHOTOS.living2,INTERIOR_PHOTOS.bedroom2,INTERIOR_PHOTOS.bath1],
    rooms:[
      {id:'entry',name:'Entry & Foyer',dims:"7'4\" \u00D7 5'8\"",sqft:42,finish:'Cool Stone Tile',features:['Smart keyless entry door','Full-height coat closet','Concealed electrical & fiber panel']},
      {id:'bath',name:'Tiled Shower Bath',dims:"8'4\" \u00D7 7'2\"",sqft:60,finish:'Matte Grey Porcelain Tile',features:['Frameless walk-in glass shower','Floating stone vanity sink','Water-efficient dual-flush WC','Exhaust humidity sensor']},
      {id:'laundry',name:'Laundry Alcove',dims:"5'4\" \u00D7 6'8\"",sqft:36,finish:'Cool Stone Tile',features:['Stacked front-load washer & dryer','Overhead linen cabinetry','Leak detection shutoff valve']},
      {id:'kitchen',name:'Marble Galley Kitchen',dims:"9'8\" \u00D7 7'10\"",sqft:76,finish:'Warm Oak & Marble',features:['Parallel marble countertops','4-burner induction range','Stainless sink & pull-down spray','Integrated panel refrigerator']},
      {id:'living',name:'Living & Dining Nook',dims:"14'8\" \u00D7 12'4\"",sqft:181,finish:'Warm Light-Oak Plank',features:['Open lounge + round bistro dining nook','Expansive south-facing window wall','Integrated thermostat & climate zone']},
      {id:'bedroom',name:'Quiet Bedroom',dims:"10'8\" \u00D7 10'2\"",sqft:109,finish:'Warm Light-Oak Plank',features:['Queen bed layout with woven rug','Built-in reach-in wardrobe','South garden window with shades']}
    ]
  },
  'loft-1br-terrace':{
    key:'loft-1br-terrace',
    name:'1BR Grand Terrace Residence',
    shortName:'1BR Grand Terrace',
    sqft:760,beds:1,baths:1,
    defaultExposure:'South Cebu & Mactan Channel',
    defaultFurnished:'Unfurnished',
    defaultParking:'1 Underground Stall',
    defaultAmenities:['22 ft Panoramic Terrace','Peninsula Kitchen + Barstools','In-Suite Laundry Alcove','Deep Soaking Tub','Wide-Plank Oak Floors'],
    defaultPhotos:[INTERIOR_PHOTOS.kitchen3,INTERIOR_PHOTOS.living3,INTERIOR_PHOTOS.bedroom1,INTERIOR_PHOTOS.bath1],
    rooms:[
      {id:'balcony',name:'Grand Terrace',dims:"22'4\" \u00D7 8'0\"",sqft:178,finish:'Exterior Stone Deck Pavers',features:['Extra-wide 22-foot outdoor terrace','Outdoor lounge & dining space','Dual glass terrace doors','Privacy glass architectural balustrade']},
      {id:'bedroom',name:'Primary Bedroom',dims:"12'10\" \u00D7 10'0\"",sqft:128,finish:'Warm Light-Oak Plank',features:['Direct terrace door access','Full-wall built-in wardrobe','Fits Queen or King bed cleanly','Acoustic glazing']},
      {id:'living',name:'Living & Dining',dims:"20'8\" \u00D7 12'0\"",sqft:248,finish:'Warm Light-Oak Plank',features:['Expansive 20-foot open living/dining span','Terrace wall of glass','Dedicated dining & lounge zones','Dimmable track & recessed lighting']},
      {id:'kitchen',name:'Peninsula Kitchen',dims:"8'6\" \u00D7 10'4\"",sqft:88,finish:'Warm Oak & White Quartz',features:['8\'6" quartz peninsula with 3 barstools','4-burner glass cooktop & oven','Undermount sink & dishwasher','Full-height pantry cabinetry']},
      {id:'laundry',name:'Entry & Laundry',dims:"6'2\" \u00D7 6'8\"",sqft:41,finish:'Cool Concrete Tile',features:['Direct foyer entry with coat closet','Enclosed stacked washer/dryer','Smart intercom panel']},
      {id:'bath',name:'Bathroom',dims:"10'0\" \u00D7 5'8\"",sqft:57,finish:'Honed Grey Stone Tile',features:['Deep soaking tub with glass splash panel','Wide quartz vanity & storage drawer','Heated towel bar & stone tile']}
    ]
  },
  'penthouse-2br':{
    key:'penthouse-2br',
    name:'2BR Penthouse Suite',
    shortName:'2BR Penthouse',
    sqft:1240,beds:2,baths:2,
    defaultExposure:'Panoramic Cebu Skyline',
    defaultFurnished:'Semi-Furnished',
    defaultParking:'2 Underground Stalls',
    defaultAmenities:['Wrap-Around Corner Terrace','2 Full Baths + Double Vanity','Chef\u2019s Island Kitchen','Primary + Guest/Office Suite','2 Underground Parking Stalls','Private Smart Climate Zones'],
    defaultPhotos:[INTERIOR_PHOTOS.living3,INTERIOR_PHOTOS.kitchen2,INTERIOR_PHOTOS.bedroom1,INTERIOR_PHOTOS.bath1],
    rooms:[
      {id:'balcony',name:'Wrap-Around Terrace',dims:"28'0\" \u00D7 7'6\"",sqft:210,finish:'Architectural Concrete Pavers',features:['L-shaped corner skyline wrap-around terrace','Multiple lounge & outdoor dining zones','Exterior lighting & frost-free water bib']},
      {id:'living',name:'Grand Living & Dining',dims:"18'4\" \u00D7 14'2\"",sqft:260,finish:'Warm Light-Oak Plank',features:['Panoramic dual-exposure glass walls','L-sectional lounge + 6-seat dining zone','10-foot architectural ceiling height']},
      {id:'kitchen',name:'Chef\u2019s Island Kitchen',dims:"12'6\" \u00D7 11'4\"",sqft:142,finish:'Warm Oak & Calacatta Quartz',features:['Oversized quartz island with 4 stools','Professional 4-burner induction range','Double-door integrated refrigerator','Wine cooler & pantry wall']},
      {id:'bedroom',name:'Primary Suite',dims:"13'2\" \u00D7 12'4\"",sqft:162,finish:'Warm Light-Oak Plank',features:['King suite with corner terrace views','Walk-in dressing closet','Direct access to double-sink bath']},
      {id:'bath',name:'Primary Double Bath',dims:"10'6\" \u00D7 7'2\"",sqft:75,finish:'Honed Grey Stone Tile',features:['Double marble vanity sink','Freestanding tub + frameless glass shower','Radiant heated stone flooring']},
      {id:'guest',name:'Guest Suite / Office',dims:"11'4\" \u00D7 10'4\"",sqft:117,finish:'Warm Light-Oak Plank',features:['Flexible second bedroom or executive studio','Built-in closet & desk alcove','Full-height architectural window']},
      {id:'powder',name:'Entry & Powder Bath',dims:"7'2\" \u00D7 6'8\"",sqft:48,finish:'Cool Concrete Stone Tile',features:['Foyer gallery entry with coat closet','Dedicated guest powder room (WC + vanity)','Concealed laundry niche']}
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
      ${fpLabel(226,382,'Chef\u2019s Kitchen',byId('kitchen').dims,bp,mini)}
      ${fpLabel(526,222,'Primary Suite',byId('bedroom').dims,bp,mini)}
      ${fpLabel(510,294,'Primary Bath',byId('bath').dims,bp,mini)}
      ${fpLabel(534,406,'Guest Suite',byId('guest').dims,bp,mini)}
      ${fpLabel(388,382,'Entry',byId('powder').dims,bp,mini)}
    `;
  }

  return`<svg viewBox="0 0 640 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${E(plan.name)} architectural floor plan">${fpDefs(p,bp.on)}${body}</svg>`;
}

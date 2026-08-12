/* ====== IMAGE PATHS (external asset files) ====== */
function src(cat, n){ return `assets/images/${cat}/${n}.jpg`; }

document.getElementById('heroImg').src = "assets/images/special/hero.jpg";
document.getElementById('sigImg').src = "assets/images/special/sig.jpg";
document.getElementById('workBanner').src = src('arch', 13);

/* ====== PROJECT DEFINITIONS (urban + architecture kept in separate source lists, then merged and shuffled below) ====== */
const urbanProjects = [
  {
    id:"u01", section:"Urban Planning", title:"Green &amp; Blue Network Plan", subtitle:"Dissertation Research Project",
    facts:[["Where","Patan, Gujarat, India"],["What","City-wide green infrastructure study"],["Context","Dissertation Research Project, Sem 04, Faculty of Planning, CEPT"],["For","Mahila Housing Trust, Ahmedabad"]],
    caption:"A city-wide green-blue infrastructure strategy for the Tier-3 city of Patan: mapping tree cover and land surface temperature, identifying intervention zones, and proposing a costed, phased plantation and green-streets network for the Municipal Corporation.",
    credit:"Research and words by Guruprasad Phansekar",
    cat:"urban", pages:[3,4,5,6,7,8,9,10,11,12]
  },
  {
    id:"u02", section:"Urban Planning", title:"Endless Potential", subtitle:"Santacruz, BKC and Kalina Local Area Plan",
    facts:[["Where","Santacruz, BKC and Kalina, Mumbai"],["What","UERP Studio, Local Area Plan"],["Context","Master of Urban Planning, Sem 03, Winter 2024"],["With","Team of 4"]],
    caption:"A form-based Local Area Plan anchoring BKC, Santacruz East and Kalina around Mumbai's upcoming High-Speed Rail station: integrating Mithi River restoration, zoning, transportation, and phased land-readjustment scenarios.",
    credit:"Lead author, with Team Mumbai-HSR",
    cat:"urban", pages:[13,14,15,16,17,18,19,20,21,22,23]
  },
  {
    id:"u03", section:"Urban Planning", title:"Bhopal Development Plan 2041", subtitle:"Development Plan Studio",
    facts:[["Where","Bhopal, Madhya Pradesh, India"],["What","Citywide Development Plan"],["Context","Master of Urban Planning, Sem 02, Spring 2024"],["With","Group analysis of 11, DP proposal group of 4"]],
    caption:"A citywide Development Plan for Bhopal built around mixed-use zoning, a liberalised FSI structure, TDR mechanisms, road and green-blue proposals, and a costed, phased Town Planning Scheme rollout.",
    credit:"Contributing planner, Team Bhopal",
    cat:"urban", pages:[24,25,26,27,28,29,30,31,32,33,34,35]
  },
  {
    id:"u04", section:"Urban Planning", title:"Asarwa, the Urban Mosaic", subtitle:"Understanding the City",
    facts:[["Where","Asarwa, Ahmedabad, Gujarat"],["What","Precinct-level urban reading"],["Context","Master of Urban Planning, Sem 01"],["With","Individual project"]],
    caption:"A precinct-level reading of Asarwa around its historic lake: land use and built form, street network and walkability, municipal services, housing choices, informal livelihoods, and a governance proposal for street-vending reform.",
    credit:"Research and words by Guruprasad Phansekar",
    cat:"urban", pages:[36,37,38,39,40,41,42,43,44,45,46]
  }
];

const archProjects = [
  {
    id:"a01", section:"Architecture", title:"Alice L. Walton School of Medicine", subtitle:"Landscape Design",
    facts:[["Where","Bentonville, AR, USA"],["Scale","55,750.5 sqm"],["Context","Professional Work, OSD, Landscape Design, 2023"],["With","Team of 9"]],
    caption:"OSD-led landscape scheme fusing the new School of Medicine with the Whole Health Institute and Crystal Bridges through bike and walking trails: a rooftop park-terrace, wetland garden, and a stone runnel cascading through the site.",
    credit:"Simon David, Chris Gates, Ethan McKnight, Scott Kelly, Vignir Eythorsson, Shyam Chandarana, Ezra Royce, Soham Waghela, Guruprasad Phansekar",
    cat:"arch", pages:[3,4,5,6,7,8]
  },
  {
    id:"a02", section:"Architecture", title:"Casetta Hudson Hotel", subtitle:"Landscape Design",
    facts:[["Where","601 Union Street, Hudson, New York"],["Scale","4,000 sqm"],["Context","Professional Work, OSD, Landscape Design, 2022"],["With","Team of 5"]],
    caption:"Landscape design for a boutique hotel conversion: functional zones, water features and lighting layered onto a historic mansion, balancing country-present and town-historic material palettes.",
    credit:"Simon David, Chris Gates, Vignir Eythorsson, Ahmed Al Yaseen, Guruprasad Phansekar",
    cat:"arch", pages:[9,10,11,12]
  },
  {
    id:"a03", section:"Architecture", title:"Adaptive Reuse, Stadium to Housing", subtitle:"Undergraduate Thesis",
    facts:[["Where","Puri, Odisha, India"],["Scale","75,125 sqm"],["Context","Undergraduate Thesis, Prof. Rupali Gupte, 2022"],["With","Individual project"]],
    caption:"A hockey stadium built for the 2023 World Cup, designed from day one to convert into cyclone-resilient housing once the tournament ends: reusing the seating structure's steel frame as a residential superstructure.",
    credit:"Thesis and words by Guruprasad Phansekar",
    cat:"arch", pages:[13,14,15,16,17]
  },
  {
    id:"a04", section:"Architecture", title:"College of Architecture", subtitle:"Undergraduate Project",
    facts:[["Where","Aurangabad, Maharashtra, India"],["Scale","16,500 sqm"],["Context","Undergraduate Project, Sem VI, 2020"],["With","Individual project"]],
    caption:"A campus organised around a central courtyard and an open-air theatre tucked into the academic block, oriented to protect against Nagpur's low-angle and southern sun while encouraging peer critique and interaction.",
    credit:"Design and words by Guruprasad Phansekar",
    cat:"arch", pages:[18,19,20,21]
  },
  {
    id:"a05", section:"Architecture", title:"Working Drawing", subtitle:"Load Bearing Structure and RCC Structure",
    facts:[["Bunglow","600 sqm, Load Bearing"],["Corporate HQ","1,800 sqm, RCC Structure"],["Context","Technical Drawing Exercise"],["With","Individual project"]],
    caption:"Setting-out, foundation, centre-line and floor plans for two structural systems: a load-bearing bungalow and an RCC-framed corporate headquarters.",
    credit:"Drawings by Guruprasad Phansekar",
    cat:"arch", pages:[22]
  },
  {
    id:"a06", section:"Architecture", title:"GM Park", subtitle:"Public Park at Bandra, Bandstand",
    facts:[["Where","Bandra, Bandstand, Mumbai"],["Scale","1,360 sqm"],["Context","Professional Work, Abraham John Architects, 2021"],["With","Team of 6"]],
    caption:"A stepped social landscape opposite Mannat, keeping the site's existing trees untouched and turning the steps into a place to sit, look out at the sea, and gather.",
    credit:"Abraham John, Alan, Guruprasad, Shyam, Maitrey, Niyati, Shruti",
    cat:"arch", pages:[23,24,25]
  },
  {
    id:"a07", section:"Architecture", title:"Santacruz Station Road", subtitle:"Footpath Design and Road Alignment",
    facts:[["Where","Santacruz, Mumbai"],["Scale","4,460 sqm"],["Context","Professional Work, Abraham John Architects, 2021"],["With","Team of 2"]],
    caption:"A footpath and hawker-alignment proposal for one of Mumbai's most crowded station roads: organising vendors, curb stones and stamped concrete to reclaim walking space.",
    credit:"Alan, Guruprasad",
    cat:"arch", pages:[26,27,28]
  },
  {
    id:"a08", section:"Architecture", title:"Christmas Tree", subtitle:"Fabrication Work at St. Stephen's Steps, Bandra",
    facts:[["Where","Bandra, Mumbai"],["Scale","4 sqm"],["Context","Professional Work, Abraham John Architects, Fabrication, 2020"],["With","Team of 3"]],
    caption:"A single steel line, bent and twisted like a constellation, forming the silhouette of an evergreen tree: a piece of public art made to bring people together after a year of isolation.",
    credit:"Alan, Guruprasad, Amey",
    cat:"arch", pages:[29,30]
  },
  {
    id:"a09", section:"Architecture", title:"Workshops &amp; Model Making", subtitle:"Brick Workshop, Sufi Dance and Hand-Made Models",
    facts:[["What","Academic workshops"],["Includes","Fink roof, contour, humanities and sundial models"],["Context","Hand-made models throughout academics"],["With","Individual and group work"]],
    caption:"Hands-on construction workshops, brick arches and bonds, a Sufi-dance geometry study, alongside hand-made models built across the five years of architectural education.",
    credit:"Model making and workshops by Guruprasad Phansekar",
    cat:"arch", pages:[31]
  },
  {
    id:"a10", section:"Architecture", title:"Graphic Design", subtitle:"Work for Self and NASA India",
    facts:[["Where","Self-initiated and NASA India"],["What","Poster and graphic design"],["Context","2021 to 2023"],["With","Designer"]],
    caption:"Poster and graphic design work: competition identities for NASA India's Global Sustainability Cohort and Griha Trophy, alongside personal illustration studies.",
    credit:"Design by Guruprasad Phansekar",
    cat:"arch", pages:[32]
  },
  {
    id:"a11", section:"Architecture", title:"Wall Painting", subtitle:"at St. Stephen's Steps, Bandra",
    facts:[["Where","St. Stephen's Steps, Bandra, Mumbai"],["What","Community mural"],["Context","2020 to 2021"],["With","Team of 8"]],
    caption:"A community mural painted with a team of seven others at St. Stephen's Steps, Bandra: turning a bare public stairway into a shared piece of colour.",
    credit:"Guruprasad, Saloni, Omkar, Nishi, Kiran, Soham, Bhargavi, Siddhesh",
    cat:"arch", pages:[33]
  }
];

/* ====== MERGE + SHUFFLE (urban planning and architecture presented as one body of work, not two separate sections) ====== */
const shuffledOrder = ["a01","u01","a06","u02","a03","u03","a08","u04","a02","a04","a07","a05","a09","a10","a11"];
const byId = {};
urbanProjects.forEach(p => byId[p.id] = p);
archProjects.forEach(p => byId[p.id] = p);
const allProjects = shuffledOrder.map(id => byId[id]);

/* ====== TABLE OF CONTENTS (single flowing index, no category split) ====== */
const tocList = document.getElementById('tocList');
tocList.innerHTML = allProjects.map((p,i) => `
    <a class="toc-row" href="#${p.id}">
      <span class="toc-num">${String(i+1).padStart(2,'0')}</span>
      <span class="toc-title">${p.title}</span>
      <span class="toc-dek"><span class="toc-tag">${p.section}</span> ${p.subtitle}</span>
    </a>
  `).join('');

/* ====== BUILD PROJECT CARDS ====== */
function buildProjectCard(p, idx, total){
  const wrap = document.createElement('div');
  wrap.className = 'project-card reveal' + (idx % 2 === 1 ? ' flip' : '');
  wrap.id = p.id;

  const factsHTML = p.facts.map(f => `<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('');

  const slidesHTML = p.pages.map((pg,i) =>
    `<div class="slide"><img loading="lazy" data-cat="${p.cat}" data-page="${pg}" data-idx="${i}" src="${src(p.cat,pg)}" alt="${p.title}, sheet ${i+1}"></div>`
  ).join('');

  const dotsHTML = p.pages.map((pg,i) => `<span class="dot ${i===0?'active':''}" data-i="${i}"></span>`).join('');

  wrap.innerHTML = `
    <div class="project-folio">
      <span>Feature <span class="rd">${String(idx+1).padStart(2,'0')}</span> / ${String(total).padStart(2,'0')}</span>
      <span class="folio-tag">${p.section}</span>
    </div>
    <div class="project-head">
      <div>
        <span class="project-num">${String(idx+1).padStart(2,'0')}.</span>
        <h3>${p.title}</h3>
        <span class="subtitle">${p.subtitle}</span>
      </div>
      <div class="fact-box">${factsHTML}</div>
    </div>
    <div class="slider ${p.pages.length<=1?'single':''}">
      <div class="slider-track-wrap cat-${p.cat}">
        <div class="slider-track">${slidesHTML}</div>
        <div class="slider-nav prev">&#8249;</div>
        <div class="slider-nav next">&#8250;</div>
      </div>
      <div class="slider-footer">
        <div class="dots">${dotsHTML}</div>
        <div class="sheet-count"><span class="cur">01</span> / ${String(p.pages.length).padStart(2,'0')}</div>
      </div>
    </div>
    <p class="project-caption dropcap">${p.caption}</p>
    <div class="credit-line"><b>Credits.</b> ${p.credit}</div>
  `;

  const track = wrap.querySelector('.slider-track');
  const dots = [...wrap.querySelectorAll('.dot')];
  const curEl = wrap.querySelector('.cur');
  let idx2 = 0;
  const total2 = p.pages.length;

  function go(n){
    idx2 = (n + total2) % total2;
    track.style.transform = `translateX(-${idx2*100}%)`;
    dots.forEach((d,i)=>d.classList.toggle('active', i===idx2));
    curEl.textContent = String(idx2+1).padStart(2,'0');
  }
  wrap.querySelector('.slider-nav.prev').addEventListener('click', ()=>go(idx2-1));
  wrap.querySelector('.slider-nav.next').addEventListener('click', ()=>go(idx2+1));
  dots.forEach((d,i)=> d.addEventListener('click', ()=>go(i)));

  let startX=0, dx=0, dragging=false;
  const wrapEl = wrap.querySelector('.slider-track-wrap');
  wrapEl.addEventListener('touchstart', e=>{startX=e.touches[0].clientX; dragging=true;}, {passive:true});
  wrapEl.addEventListener('touchmove', e=>{ if(!dragging) return; dx = e.touches[0].clientX-startX; }, {passive:true});
  wrapEl.addEventListener('touchend', ()=>{ if(!dragging) return; if(dx<-40) go(idx2+1); else if(dx>40) go(idx2-1); dx=0; dragging=false; });

  wrap.querySelectorAll('.slide img').forEach(img=>{
    img.addEventListener('click', ()=> openLightbox(p, idx2));
  });

  return wrap;
}

const allGrid = document.getElementById('allGrid');
allProjects.forEach((p,i) => allGrid.appendChild(buildProjectCard(p, i, allProjects.length)));

/* ====== LIGHTBOX ====== */
let lbProject=null, lbIndex=0;
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCap = document.getElementById('lightboxCap');

function openLightbox(p, i){
  lbProject = p; lbIndex = i;
  renderLightbox();
  lightbox.classList.add('open');
}
function renderLightbox(){
  lightboxImg.src = src(lbProject.cat, lbProject.pages[lbIndex]);
  const cleanTitle = lbProject.title.replace(/&amp;/g,'&');
  lightboxCap.textContent = `${cleanTitle}, sheet ${String(lbIndex+1).padStart(2,'0')} of ${String(lbProject.pages.length).padStart(2,'0')}`;
}
function closeLightbox(){ lightbox.classList.remove('open'); }
function lbNav(dir){
  if(!lbProject) return;
  lbIndex = (lbIndex + dir + lbProject.pages.length) % lbProject.pages.length;
  renderLightbox();
}
lightbox.addEventListener('click', e=>{ if(e.target===lightbox) closeLightbox(); });
document.addEventListener('keydown', e=>{
  if(!lightbox.classList.contains('open')) return;
  if(e.key==='Escape') closeLightbox();
  if(e.key==='ArrowRight') lbNav(1);
  if(e.key==='ArrowLeft') lbNav(-1);
});

/* ====== NAV MENU ====== */
function toggleMenu(){ document.getElementById('navLinks').classList.toggle('open'); }
function closeMenu(){ document.getElementById('navLinks').classList.remove('open'); }

/* ====== SCROLL REVEAL ====== */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

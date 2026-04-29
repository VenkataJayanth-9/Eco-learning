/* ══════════════════════════════════════
   ECOENERGY QUEST — LEARNING HUB JS
   Handles: Nav, Tabs, Glossary, Flashcards,
            Progress bar, Scroll animations,
            Back-to-top, Active nav links
══════════════════════════════════════ */

// ── Reading progress bar ──────────────
const progressBar = document.createElement('div');
progressBar.className = 'reading-progress';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? scrollTop / docHeight : 0;
  progressBar.style.transform = `scaleX(${progress})`;
}, { passive: true });

// ── Back to top button ────────────────
const backTop = document.createElement('button');
backTop.className = 'back-top';
backTop.innerHTML = '↑';
backTop.title = 'Back to top';
backTop.setAttribute('aria-label', 'Back to top');
document.body.appendChild(backTop);
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── Navbar scroll effect ──────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 40;
  navbar.classList.toggle('scrolled', scrolled);
  backTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

// ── Hamburger menu ────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});
document.querySelectorAll('.nav-link, .nav-cta').forEach(el => {
  el.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// ── Active nav link on scroll ─────────
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const observerNav = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinkEls.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observerNav.observe(s));

// ── Reveal on scroll ──────────────────
const revealEls = document.querySelectorAll('.appliance-card, .overview-card, .units-box, .dc-callout');
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Animate comparison bars on scroll ─
const barEls = document.querySelectorAll('.bar-fill');
barEls.forEach(bar => {
  const target = bar.style.width;
  bar.style.width = '0';
  const barObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      setTimeout(() => { bar.style.width = target; }, 200);
      barObserver.unobserve(bar);
    }
  }, { threshold: 0.5 });
  barObserver.observe(bar);
});

// ── Tab switching ─────────────────────
document.querySelectorAll('.appliance-card').forEach(card => {
  const tabs = card.querySelectorAll('.tab-btn');
  const contents = card.querySelectorAll('.tab-content');

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetContent = card.querySelector(`.tab-content[data-content="${target}"]`);
      if (targetContent) targetContent.classList.add('active');
    });
  });
});

// ── House card animation ──────────────
const floors = document.querySelectorAll('.floor');
let floorIndex = 0;
if (floors.length) {
  setInterval(() => {
    floors[floorIndex].classList.remove('active');
    floorIndex = (floorIndex + 1) % floors.length;
    floors[floorIndex].classList.add('active');
  }, 1800);
}

// ══════════════════════════════════════
// GLOSSARY DATA
// ══════════════════════════════════════
const glossaryTerms = [
  { term: "kWh", def: "Kilowatt-hour — the unit of electricity billed on your meter. 1 kWh = using 1000W for 1 hour." },
  { term: "LED", def: "Light Emitting Diode — energy-efficient light source using 75% less power than incandescent bulbs." },
  { term: "BEE", def: "Bureau of Energy Efficiency — India's government body that rates appliances 1–5 stars for efficiency." },
  { term: "CFL", def: "Compact Fluorescent Lamp — a fluorescent bulb that saves 75% energy vs incandescent but contains mercury." },
  { term: "Inverter AC", def: "An air conditioner whose compressor varies speed based on load, saving 30–50% over fixed-speed ACs." },
  { term: "ISEER", def: "Indian Seasonal Energy Efficiency Ratio — a measure of AC efficiency over the entire Indian climate season." },
  { term: "Phantom Load", def: "Electricity consumed by devices in standby mode. Also called vampire load or idle current draw." },
  { term: "BLDC Fan", def: "Brushless DC Fan — uses permanent magnets and draws only 28–35W vs 75W for standard fans." },
  { term: "Net Metering", def: "A policy that allows solar panel owners to sell excess electricity back to the grid via the meter." },
  { term: "PUE", def: "Power Usage Effectiveness — ratio of total data center power to IT equipment power. Lower is better; 1.0 is perfect." },
  { term: "HEPA", def: "High-Efficiency Particulate Air — filter standard that captures 99.97% of particles ≥ 0.3 microns." },
  { term: "CADR", def: "Clean Air Delivery Rate — measures how quickly an air purifier removes pollutants from a room." },
  { term: "Renewable Energy", def: "Energy from naturally replenishing sources: solar, wind, hydro, geothermal, biomass." },
  { term: "Carbon Footprint", def: "Total CO₂ and equivalent greenhouse gas emissions from an activity, product, or person." },
  { term: "Photovoltaic (PV)", def: "Technology that converts sunlight directly into electricity using semiconductor materials." },
  { term: "Smart Grid", def: "A digitally enhanced electrical network that allows two-way communication between utilities and consumers." },
  { term: "Demand Response", def: "Adjusting electricity consumption during peak periods to reduce strain on the grid." },
  { term: "Virtualization", def: "Running multiple virtual servers on one physical server — reduces hardware count by up to 10:1." },
  { term: "Hot/Cold Aisle", def: "Data center cooling strategy that separates cold air intake and hot air exhaust aisles, saving 20–40% energy." },
  { term: "UPS", def: "Uninterruptible Power Supply — provides backup battery power during outages to protect equipment." },
  { term: "Geothermal Energy", def: "Heat energy extracted from the Earth's interior for electricity generation or direct heating." },
  { term: "Biomass Energy", def: "Energy derived from organic materials — plants, wood, waste — through combustion or conversion." },
  { term: "Energy Audit", def: "A systematic assessment of energy usage in a building to identify inefficiencies and savings opportunities." },
  { term: "Carbon Capture (CCS)", def: "Technology that captures CO₂ from power plants and stores it underground to prevent atmospheric release." },
  { term: "LEED", def: "Leadership in Energy and Environmental Design — certification system for green buildings." },
  { term: "Tidal Energy", def: "Electricity generated from the movement of ocean tides driving underwater turbines." },
  { term: "Greenhouse Effect", def: "The trapping of heat in Earth's atmosphere by gases like CO₂ and methane, causing global warming." },
  { term: "Free Cooling", def: "Using outdoor cool air instead of mechanical refrigeration to cool data centers, saving up to 70% energy." },
  { term: "MPPT", def: "Maximum Power Point Tracking — a technique used in solar inverters to extract maximum power from panels." },
  { term: "GaN Charger", def: "Gallium Nitride charger — uses newer semiconductor material for 30% more efficient, smaller chargers." },
  { term: "Zero-Energy Building", def: "A building that produces as much energy as it consumes annually, typically via solar panels." },
  { term: "Demand-Side Management", def: "Programs that encourage consumers to shift or reduce electricity use, especially during peak hours." },
  { term: "Cogeneration (CHP)", def: "Combined Heat and Power — simultaneous generation of electricity and useful heat from one fuel source." },
  { term: "Power Factor", def: "Ratio of real power used vs apparent power drawn — higher is more efficient. Poor PF wastes energy." },
  { term: "Variable Frequency Drive", def: "A device that controls motor speed to match actual demand, saving significant energy in HVAC and pumps." },
  { term: "Thermal Insulation", def: "Materials that reduce heat transfer in buildings, lowering heating and cooling energy requirements." },
  { term: "Energy Poverty", def: "Lack of access to reliable, affordable, and clean modern energy services." },
  { term: "Occupancy Sensor", def: "A motion-detecting sensor that automatically controls lights/HVAC based on room occupancy." },
  { term: "Inverter Compressor", def: "A variable-speed compressor in refrigerators/ACs that runs continuously at low speed rather than cycling on/off." },
  { term: "Solar Farm", def: "A large-scale installation of solar panels for commercial electricity generation." },
];

// Populate glossary
const glossaryGrid = document.getElementById('glossaryGrid');
function renderGlossary(filter = '') {
  const filtered = glossaryTerms.filter(t =>
    t.term.toLowerCase().includes(filter.toLowerCase()) ||
    t.def.toLowerCase().includes(filter.toLowerCase())
  );

  glossaryGrid.innerHTML = filtered.length
    ? filtered.map(t => `
        <div class="glossary-item">
          <div class="glossary-term">${t.term}</div>
          <div class="glossary-def">${t.def}</div>
        </div>
      `).join('')
    : `<div style="color:rgba(255,255,255,0.4);font-size:0.9rem;padding:20px">No terms match your search.</div>`;
}
renderGlossary();

const glossarySearch = document.getElementById('glossarySearch');
glossarySearch.addEventListener('input', e => renderGlossary(e.target.value.trim()));

// ══════════════════════════════════════
// FLASHCARD DATA
// ══════════════════════════════════════
const flashcards = [
  { q: "How much energy does an LED bulb save compared to an incandescent?", a: "75% — a 9W LED produces the same light as a 60W incandescent bulb.", room: "Living Room" },
  { q: "What is the recommended AC temperature setting to save energy?", a: "24°C — every 1°C lower increases consumption by approximately 6%.", room: "Bedroom" },
  { q: "What does phantom/vampire load mean?", a: "Electricity consumed by devices in standby or idle mode, e.g. a TV not turned off at the plug.", room: "Overview" },
  { q: "What is the lifespan of an LED bulb vs an incandescent bulb?", a: "LED: 25,000 hours. Incandescent: 1,000 hours — LED lasts 25× longer.", room: "Living Room" },
  { q: "What does a BEE 5-star rating mean?", a: "The appliance is maximally energy-efficient. A 5-star model can save up to 50% vs a 1-star model.", room: "Overview" },
  { q: "What is the ideal temperature setting for a refrigerator?", a: "3–5°C for the fridge compartment and -18°C for the freezer.", room: "Kitchen" },
  { q: "Why is an inverter AC more efficient than a non-inverter AC?", a: "Inverter ACs vary the compressor speed to match the actual load, saving 30–50% compared to fixed-speed models.", room: "Bedroom" },
  { q: "What is PUE in data centers?", a: "Power Usage Effectiveness = Total facility power ÷ IT equipment power. Lower is better; 1.0 is the perfect score.", room: "Data Center" },
  { q: "How does a microwave save energy over a conventional oven?", a: "A microwave is up to 80% more efficient — it heats only the food (not the surrounding air) and takes minutes, not 30–60 minutes.", room: "Kitchen" },
  { q: "What is net metering in solar energy?", a: "A billing system where solar panel owners receive credit for excess electricity they feed back into the grid.", room: "Overview" },
  { q: "What does BLDC stand for and why is it used in fans?", a: "Brushless DC — BLDC fans use only 28–35W vs 75W for standard fans, saving up to 50% energy.", room: "Living Room" },
  { q: "Why should you only boil the water you need in a kettle?", a: "Boiling 1L when you need 1 cup uses 5× more energy. Limescale buildup also reduces efficiency by up to 20%.", room: "Kitchen" },
  { q: "What is hot aisle / cold aisle containment?", a: "A data center layout strategy that separates cold air intake and hot air exhaust paths, reducing cooling energy by 20–40%.", room: "Data Center" },
  { q: "What is the efficiency sweet spot for a UPS system?", a: "30–80% of rated load — outside this range efficiency drops significantly.", room: "Data Center" },
  { q: "Why should you unplug a laptop charger when not in use?", a: "An idle charger still draws 1–5W phantom load. Over a year, this can add up to several kWh of wasted electricity.", room: "Bedroom" },
  { q: "What are the advantages of using a ceiling fan over AC?", a: "A ceiling fan uses only 50–80W vs 1000–2500W for an AC — roughly 20× cheaper to run. Use both together to raise AC thermostat by 2°C.", room: "Living Room" },
  { q: "What makes monocrystalline solar panels more efficient?", a: "They are made from a single crystal structure, allowing electrons to flow more freely — typical efficiency of 18–22% vs 13–16% for polycrystalline.", room: "Overview" },
  { q: "Why is server virtualization important for energy savings?", a: "It allows one physical server to run 10+ virtual servers, drastically reducing server count, cooling needs, and total power draw.", room: "Data Center" },
  { q: "What is the difference between kW and kWh?", a: "kW is the rate of power use (like speed). kWh is energy consumed over time (like distance). 1 kWh = 1 kW used for 1 hour.", room: "Overview" },
  { q: "What is free cooling in data centers?", a: "Using cool outdoor air (via heat exchangers) to cool servers instead of mechanical refrigeration — saves up to 70% of cooling energy.", room: "Data Center" },
];

let currentCard = 0;
let isRevealed = false;

function renderFlashcard() {
  const fc = flashcards[currentCard];
  const grid = document.getElementById('flashcardGrid');
  grid.innerHTML = `
    <div class="flashcard active" id="currentFC">
      <div class="fc-label">
        <span>⚡ Flash Card</span>
        <span class="fc-room-badge">${fc.room}</span>
      </div>
      <div class="fc-question">${fc.q}</div>
      <p class="fc-answer-hint" id="fcHint">👆 Click the card to reveal the answer</p>
      <div class="fc-answer" id="fcAnswer">${fc.a}</div>
    </div>
  `;
  document.getElementById('fcCounter').textContent = `${currentCard + 1} / ${flashcards.length}`;
  isRevealed = false;

  document.getElementById('currentFC').addEventListener('click', () => {
    const ans = document.getElementById('fcAnswer');
    const hint = document.getElementById('fcHint');
    if (!isRevealed) {
      ans.classList.add('revealed');
      hint.style.display = 'none';
      isRevealed = true;
    }
  });
}

renderFlashcard();

document.getElementById('prevCard').addEventListener('click', () => {
  currentCard = (currentCard - 1 + flashcards.length) % flashcards.length;
  renderFlashcard();
});
document.getElementById('nextCard').addEventListener('click', () => {
  currentCard = (currentCard + 1) % flashcards.length;
  renderFlashcard();
});

// Keyboard navigation for flashcards
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') document.getElementById('nextCard').click();
  if (e.key === 'ArrowLeft') document.getElementById('prevCard').click();
  if (e.key === ' ') { e.preventDefault(); document.getElementById('currentFC')?.click(); }
});

// ── Smooth scroll offset for fixed nav ─
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 900 ? 80 : 80);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

console.log('%c⚡ EcoLearn Hub Loaded', 'color: #22c55e; font-size: 1.2rem; font-weight: bold;');
console.log('%cHappy studying! Press → / ← to navigate flashcards, Space to reveal answers.', 'color: #6b7280;');

// ══════════════════════════════════════
// POLLUTION CANVAS VISUALIZER
// ══════════════════════════════════════
const applianceData = {
  ac:      { name:'Air Conditioner', icon:'❄️', watt:'1500W avg', co2ph:1.23, daily:9.84, trees:4.8, tip:'Set to 24°C and use sleep mode to cut CO₂ by 36%.', color:'#60a5fa', particleColor:'#94a3b8', intensity:10, heatColor:'rgba(251,146,60,0.18)' },
  tv:      { name:'Television',      icon:'📺', watt:'150W avg',  co2ph:0.12, daily:0.98,  trees:0.5, tip:'Enable eco-mode and use a smart plug timer at night.', color:'#a78bfa', particleColor:'#94a3b8', intensity:3, heatColor:'rgba(251,146,60,0.06)' },
  fridge:  { name:'Refrigerator',    icon:'🧊', watt:'200W avg',  co2ph:0.16, daily:3.94,  trees:1.9, tip:'Keep seals tight and set 3–5°C to reduce consumption.', color:'#34d399', particleColor:'#6b7280', intensity:4, heatColor:'rgba(251,146,60,0.08)' },
  fan:     { name:'Ceiling Fan',     icon:'🌀', watt:'70W avg',   co2ph:0.06, daily:0.46,  trees:0.2, tip:'Best low-energy alternative to AC. Turn off when leaving!', color:'#4ade80', particleColor:'#86efac', intensity:1, heatColor:'rgba(251,146,60,0.02)' },
  led:     { name:'LED Bulb',        icon:'💡', watt:'9W',        co2ph:0.007,daily:0.056, trees:0.03,tip:'Already great! Switch all bulbs to LED for maximum savings.', color:'#fbbf24', particleColor:'#fde68a', intensity:0, heatColor:'rgba(251,191,36,0.04)' },
  server:  { name:'Server Rack',     icon:'🗄️', watt:'1000W avg', co2ph:0.82, daily:19.68, trees:9.5, tip:'Virtualize workloads and enable BIOS power management.', color:'#f87171', particleColor:'#6b7280', intensity:12, heatColor:'rgba(239,68,68,0.2)' },
  kettle:  { name:'Electric Kettle', icon:'☕', watt:'2000W',     co2ph:1.64, daily:0.82,  trees:0.4, tip:'Only boil what you need — boiling 1 cup not a full litre.', color:'#fb923c', particleColor:'#fcd34d', intensity:6, heatColor:'rgba(251,146,60,0.14)' },
  desktop: { name:'Desktop PC',      icon:'🖥️', watt:'300W avg',  co2ph:0.25, daily:1.97,  trees:1.0, tip:'Enable sleep mode after 5 min of inactivity. Use an SSD.', color:'#818cf8', particleColor:'#6b7280', intensity:5, heatColor:'rgba(129,140,248,0.1)' },
};

let currentAp = 'ac';
let particles = [];
let energyArcs = [];
let animFrame;

const canvas = document.getElementById('pollutionCanvas');
const ctx = canvas && canvas.getContext('2d');

function resizeCanvas() {
  if (!canvas) return;
  const wrapper = canvas.parentElement;
  const w = wrapper.clientWidth - 260;
  canvas.width  = Math.max(300, w);
  canvas.height = 380;
}

class Particle {
  constructor(ap) {
    const d = applianceData[ap];
    this.x = canvas.width * 0.3 + (Math.random() - 0.5) * 80;
    this.y = 290 + (Math.random() - 0.5) * 20;
    this.size = 2 + Math.random() * (d.intensity * 0.6 + 1);
    this.vx = (Math.random() - 0.5) * 0.8;
    this.vy = -(0.4 + Math.random() * 1.2 + d.intensity * 0.08);
    this.alpha = 0.8 + Math.random() * 0.2;
    this.life = 0;
    this.maxLife = 140 + Math.random() * 80;
    this.color = d.particleColor;
    this.spread = d.intensity;
    this.wobble = (Math.random() - 0.5) * 0.02;
  }
  update() {
    this.life++;
    this.x += this.vx + Math.sin(this.life * 0.05) * 0.4;
    this.y += this.vy;
    this.vx += this.wobble;
    this.vy *= 0.995;
    this.alpha = (1 - this.life / this.maxLife) * 0.75;
    this.size *= 1.003;
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  isDead() { return this.life >= this.maxLife || this.y < -20; }
}

class EnergyArc {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = canvas.width * 0.3;
    this.y = 300;
    this.tx = 30 + Math.random() * (canvas.width * 0.5);
    this.ty = 80 + Math.random() * 180;
    this.prog = 0;
    this.speed = 0.012 + Math.random() * 0.012;
    this.alpha = 0.6 + Math.random() * 0.4;
    this.color = applianceData[currentAp].color;
  }
  update() { this.prog += this.speed; this.alpha -= 0.008; }
  draw() {
    const t = this.prog;
    const cx1 = this.x + (this.tx - this.x) * 0.2;
    const cy1 = this.y - 80;
    const cx2 = this.tx - (this.tx - this.x) * 0.2;
    const cy2 = this.ty - 60;
    const px = bezier(this.x, cx1, cx2, this.tx, t);
    const py = bezier(this.y, cy1, cy2, this.ty, t);
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 1.5;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.arc(px, py, 2.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  isDead() { return this.prog >= 1 || this.alpha <= 0; }
}

function bezier(p0, p1, p2, p3, t) {
  return Math.pow(1-t,3)*p0 + 3*Math.pow(1-t,2)*t*p1 + 3*(1-t)*Math.pow(t,2)*p2 + Math.pow(t,3)*p3;
}

let frame = 0;
function animatePollution() {
  if (!ctx) return;
  animFrame = requestAnimationFrame(animatePollution);
  frame++;

  const d = applianceData[currentAp];
  const W = canvas.width, H = canvas.height;

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#060d1f');
  sky.addColorStop(1, '#0a1628');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Ground
  const ground = ctx.createLinearGradient(0, H - 80, 0, H);
  ground.addColorStop(0, '#0d2010');
  ground.addColorStop(1, '#071208');
  ctx.fillStyle = ground;
  ctx.fillRect(0, H - 80, W, 80);

  // Heat haze overlay
  ctx.fillStyle = d.heatColor;
  ctx.fillRect(0, 200, W * 0.6, H - 200);

  // Draw appliance silhouette
  drawAppliance(currentAp, W * 0.3, H - 80);

  // Spawn particles
  const spawnRate = d.intensity === 0 ? 1 : Math.max(1, d.intensity);
  if (frame % Math.max(1, Math.floor(6 / spawnRate)) === 0) {
    for (let i = 0; i < Math.min(spawnRate, 4); i++) {
      particles.push(new Particle(currentAp));
    }
  }

  // Spawn energy arcs
  if (frame % 35 === 0 && energyArcs.length < 12) {
    energyArcs.push(new EnergyArc());
  }

  // Update & draw particles
  particles = particles.filter(p => { p.update(); p.draw(); return !p.isDead(); });
  energyArcs = energyArcs.filter(a => { a.update(); a.draw(); return !a.isDead(); });

  // Pollution cloud accumulation at top
  if (d.intensity > 0) {
    const cloudAlpha = Math.min(0.35, d.intensity * 0.03);
    const cloud = ctx.createRadialGradient(W * 0.35, 40, 10, W * 0.35, 40, 160);
    cloud.addColorStop(0, `rgba(100,100,120,${cloudAlpha})`);
    cloud.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cloud;
    ctx.fillRect(0, 0, W * 0.8, 160);
  }

  // CO₂ label floating up
  if (frame % 80 === 0 && d.intensity > 1) {
    drawFloatingLabel(W * 0.3 + (Math.random()-0.5)*60, 180, `CO₂`);
  }

  // Intensity meter bar on right
  drawIntensityMeter(W - 30, 60, d.intensity);
}

function drawAppliance(ap, cx, groundY) {
  ctx.save();
  ctx.shadowBlur = 20;
  ctx.shadowColor = applianceData[ap].color;
  ctx.font = 'bold 52px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.globalAlpha = 0.95;
  ctx.fillText(applianceData[ap].icon, cx, groundY);

  // Glow base ring
  const grd = ctx.createRadialGradient(cx, groundY, 0, cx, groundY, 50);
  grd.addColorStop(0, applianceData[ap].color + '30');
  grd.addColorStop(1, 'transparent');
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.ellipse(cx, groundY - 5, 50, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFloatingLabel(x, y, text) {
  ctx.save();
  ctx.font = 'bold 11px DM Mono, monospace';
  ctx.fillStyle = 'rgba(200,200,220,0.6)';
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawIntensityMeter(x, y, intensity) {
  const maxH = 180, barW = 10;
  const fill = Math.min(1, intensity / 12);
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.roundRect(x - barW/2, y, barW, maxH, 5);
  ctx.fill();

  const grad = ctx.createLinearGradient(0, y + maxH, 0, y);
  grad.addColorStop(0, '#22c55e');
  grad.addColorStop(0.5, '#f59e0b');
  grad.addColorStop(1, '#ef4444');
  ctx.fillStyle = grad;
  ctx.roundRect(x - barW/2, y + maxH * (1 - fill), barW, maxH * fill, 5);
  ctx.fill();

  ctx.font = '9px DM Mono, monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.textAlign = 'center';
  ctx.fillText('CO₂', x, y - 6);
  ctx.restore();
}

function switchAppliance(ap) {
  currentAp = ap;
  particles = [];
  energyArcs = [];
  const d = applianceData[ap];
  document.getElementById('piIcon').textContent = d.icon;
  document.getElementById('piName').textContent = d.name;
  document.getElementById('piWatt').textContent = d.watt;
  document.getElementById('piCO2').textContent  = d.co2ph.toFixed(3) + ' kg';
  document.getElementById('piDaily').textContent = d.daily.toFixed(2) + ' kg';
  document.getElementById('piEquiv').textContent = '🌳 ' + d.trees.toFixed(1);
  document.getElementById('piTip').textContent   = d.tip;
}

// Init canvas
if (canvas) {
  resizeCanvas();
  window.addEventListener('resize', () => { resizeCanvas(); particles = []; energyArcs = []; });
  animatePollution();

  document.querySelectorAll('.pctrl-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pctrl-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      switchAppliance(btn.dataset.ap);
    });
  });
}

// ── Pollution bar chart ───────────────
const pollData = [
  { label:'Server Rack (8h)',      kg: 19.68, color:'#ef4444' },
  { label:'Air Conditioner (8h)',  kg: 9.84,  color:'#f97316' },
  { label:'Refrigerator (24h)',    kg: 3.94,  color:'#f59e0b' },
  { label:'Desktop PC (8h)',       kg: 1.97,  color:'#eab308' },
  { label:'Electric Kettle (30m)', kg: 0.82,  color:'#84cc16' },
  { label:'Television (8h)',       kg: 0.98,  color:'#22c55e' },
  { label:'Ceiling Fan (8h)',      kg: 0.46,  color:'#10b981' },
  { label:'LED Bulb (8h)',         kg: 0.056, color:'#14b8a6' },
];
const maxKg = pollData[0].kg;
const pbcEl = document.getElementById('pollBarChart');
if (pbcEl) {
  pbcEl.innerHTML = pollData.map(d => `
    <div class="pbc-row">
      <div class="pbc-label">${d.label}</div>
      <div class="pbc-bar-bg">
        <div class="pbc-bar-fill" data-w="${(d.kg/maxKg*100).toFixed(1)}%" style="width:0%;background:${d.color}">
          ${d.kg >= 1 ? d.kg.toFixed(2)+' kg CO₂' : ''}
        </div>
      </div>
      <div class="pbc-val">${d.kg.toFixed(3)} kg</div>
    </div>
  `).join('');

  const pbcBars = pbcEl.querySelectorAll('.pbc-bar-fill');
  const pbcObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        pbcBars.forEach(bar => { bar.style.width = bar.dataset.w; });
        pbcObs.disconnect();
      }
    });
  }, { threshold: 0.3 });
  pbcObs.observe(pbcEl);
}

// ══════════════════════════════════════
// VIDEO CATEGORY FILTER
// ══════════════════════════════════════
document.querySelectorAll('.vcat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.vcat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.video-card').forEach(card => {
      const show = cat === 'all' || card.dataset.cat === cat;
      card.classList.toggle('hidden', !show);
    });
  });
});

// ══════════════════════════════════════
// ARTICLE CATEGORY FILTER
// ══════════════════════════════════════
document.querySelectorAll('.acat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.acat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.acat;
    document.querySelectorAll('.article-card').forEach(card => {
      const show = cat === 'all' || card.dataset.acat === cat;
      card.classList.toggle('hidden', !show);
    });
  });
});

console.log('%c🌫️ Pollution Visualizer | ▶ Videos | 📰 Articles — All loaded!', 'color:#f87171;font-weight:bold;');

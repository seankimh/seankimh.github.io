'use strict';

// Zero-dependency interaction layer: all content works on GitHub Pages.
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll-in animations only activate after JavaScript is available.
if ('IntersectionObserver' in window && !reduceMotion) {
  document.documentElement.classList.add('js-ready');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.09, rootMargin: '0px 0px -25px 0px' });
  $$('.reveal').forEach(element => revealObserver.observe(element));
}

// Theme toggle: remembers your choice locally without cookies or analytics.
const themeButton = $('#theme-toggle');
let preferredTheme = 'dark';
try { preferredTheme = localStorage.getItem('seankim-theme') || 'dark'; } catch (_) { /* Storage can be disabled. */ }
function setTheme(theme) {
  const isLight = theme === 'light';
  document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
  themeButton.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  themeButton.setAttribute('title', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  $('meta[name="theme-color"]').setAttribute('content', isLight ? '#f5f6fb' : '#0b1020');
  try { localStorage.setItem('seankim-theme', isLight ? 'light' : 'dark'); } catch (_) { /* Optional. */ }
}
setTheme(preferredTheme);
themeButton.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

// Accessible mobile navigation.
const menuButton = $('#menu-button');
const primaryNav = $('#primary-nav');
function setMenu(open) {
  primaryNav.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
$$('#primary-nav a').forEach(anchor => anchor.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
document.addEventListener('click', event => {
  if (!primaryNav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});

// Interactive hero: choosing a module updates the accompanying readout.
const studioData = {
  software: { index:'01', icon:'⌘', title:'Software that solves real problems.', description:'From full-stack tools to enterprise automation.' },
  ai: { index:'02', icon:'✳', title:'AI designed for practical impact.', description:'Automation, computer vision, and useful insights.' },
  games: { index:'03', icon:'◈', title:'Systems made to feel alive.', description:'Gameplay mechanics, rhythm, and interactive worlds.' }
};
$$('[data-studio]').forEach(node => {
  node.addEventListener('click', () => {
    const data = studioData[node.dataset.studio];
    $$('[data-studio]').forEach(button => {
      const selected = button === node;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    $('#readout-number').textContent = `/ ${data.index}`;
    $('#readout-icon').textContent = data.icon;
    $('#readout-title').textContent = data.title;
    $('#readout-description').textContent = data.description;
  });
});
const studioStage = $('#studio-stage');
if (!reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
  studioStage.addEventListener('pointermove', event => {
    const box = studioStage.getBoundingClientRect();
    const horizontal = (event.clientX - box.left) / box.width - .5;
    const vertical = (event.clientY - box.top) / box.height - .5;
    studioStage.style.setProperty('--px', `${(horizontal * 18).toFixed(2)}px`);
    studioStage.style.setProperty('--py', `${(vertical * 18).toFixed(2)}px`);
  });
  studioStage.addEventListener('pointerleave', () => {
    studioStage.style.setProperty('--px', '0px');
    studioStage.style.setProperty('--py', '0px');
  });
}

// Filter project cards; a hidden card cannot receive keyboard focus.
const projectCards = $$('.project-card');
$$('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  $$('[data-filter]').forEach(tab => {
    tab.classList.toggle('active', tab === button);
    tab.setAttribute('aria-pressed', String(tab === button));
  });
  let visible = 0;
  projectCards.forEach(card => {
    const matches = category === 'all' || card.dataset.category.split(' ').includes(category);
    card.hidden = !matches;
    if (matches) visible++;
  });
  $('#filter-caption').textContent = `Showing ${visible} project${visible === 1 ? '' : 's'}`;
}));

// The market chart uses synthetic data for visual demonstration only.
const marketRanges = {
  week: { value:'$181.36', delta:'↗ +0.86%', label:'Illustrative performance / 1W', heights:[143,137,144,125,133,113,118,112,121,88,97,78,83,65,72,45,53,28] },
  month: { value:'$184.72', delta:'↗ +2.38%', label:'Illustrative performance / 1M', heights:[155,148,156,132,138,116,122,83,92,70,84,53,65,39,49,24,11] },
  year: { value:'$203.14', delta:'↗ +8.41%', label:'Illustrative performance / 1Y', heights:[161,144,130,146,127,115,121,107,87,96,79,69,82,55,47,26,18] }
};
$$('[data-range]').forEach(button => button.addEventListener('click', () => {
  $$('[data-range]').forEach(other => {
    const active = other === button;
    other.classList.toggle('selected', active);
    other.setAttribute('aria-pressed', String(active));
  });
  const {value,delta,label,heights} = marketRanges[button.dataset.range];
  const points = heights.map((y,index) => `${(index * 520 / (heights.length - 1)).toFixed(1)},${y}`).join(' ');
  $('#market-line').setAttribute('points',points);
  $('#market-area').setAttribute('points',`${points} 520,176 0,176`);
  $('#market-point').setAttribute('cy',String(heights.at(-1)));
  $('#market-number').textContent = value;
  $('#market-change').textContent = delta;
  $('#market-period').textContent = label;
}));

// Tetraviolence pulse is entirely silent and illustrative, not game footage.
const pulseButton = $('#pulse-toggle');
$$('.audio-bars i').forEach((bar,index) => bar.style.setProperty('--i',String(index + 1)));
pulseButton.addEventListener('click', () => {
  const active = !pulseButton.classList.contains('is-active');
  pulseButton.classList.toggle('is-active', active);
  pulseButton.setAttribute('aria-pressed',String(active));
  $('#tetra-art').classList.toggle('is-playing',active);
  $('.tetra-visual').classList.toggle('is-playing',active);
  $('#pulse-icon').textContent = active ? 'Ⅱ' : '▶';
  $('#pulse-label').textContent = active ? 'Pause visual pulse' : 'Play visual pulse';
});

// DigiQuarium palette selector changes the sample fish illustration, not a real token.
let fishIndex = 0;
const fishHues = ['0deg','125deg','250deg'];
$('#fish-button').addEventListener('click', () => {
  fishIndex = (fishIndex + 1) % fishHues.length;
  $('#aquarium-world').style.setProperty('--fish-hue',fishHues[fishIndex]);
  $('#fish-token').textContent = `/ 0${fishIndex + 1}`;
});

// Puricom UI demo: no chat messages are sent or stored.
let reviewed = false;
$('#moderation-button').addEventListener('click', () => {
  reviewed = !reviewed;
  $('#moderation-window').classList.toggle('is-reviewed',reviewed);
  $('#moderation-message').textContent = reviewed ? 'Example message containing a simulated policy match.' : 'Sample message pending an automated policy check.';
  $('#moderation-result').textContent = reviewed ? 'Sample policy match detected and queued for review.' : 'Ready to review a sample message.';
  $('#moderation-label').textContent = reviewed ? 'FLAGGED' : 'STANDBY';
  $('#moderation-button').innerHTML = reviewed ? 'Reset demo <span aria-hidden="true">↻</span>' : 'Run demo <span aria-hidden="true">→</span>';
});

const toolboxData = {
  build: { icon:'⌘', label:'SOFTWARE ENGINEERING', title:'Building the foundation.', desc:'Programming, web applications, APIs, and backend systems.', skills:['Python','Java','JavaScript','React','Node.js','Express','SQL','MongoDB','PostgreSQL'] },
  ai: { icon:'✳', label:'AI + AUTOMATION', title:'Finding the useful signal.', desc:'Applied AI, automation workflows, and computer-vision integrations.', skills:['OpenAI API','DeepSeek API','YOLOv8','OpenCV','TensorFlow','PowerShell','REST APIs','Azure','AWS'] },
  play: { icon:'◈', label:'GAME + INTERACTIVE SYSTEMS', title:'Making systems feel good.', desc:'Gameplay programming, creative prototypes, and interactive interfaces.', skills:['Unity','C#','Game Design','Solidity','Web3.js','JavaScript','Git','GitLab'] }
};
const skillButtons = $$('[data-skill]');
function activateSkill(button) {
  const {icon,label,title,desc,skills} = toolboxData[button.dataset.skill];
  skillButtons.forEach(tab => {
    const selected = tab === button;
    tab.setAttribute('aria-selected',String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  $('#skill-panel').setAttribute('aria-labelledby',button.id);
  $('#toolbox-icon').textContent = icon;
  $('#toolbox-label').textContent = label;
  $('#toolbox-title').textContent = title;
  $('#toolbox-desc').textContent = desc;
  $('#skill-chips').replaceChildren(...skills.map(value => {
    const span = document.createElement('span');
    span.textContent = value;
    return span;
  }));
}
skillButtons.forEach((button,index) => {
  button.addEventListener('click', () => activateSkill(button));
  button.addEventListener('keydown',event => {
    if (!['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? skillButtons.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + skillButtons.length) % skillButtons.length;
    skillButtons[nextIndex].focus();
    activateSkill(skillButtons[nextIndex]);
  });
});

// Pointer highlight on visual artwork. No dependency on JavaScript for layout.
if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
  $$('[data-tilt]').forEach(visual => visual.addEventListener('pointermove', event => {
    const box = visual.getBoundingClientRect();
    visual.style.setProperty('--hover-x', `${((event.clientX - box.left) / box.width * 100).toFixed(2)}%`);
    visual.style.setProperty('--hover-y', `${((event.clientY - box.top) / box.height * 100).toFixed(2)}%`);
  }));
}

// Contact copy supports clipboard-capable contexts and falls back to manual selection.
$('#copy-email').addEventListener('click', async () => {
  const address = 'seankim0915@gmail.com';
  let success = false;
  try {
    await navigator.clipboard.writeText(address);
    success = true;
  } catch (_) {
    const area = document.createElement('textarea');
    area.value = address;
    area.style.position = 'fixed'; area.style.left = '-9999px';
    document.body.appendChild(area); area.select();
    try { success = document.execCommand('copy'); } catch (_) { success = false; }
    area.remove();
  }
  $('#copy-label').textContent = success ? 'Copied!' : 'Email shown below';
  window.setTimeout(() => { $('#copy-label').textContent = 'Copy email'; }, 2100);
});

$('#year').textContent = new Date().getFullYear();

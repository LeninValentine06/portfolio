// ===========================================================
// Mobile nav toggle
// ===========================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===========================================================
// Boot console — simulated device init log
// ===========================================================
const bootLines = [
  { text: '$ init --target=firmware-engineer', cls: '' },
  { text: '[ OK ] loading toolchain: gcc-arm-none-eabi', cls: 'ok' },
  { text: '[ OK ] mounting rtos: freertos, qnx-neutrino', cls: 'ok' },
  { text: '[ OK ] linking board: stm32, esp32, rpi4', cls: 'ok' },
  { text: '# boot complete', cls: 'dim' },
];

function typeBootConsole(el) {
  if (!el) return;
  let lineIndex = 0;
  let charIndex = 0;
  let buffer = '';

  function step() {
    if (lineIndex >= bootLines.length) return;
    const line = bootLines[lineIndex];
    if (charIndex === 0) buffer += (lineIndex > 0 ? '\n' : '');

    charIndex++;
    const partial = line.text.slice(0, charIndex);
    const span = `<span class="${line.cls}">${partial}</span>`;
    el.innerHTML = buffer + span;

    if (charIndex < line.text.length) {
      setTimeout(step, 12 + Math.random() * 14);
    } else {
      buffer += `<span class="${line.cls}">${line.text}</span>`;
      charIndex = 0;
      lineIndex++;
      setTimeout(step, 120);
    }
  }
  step();
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  typeBootConsole(document.getElementById('bootConsole'));
} else {
  const el = document.getElementById('bootConsole');
  if (el) el.innerHTML = bootLines.map(l => `<span class="${l.cls}">${l.text}</span>`).join('\n');
}

// ===========================================================
// Role typewriter cycle
// ===========================================================
const roles = [
  'Embedded Software Engineer',
  'Firmware Engineer',
  'RTOS Engineer',
  'Medical Device Software Engineer',
  'Embedded Linux Engineer',
];

function typewriterCycle(el, words) {
  if (!el) return;
  if (prefersReducedMotion) {
    el.textContent = words[0];
    return;
  }
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const word = words[wordIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = word.slice(0, charIndex);
      if (charIndex === word.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
      setTimeout(tick, 55);
    } else {
      charIndex--;
      el.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, 28);
    }
  }
  tick();
}

typewriterCycle(document.getElementById('roleType'), roles);

// ===========================================================
// Active section highlight in nav
// ===========================================================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--sig)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

  sections.forEach(s => observer.observe(s));
}

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').style.opacity = '0';
    setTimeout(() => document.getElementById('loader').style.display = 'none', 500);
  }, 800);
});

// ===== PARTICLES =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    const colors = ['rgba(255,153,51,','rgba(19,136,8,','rgba(240,240,240,','rgba(0,0,128,'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.alpha = Math.random() * 0.5 + 0.2;
  }
  update() {
    this.x += this.speedX; this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color + this.alpha + ')'; ctx.fill();
  }
}
for (let i = 0; i < 80; i++) particles.push(new Particle());
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  // Draw connections
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(255,153,51,${0.1 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5; ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Active nav link on scroll
const sections = document.querySelectorAll('.page-section');
const navItems = navLinks.querySelectorAll('a');
window.addEventListener('scroll', () => {
  // Navbar scroll effect
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  // Scroll progress
  const totalH = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('scrollProgress').style.width = (window.scrollY / totalH * 100) + '%';
  // Back to top
  document.getElementById('backToTop').classList.toggle('show', window.scrollY > 400);
  // Active section
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) current = s.id; });
  navItems.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  themeToggle.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
});

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.1 });
revealElements.forEach(el => revealObserver.observe(el));

// ===== ANIMATED COUNTERS =====
const counters = document.querySelectorAll('.stat-number[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current).toLocaleString();
      }, 16);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ===== COUNTDOWN TO 2029 ELECTION =====
function updateCountdown() {
  const target = new Date('2029-05-01T00:00:00+05:30');
  const now = new Date();
  const diff = target - now;
  if (diff <= 0) return;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('cdDays').textContent = d;
  document.getElementById('cdHours').textContent = h;
  document.getElementById('cdMins').textContent = m;
  document.getElementById('cdSecs').textContent = s;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ===== BAR CHART =====
const turnoutData = [
  { label: '1951', value: 46 }, { label: '1967', value: 62 },
  { label: '1977', value: 60 }, { label: '1984', value: 64 },
  { label: '1999', value: 60 }, { label: '2004', value: 58 },
  { label: '2009', value: 58 }, { label: '2014', value: 66 },
  { label: '2019', value: 67 }, { label: '2024', value: 66 }
];
const chartEl = document.getElementById('turnoutChart');
if (chartEl) {
  turnoutData.forEach(d => {
    const wrapper = document.createElement('div');
    wrapper.className = 'bar-wrapper';
    wrapper.innerHTML = `<div class="bar-value">${d.value}%</div><div class="bar" style="height:0" data-h="${d.value * 2.5}px" title="${d.label}: ${d.value}%"></div><div class="bar-label">${d.label}</div>`;
    chartEl.appendChild(wrapper);
  });
  // Animate bars on scroll
  const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        chartEl.querySelectorAll('.bar').forEach((bar, i) => {
          setTimeout(() => bar.style.height = bar.dataset.h, i * 100);
        });
        chartObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  chartObserver.observe(chartEl);
}

// ===== PARTY SEARCH =====
const partySearch = document.getElementById('partySearch');
if (partySearch) {
  partySearch.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.party-card').forEach(card => {
      const name = card.dataset.name.toLowerCase();
      card.style.display = name.includes(q) ? '' : 'none';
    });
  });
}

// ===== QUIZ =====
const quizData = [
  { q: 'What is the minimum voting age in India?', opts: ['16 years', '18 years', '21 years', '25 years'], ans: 1 },
  { q: 'When was the first general election held in India?', opts: ['1947', '1950', '1951-52', '1955'], ans: 2 },
  { q: 'What does EVM stand for?', opts: ['Electronic Vote Manager', 'Electronic Voting Machine', 'Electoral Voting Method', 'Election Verification Module'], ans: 1 },
  { q: 'How many seats are in the Lok Sabha?', opts: ['245', '543', '500', '650'], ans: 1 },
  { q: 'What is NOTA?', opts: ['A political party', 'None of the Above option', 'A voting machine', 'A type of ballot'], ans: 1 },
  { q: 'Who appoints the Chief Election Commissioner?', opts: ['Prime Minister', 'Chief Justice', 'President of India', 'Parliament'], ans: 2 },
];

let quizScore = 0, quizCurrent = 0, quizAnswered = 0;
function startQuiz() {
  quizScore = 0; quizCurrent = 0; quizAnswered = 0;
  document.getElementById('quizScore').textContent = '';
  document.getElementById('quizRestart').style.display = 'none';
  renderQuiz();
}
function renderQuiz() {
  const container = document.getElementById('quizContent');
  container.innerHTML = '';
  quizData.forEach((item, qi) => {
    const div = document.createElement('div');
    div.className = 'quiz-question';
    div.innerHTML = `<h4>${qi + 1}. ${item.q}</h4>`;
    item.opts.forEach((opt, oi) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = opt;
      btn.onclick = () => answerQuiz(btn, qi, oi);
      div.appendChild(btn);
    });
    container.appendChild(div);
  });
}
function answerQuiz(btn, qi, oi) {
  const parent = btn.parentElement;
  if (parent.dataset.answered) return;
  parent.dataset.answered = '1';
  quizAnswered++;
  const correct = quizData[qi].ans;
  if (oi === correct) { btn.classList.add('correct'); quizScore++; }
  else {
    btn.classList.add('wrong');
    parent.querySelectorAll('.quiz-option')[correct].classList.add('correct');
  }
  if (quizAnswered === quizData.length) {
    document.getElementById('quizScore').textContent = `🏆 You scored ${quizScore} / ${quizData.length}!`;
    document.getElementById('quizRestart').style.display = 'inline-flex';
  }
}
startQuiz();

// ===== CONTACT FORM =====
function handleSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if (!name || !email) {
    msg.className = 'form-msg error'; msg.textContent = '❌ Please fill all required fields.';
    return false;
  }
  msg.className = 'form-msg success';
  msg.textContent = '✅ Thank you! Your message has been received. Jai Hind! 🇮🇳';
  e.target.reset();
  return false;
}

// ===== FAQ =====
function toggleFAQ(btn) {
  const item = btn.parentElement;
  item.classList.toggle('open');
  btn.querySelector('span').textContent = item.classList.contains('open') ? '−' : '+';
}

// ===== CHATBOT TOGGLE =====
function toggleChatbot() {
  document.getElementById('chatbotWindow').classList.toggle('open');
}

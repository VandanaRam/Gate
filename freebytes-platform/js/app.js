/**
 * FreeBytes — 100% Free Open Engineering & GATE Preparation Platform
 * Client-side SPA Router & Core Views (Home + GATE Corner Overview)
 */

import { APTITUDE_SECTIONS } from './data/aptitude.js';
import { GATE_ROADMAPS, GATE_QUESTIONS } from './data/gate_papers.js';
import { initCalculator, openCalculator } from './modules/calculator.js';
import { renderAptitudeView } from './modules/aptitude.js';
import { renderCbtMockView, renderPyqArchiveView } from './modules/cbt.js';
import { renderKMapLab, renderVerilogLab, renderToolsView } from './modules/labs.js';

const THEME_KEY = 'freebytes_theme_v1';

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) {
    toggleBtn.textContent = saved === 'light' ? '🌙' : '☀️';
    toggleBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(THEME_KEY, next);
      toggleBtn.textContent = next === 'light' ? '🌙' : '☀️';
    });
  }
}

function renderHomeView(container) {
  const totalAptQs = Object.values(APTITUDE_SECTIONS).reduce(
    (sum, s) => sum + s.topics.reduce((ts, t) => ts + t.questions.length, 0),
    0
  );

  container.innerHTML = `
    <section class="hero">
      <span class="tag tag-green">Zero Fees · Zero Paywalls · Open to Everyone</span>
      <h1>FreeBytes — Open GATE &amp; Engineering Platform</h1>
      <p>
        Every GATE General Aptitude module, official CBT Mock Simulator, verified CSE PYQ Archive,
        Karnaugh Map Minimizer, Verilog RTL Arena, and engineering calculator unlocked forever for all learners.
      </p>
      <div class="btn-row">
        <a href="/gate-corner/aptitude?s=verbal-ability" data-link="/gate-corner/aptitude?s=verbal-ability" class="btn btn-primary">
          Start Verbal &amp; General Aptitude (${totalAptQs} Questions)
        </a>
        <a href="/gate-corner/mock-test" data-link="/gate-corner/mock-test" class="btn btn-success">
          Launch Virtual CBT Mock Test (${GATE_QUESTIONS.length} PYQs)
        </a>
        <a href="/labs/kmap" data-link="/labs/kmap" class="btn">
          Open K-Map Lab
        </a>
      </div>
    </section>

    <div class="section-header">
      <h2>Explore Free Modules</h2>
      <span class="muted">No account, no subscription, runs cleanly offline</span>
    </div>

    <div class="grid-cards">
      <article class="card">
        <span class="tag">Aptitude Studio</span>
        <h3>General Aptitude (GA — 15 Marks)</h3>
        <p class="muted">Verbal Ability, Quantitative Aptitude, Analytical Reasoning, and SVG Spatial Aptitude with rule sheets and instant grading.</p>
        <a href="/gate-corner/aptitude?s=verbal-ability" data-link="/gate-corner/aptitude?s=verbal-ability" class="btn btn-primary" style="margin-top:0.9rem;">Open Aptitude Studio →</a>
      </article>

      <article class="card">
        <span class="tag tag-green">Exam Interface</span>
        <h3>GATE Virtual CBT Mock Simulator</h3>
        <p class="muted">Practice under official exam rules: countdown timer, 5-state palette, MCQ/MSQ/NAT keypad, and built-in scientific calculator.</p>
        <a href="/gate-corner/mock-test" data-link="/gate-corner/mock-test" class="btn btn-success" style="margin-top:0.9rem;">Start Mock Exam →</a>
      </article>

      <article class="card">
        <span class="tag">2023–2025 Verified</span>
        <h3>GATE CSE PYQ Archive</h3>
        <p class="muted">Filter official past questions by year, subject, and type (MCQ/MSQ/NAT) with clear step-by-step explanations.</p>
        <a href="/gate-corner/pyqs" data-link="/gate-corner/pyqs" class="btn" style="margin-top:0.9rem;">Browse PYQs →</a>
      </article>

      <article class="card">
        <span class="tag">Roadmaps</span>
        <h3>GATE Corner &amp; 90-Day Strategy</h3>
        <p class="muted">Phase-wise study plan, CSE subject weightage table, and two-paper combination guide (CS+DA, EC+EE).</p>
        <a href="/gate-corner" data-link="/gate-corner" class="btn" style="margin-top:0.9rem;">View Strategy →</a>
      </article>

      <article class="card">
        <span class="tag">Digital Logic</span>
        <h3>Karnaugh Map Minimizer</h3>
        <p class="muted">Interactive 2, 3, and 4-variable K-Map with Don't-Care support (0/1/X), live truth table, and minimal SOP &amp; POS outputs.</p>
        <a href="/labs/kmap" data-link="/labs/kmap" class="btn" style="margin-top:0.9rem;">Launch K-Map Lab →</a>
      </article>

      <article class="card">
        <span class="tag">Hardware / RTL</span>
        <h3>Verilog RTL Practice Arena</h3>
        <p class="muted">Write synthesizable combinational and clocked Verilog modules, execute testbench vectors, and view digital timing waveforms.</p>
        <a href="/labs/verilog" data-link="/labs/verilog" class="btn" style="margin-top:0.9rem;">Open Verilog Arena →</a>
      </article>

      <article class="card">
        <span class="tag">Utilities</span>
        <h3>Student Calculators &amp; Converters</h3>
        <p class="muted">SGPA calculator, attendance shortage/bunk planner, binary/hex converter, IEEE-754 float32 inspector, and GATE Virtual Calculator.</p>
        <div class="btn-row" style="margin-top:0.9rem;">
          <a href="/tools" data-link="/tools" class="btn">Open Tools →</a>
          <button type="button" class="btn" id="homeCalcBtn">🧮 Calculator</button>
        </div>
      </article>
    </div>
  `;

  document.getElementById('homeCalcBtn')?.addEventListener('click', openCalculator);
}

function renderGateCornerView(container) {
  container.innerHTML = `
    <div class="section-header">
      <div>
        <span class="tag tag-green">Open GATE Hub · Free Study Guide</span>
        <h1 style="margin-top:0.5rem;">GATE Corner — Roadmap, Weightage &amp; Exam Pattern</h1>
        <p class="muted">Plan your 90-day preparation, target high-ROI subjects first, and switch straight into Aptitude or CBT practice.</p>
      </div>
      <div class="btn-row">
        <a href="/gate-corner/aptitude?s=verbal-ability" data-link="/gate-corner/aptitude?s=verbal-ability" class="btn btn-primary">General Aptitude</a>
        <a href="/gate-corner/mock-test" data-link="/gate-corner/mock-test" class="btn btn-success">CBT Mock Test</a>
        <a href="/gate-corner/pyqs" data-link="/gate-corner/pyqs" class="btn">PYQ Archive</a>
      </div>
    </div>

    <div class="grid-cards" style="margin-bottom:1.5rem;">
      ${GATE_ROADMAPS.phases
        .map(
          (p) => `
          <article class="card">
            <h3>${p.phase}</h3>
            <p style="margin:0.45rem 0;"><strong>Core Focus:</strong> <span class="muted">${p.focus}</span></p>
            <p class="muted" style="font-size:0.9rem;">${p.target}</p>
          </article>
        `
        )
        .join('')}
    </div>

    <div class="grid-cards" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));">
      <div class="card">
        <h3>GATE CSE Subject Weightage Guide</h3>
        <table class="data-table" style="margin-top:0.75rem;">
          <thead><tr><th>Subject</th><th>Typical Marks</th><th>Priority</th></tr></thead>
          <tbody>
            ${GATE_ROADMAPS.weightage
              .map(
                (w) => `<tr><td>${w.subject}</td><td>${w.marks}</td><td><span class="tag">${w.priority}</span></td></tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3>Recommended Two-Paper Combinations</h3>
        <table class="data-table" style="margin-top:0.75rem;">
          <thead><tr><th>Primary</th><th>Secondary</th><th>Syllabus Overlap</th></tr></thead>
          <tbody>
            ${GATE_ROADMAPS.twoPaperCombos
              .map(
                (c) => `<tr><td>${c.primary}</td><td>${c.secondary}</td><td>${c.overlap}</td></tr>`
              )
              .join('')}
          </tbody>
        </table>

        <div class="formula-box" style="margin-top:1rem; margin-bottom:0;">
          <h3>Official GATE Marking Scheme</h3>
          <ul>
            <li><strong>MCQ (1M):</strong> +1 correct, -1/3 wrong</li>
            <li><strong>MCQ (2M):</strong> +2 correct, -2/3 wrong</li>
            <li><strong>MSQ &amp; NAT (1M / 2M):</strong> Full marks if exact, 0 negative marking</li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

function updateActiveNav(pathname) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    const targetPath = new URL(link.getAttribute('href'), window.location.origin).pathname;
    const active =
      targetPath === '/' ? pathname === '/' : pathname === targetPath || pathname.startsWith(`${targetPath}/`);
    link.classList.toggle('active', active);
  });
}

function route() {
  const app = document.getElementById('app');
  if (!app) return;

  const url = new URL(window.location.href);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  updateActiveNav(path);

  if (path === '/') {
    renderHomeView(app);
  } else if (path === '/gate-corner') {
    renderGateCornerView(app);
  } else if (path === '/gate-corner/aptitude') {
    renderAptitudeView(app, url.searchParams, navigate);
  } else if (path === '/gate-corner/mock-test') {
    renderCbtMockView(app);
  } else if (path === '/gate-corner/pyqs') {
    renderPyqArchiveView(app);
  } else if (path === '/labs/kmap') {
    renderKMapLab(app);
  } else if (path === '/labs/verilog') {
    renderVerilogLab(app);
  } else if (path === '/tools') {
    renderToolsView(app);
  } else {
    renderHomeView(app);
  }
}

export function navigate(to) {
  window.history.pushState({}, '', to);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  route();
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-link]');
  if (!link) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  navigate(link.getAttribute('href'));
});

window.addEventListener('popstate', route);

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCalculator();
  route();
});

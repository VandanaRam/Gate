/**
 * GATE CBT Mock Test Simulator & PYQ Archive
 * Features: 5-state palette, countdown timer, MCQ/MSQ/NAT (with numeric keypad),
 * Virtual Calculator integration, official GATE negative-marking scoring, and filterable PYQs.
 */

import { GATE_QUESTIONS } from '../data/gate_papers.js';
import { openCalculator } from './calculator.js';

function isAnsweredValue(q, val) {
  if (val === undefined || val === null) return false;
  if (q.type === 'MSQ') return Array.isArray(val) && val.length > 0;
  if (q.type === 'NAT') return String(val).trim() !== '';
  return typeof val === 'number';
}

function gradeQuestion(q, val) {
  if (!isAnsweredValue(q, val)) {
    return { status: 'unattempted', delta: 0 };
  }
  if (q.type === 'MCQ') {
    if (val === q.answer) return { status: 'correct', delta: q.marks };
    const neg = q.marks === 1 ? -(1 / 3) : -(2 / 3);
    return { status: 'wrong', delta: neg };
  }
  if (q.type === 'MSQ') {
    const expected = [...q.answer].sort((a, b) => a - b);
    const actual = [...val].sort((a, b) => a - b);
    const ok = expected.length === actual.length && expected.every((v, i) => v === actual[i]);
    return { status: ok ? 'correct' : 'wrong', delta: ok ? q.marks : 0 };
  }
  // NAT (zero negative marking)
  const parsed = Number(val);
  if (Number.isNaN(parsed)) return { status: 'wrong', delta: 0 };
  const [lo, hi] = q.range || [q.answer, q.answer];
  const ok = parsed >= lo - 1e-6 && parsed <= hi + 1e-6;
  return { status: ok ? 'correct' : 'wrong', delta: ok ? q.marks : 0 };
}

function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatExpectedAnswer(q) {
  if (q.type === 'MCQ') return `(${String.fromCharCode(65 + q.answer)}) ${q.options[q.answer]}`;
  if (q.type === 'MSQ') return q.answer.map((i) => `(${String.fromCharCode(65 + i)})`).join(', ');
  return String(q.answer);
}

export function renderCbtMockView(container) {
  const questions = GATE_QUESTIONS;
  let currentIdx = 0;
  let secondsLeft = 45 * 60;
  let submitted = false;

  // States: 'not-visited' | 'not-answered' | 'answered' | 'marked' | 'answered-marked'
  const states = questions.map((_, idx) => (idx === 0 ? 'not-answered' : 'not-visited'));
  const responses = new Array(questions.length).fill(null);

  const timerId = window.setInterval(() => {
    if (submitted) {
      window.clearInterval(timerId);
      return;
    }
    if (!document.getElementById('cbtTimerBadge')) {
      window.clearInterval(timerId);
      return;
    }
    secondsLeft = Math.max(0, secondsLeft - 1);
    const badge = document.getElementById('cbtTimerBadge');
    if (badge) badge.textContent = `Time Left: ${formatTimer(secondsLeft)}`;
    if (secondsLeft === 0) {
      submitted = true;
      window.clearInterval(timerId);
      render();
    }
  }, 1000);

  function syncCurrentState(markForReview = false) {
    const q = questions[currentIdx];
    const hasAns = isAnsweredValue(q, responses[currentIdx]);
    if (markForReview) {
      states[currentIdx] = hasAns ? 'answered-marked' : 'marked';
    } else {
      states[currentIdx] = hasAns ? 'answered' : 'not-answered';
    }
  }

  function jumpTo(idx) {
    if (idx < 0 || idx >= questions.length) return;
    if (states[idx] === 'not-visited') {
      states[idx] = 'not-answered';
    }
    currentIdx = idx;
    render();
  }

  function renderResults() {
    let totalScore = 0;
    let maxMarks = 0;
    let positiveMarks = 0;
    let negativeMarks = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let unattemptedCount = 0;

    const details = questions.map((q, idx) => {
      maxMarks += q.marks;
      const g = gradeQuestion(q, responses[idx]);
      totalScore += g.delta;
      if (g.status === 'correct') {
        correctCount++;
        positiveMarks += g.delta;
      } else if (g.status === 'wrong') {
        wrongCount++;
        negativeMarks += Math.abs(g.delta);
      } else {
        unattemptedCount++;
      }
      return { q, idx, val: responses[idx], grade: g };
    });

    const pct = maxMarks > 0 ? ((Math.max(0, totalScore) / maxMarks) * 100).toFixed(1) : '0.0';

    container.innerHTML = `
      <div class="section-header">
        <div>
          <span class="tag tag-green">Mock Test Completed · Free Score Report</span>
          <h1 style="margin-top:0.5rem;">GATE CBT Simulation Report</h1>
        </div>
        <button type="button" class="btn btn-primary" id="retakeCbtBtn">Retake Mock Test</button>
      </div>

      <div class="grid-cards" style="margin-bottom:1.5rem;">
        <div class="card">
          <div class="muted">Net Score</div>
          <div style="font-size:2rem; font-weight:700; color:var(--accent);">${totalScore.toFixed(2)} / ${maxMarks}</div>
          <div class="muted" style="font-size:0.85rem;">Percentage: ${pct}%</div>
        </div>
        <div class="card">
          <div class="muted">Attempt Breakdown</div>
          <div style="margin-top:0.4rem;">
            <span class="tag tag-green">${correctCount} Correct (+${positiveMarks.toFixed(2)})</span>
            <span class="tag tag-amber" style="margin-left:0.35rem;">${wrongCount} Wrong (-${negativeMarks.toFixed(2)})</span>
          </div>
          <div class="muted" style="margin-top:0.5rem; font-size:0.85rem;">${unattemptedCount} Unattempted</div>
        </div>
        <div class="card">
          <div class="muted">Marking Rules Applied</div>
          <div class="muted" style="font-size:0.86rem; margin-top:0.35rem;">
            MCQ 1M: +1 / -0.33 | MCQ 2M: +2 / -0.67<br />
            MSQ & NAT: Full marks, 0 negative marking
          </div>
        </div>
      </div>

      <h2>Question-by-Question Review</h2>
      ${details
        .map(({ q, idx, val, grade }) => {
          const badgeCls =
            grade.status === 'correct' ? 'tag-green' : grade.status === 'wrong' ? 'tag-amber' : '';
          let userText = 'Not Attempted';
          if (isAnsweredValue(q, val)) {
            if (q.type === 'MCQ') userText = `(${String.fromCharCode(65 + val)})`;
            else if (q.type === 'MSQ') userText = val.map((i) => `(${String.fromCharCode(65 + i)})`).join(', ');
            else userText = String(val);
          }
          return `
            <article class="question-card">
              <div class="q-meta">
                <span>Q.${idx + 1} · ${q.year} ${q.set} (${q.qno}) · ${q.subject} · ${q.type} (${q.marks}M)</span>
                <span class="tag ${badgeCls}">${grade.status.toUpperCase()} (${grade.delta >= 0 ? '+' : ''}${grade.delta.toFixed(2)})</span>
              </div>
              <div class="q-prompt">${q.prompt}</div>
              ${q.code ? `<pre class="code-block" style="background:var(--bg-elevated);padding:0.75rem;border-radius:8px;overflow:auto;"><code>${q.code}</code></pre>` : ''}
              <div class="muted" style="margin:0.5rem 0;">
                <strong>Your Response:</strong> ${userText} &nbsp;|&nbsp;
                <strong>Official Answer:</strong> ${formatExpectedAnswer(q)}
              </div>
              <div class="solution-box">${q.explanation}</div>
            </article>
          `;
        })
        .join('')}
    `;

    document.getElementById('retakeCbtBtn')?.addEventListener('click', () => {
      renderCbtMockView(container);
    });
  }

  function render() {
    if (submitted) {
      renderResults();
      return;
    }

    const q = questions[currentIdx];
    const resp = responses[currentIdx];
    const negRule = q.type === 'MCQ' ? `Negative: -${q.marks}/3` : 'No Negative Marking';

    let answerUi = '';
    if (q.type === 'MCQ') {
      answerUi = `
        <div class="options-list">
          ${q.options
            .map((opt, optIdx) => {
              const cls = resp === optIdx ? 'option-btn selected' : 'option-btn';
              return `
                <button type="button" class="${cls}" data-mcq="${optIdx}">
                  <strong>(${String.fromCharCode(65 + optIdx)})</strong> ${opt}
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    } else if (q.type === 'MSQ') {
      const selectedArr = Array.isArray(resp) ? resp : [];
      answerUi = `
        <div class="muted" style="margin-bottom:0.5rem; font-size:0.85rem;">Multiple Select Question — choose ALL correct options:</div>
        <div class="options-list">
          ${q.options
            .map((opt, optIdx) => {
              const checked = selectedArr.includes(optIdx);
              const cls = checked ? 'option-btn selected' : 'option-btn';
              return `
                <button type="button" class="${cls}" data-msq="${optIdx}">
                  <strong>[${checked ? '✓' : ' '}] (${String.fromCharCode(65 + optIdx)})</strong> ${opt}
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    } else {
      const curVal = resp === null || resp === undefined ? '' : String(resp);
      const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '-', '⌫', 'Clear'];
      answerUi = `
        <div class="muted" style="margin-bottom:0.4rem; font-size:0.85rem;">Numerical Answer Type (NAT) — type directly or use the on-screen keypad:</div>
        <input id="natInputField" class="nat-input" type="text" value="${curVal}" placeholder="Enter numerical value" />
        <div class="nat-keypad">
          ${keys.map((k) => `<button type="button" class="btn nat-key" data-natkey="${k}">${k}</button>`).join('')}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="cbt-topbar">
        <div>
          <strong>GATE CSE Virtual CBT Mock Test</strong>
          <span class="tag" style="margin-left:0.5rem;">${questions.length} Authentic PYQs</span>
        </div>
        <div style="display:flex; gap:0.75rem; align-items:center; flex-wrap:wrap;">
          <button type="button" class="btn" id="openCbtCalcBtn">🧮 Scientific Calculator</button>
          <span id="cbtTimerBadge" class="timer-badge">Time Left: ${formatTimer(secondsLeft)}</span>
          <button type="button" class="btn btn-danger" id="submitCbtBtn">Submit Test</button>
        </div>
      </div>

      <div class="cbt-shell">
        <div class="question-card" style="margin-bottom:0;">
          <div class="q-meta">
            <span>Question ${currentIdx + 1} of ${questions.length} &nbsp;·&nbsp; ${q.subject} (${q.year} ${q.set} ${q.qno})</span>
            <span><span class="tag">${q.type}</span> <span class="tag tag-green">+${q.marks} Mark${q.marks > 1 ? 's' : ''}</span> <span class="muted" style="font-size:0.82rem;">${negRule}</span></span>
          </div>

          <div class="q-prompt">${q.prompt}</div>
          ${q.code ? `<pre style="background:var(--bg-elevated);padding:0.85rem;border-radius:8px;overflow:auto;border:1px solid var(--border);"><code>${q.code}</code></pre>` : ''}

          ${answerUi}

          <div class="btn-row" style="margin-top:1.25rem; justify-content:space-between;">
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button type="button" class="btn" id="prevCbtBtn" ${currentIdx === 0 ? 'disabled' : ''}>← Previous</button>
              <button type="button" class="btn btn-amber" id="markNextBtn">Mark for Review & Next</button>
              <button type="button" class="btn" id="clearRespBtn">Clear Response</button>
            </div>
            <button type="button" class="btn btn-success" id="saveNextBtn">Save & Next →</button>
          </div>
        </div>

        <aside class="sidebar-panel">
          <h3>Question Palette</h3>
          <div class="palette-grid">
            ${questions
              .map((_, idx) => {
                const st = states[idx];
                const cur = idx === currentIdx ? 'current' : '';
                return `<button type="button" class="pal-btn ${st} ${cur}" data-jump="${idx}">${idx + 1}</button>`;
              })
              .join('')}
          </div>

          <div class="legend-grid">
            <div class="legend-item"><span class="legend-swatch" style="background:var(--success);"></span> Answered</div>
            <div class="legend-item"><span class="legend-swatch" style="background:var(--danger);"></span> Not Answered</div>
            <div class="legend-item"><span class="legend-swatch" style="background:var(--purple);"></span> Marked</div>
            <div class="legend-item"><span class="legend-swatch" style="background:var(--surface-hover);border:1px solid var(--border);"></span> Not Visited</div>
            <div class="legend-item" style="grid-column:span 2;"><span class="legend-swatch" style="background:var(--purple);outline:2px solid var(--success);"></span> Answered & Marked</div>
          </div>
        </aside>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    document.getElementById('openCbtCalcBtn')?.addEventListener('click', openCalculator);

    document.getElementById('submitCbtBtn')?.addEventListener('click', () => {
      syncCurrentState(states[currentIdx].includes('marked'));
      submitted = true;
      window.clearInterval(timerId);
      render();
    });

    container.querySelectorAll('[data-mcq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        responses[currentIdx] = Number(btn.dataset.mcq);
        syncCurrentState(false);
        render();
      });
    });

    container.querySelectorAll('[data-msq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.msq);
        const cur = Array.isArray(responses[currentIdx]) ? [...responses[currentIdx]] : [];
        const pos = cur.indexOf(idx);
        if (pos >= 0) cur.splice(pos, 1);
        else cur.push(idx);
        responses[currentIdx] = cur;
        syncCurrentState(false);
        render();
      });
    });

    const natField = document.getElementById('natInputField');
    if (natField) {
      natField.addEventListener('input', () => {
        responses[currentIdx] = natField.value;
        syncCurrentState(false);
      });
      container.querySelectorAll('.nat-key').forEach((btn) => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.natkey;
          let val = String(responses[currentIdx] ?? '');
          if (k === 'Clear') val = '';
          else if (k === '⌫') val = val.slice(0, -1);
          else if (k === '-' && val !== '') return;
          else if (k === '.' && val.includes('.')) return;
          else val += k;
          responses[currentIdx] = val;
          syncCurrentState(false);
          render();
        });
      });
    }

    document.getElementById('prevCbtBtn')?.addEventListener('click', () => {
      syncCurrentState(states[currentIdx].includes('marked'));
      jumpTo(currentIdx - 1);
    });

    document.getElementById('saveNextBtn')?.addEventListener('click', () => {
      syncCurrentState(false);
      jumpTo((currentIdx + 1) % questions.length);
    });

    document.getElementById('markNextBtn')?.addEventListener('click', () => {
      syncCurrentState(true);
      jumpTo((currentIdx + 1) % questions.length);
    });

    document.getElementById('clearRespBtn')?.addEventListener('click', () => {
      responses[currentIdx] = null;
      states[currentIdx] = 'not-answered';
      render();
    });

    container.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncCurrentState(states[currentIdx].includes('marked'));
        jumpTo(Number(btn.dataset.jump));
      });
    });
  }

  render();
}

export function renderPyqArchiveView(container) {
  let yearFilter = 'ALL';
  let subjectFilter = 'ALL';
  let typeFilter = 'ALL';

  const years = ['ALL', ...new Set(GATE_QUESTIONS.map((q) => String(q.year)))];
  const subjects = ['ALL', ...new Set(GATE_QUESTIONS.map((q) => q.subject))];
  const types = ['ALL', 'MCQ', 'MSQ', 'NAT'];

  function render() {
    const filtered = GATE_QUESTIONS.filter((q) => {
      if (yearFilter !== 'ALL' && String(q.year) !== yearFilter) return false;
      if (subjectFilter !== 'ALL' && q.subject !== subjectFilter) return false;
      if (typeFilter !== 'ALL' && q.type !== typeFilter) return false;
      return true;
    });

    container.innerHTML = `
      <div class="section-header">
        <div>
          <span class="tag tag-green">Verified Official Answer Keys · Free Forever</span>
          <h1 style="margin-top:0.5rem;">GATE CSE PYQ Archive (2023–2025)</h1>
          <p class="muted">Filter past GATE questions by year, subject, or question type with full step-by-step explanations.</p>
        </div>
        <div class="tag">${filtered.length} Questions Shown</div>
      </div>

      <div class="card" style="margin-bottom:1.25rem; display:flex; gap:1rem; flex-wrap:wrap; align-items:flex-end;">
        <div>
          <label for="pyqYearSel" class="muted" style="display:block;font-size:0.8rem;margin-bottom:0.25rem;">Year</label>
          <select id="pyqYearSel" class="input" style="min-width:120px;">
            ${years.map((y) => `<option value="${y}" ${y === yearFilter ? 'selected' : ''}>${y === 'ALL' ? 'All Years' : y}</option>`).join('')}
          </select>
        </div>
        <div>
          <label for="pyqSubSel" class="muted" style="display:block;font-size:0.8rem;margin-bottom:0.25rem;">Subject</label>
          <select id="pyqSubSel" class="input" style="min-width:210px;">
            ${subjects.map((s) => `<option value="${s}" ${s === subjectFilter ? 'selected' : ''}>${s === 'ALL' ? 'All Subjects' : s}</option>`).join('')}
          </select>
        </div>
        <div>
          <label for="pyqTypeSel" class="muted" style="display:block;font-size:0.8rem;margin-bottom:0.25rem;">Type</label>
          <select id="pyqTypeSel" class="input" style="min-width:120px;">
            ${types.map((t) => `<option value="${t}" ${t === typeFilter ? 'selected' : ''}>${t === 'ALL' ? 'All Types' : t}</option>`).join('')}
          </select>
        </div>
      </div>

      ${filtered
        .map(
          (q) => `
          <article class="question-card">
            <div class="q-meta">
              <span><strong>GATE ${q.year} ${q.set}</strong> · ${q.qno} · ${q.subject}</span>
              <span><span class="tag">${q.type}</span> <span class="tag tag-green">${q.marks} Mark${q.marks > 1 ? 's' : ''}</span></span>
            </div>
            <div class="q-prompt">${q.prompt}</div>
            ${q.code ? `<pre style="background:var(--bg-elevated);padding:0.75rem;border-radius:8px;overflow:auto;"><code>${q.code}</code></pre>` : ''}
            ${
              q.options
                ? `<ul style="margin:0.5rem 0 0.75rem 1.2rem; color:var(--text-muted);">
                    ${q.options.map((opt, idx) => `<li><strong>(${String.fromCharCode(65 + idx)})</strong> ${opt}</li>`).join('')}
                  </ul>`
                : ''
            }
            <button type="button" class="btn btn-primary reveal-pyq-btn" data-sol-id="pyq-sol-${q.id}">Show Answer & Explanation</button>
            <div id="pyq-sol-${q.id}" class="solution-box hidden">
              <strong>Official Answer:</strong> ${formatExpectedAnswer(q)}<br />
              ${q.explanation}
            </div>
          </article>
        `
        )
        .join('')}
    `;

    document.getElementById('pyqYearSel')?.addEventListener('change', (e) => {
      yearFilter = e.target.value;
      render();
    });
    document.getElementById('pyqSubSel')?.addEventListener('change', (e) => {
      subjectFilter = e.target.value;
      render();
    });
    document.getElementById('pyqTypeSel')?.addEventListener('change', (e) => {
      typeFilter = e.target.value;
      render();
    });
    container.querySelectorAll('.reveal-pyq-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(btn.dataset.solId);
        if (el) el.classList.toggle('hidden');
      });
    });
  }

  render();
}

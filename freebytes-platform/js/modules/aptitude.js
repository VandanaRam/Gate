/**
 * Aptitude & General Reasoning View
 * Synced with /gate-corner/aptitude?s=verbal-ability|quantitative|analytical|spatial
 * Includes topic sidebar, quick-revision formula sheets, SVG spatial visuals, instant grading, and progress tracking.
 */

import { APTITUDE_SECTIONS } from '../data/aptitude.js';

const STORAGE_KEY = 'freebytes_aptitude_progress_v1';

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export function renderAptitudeView(container, queryParams, navigate) {
  const sectionKeys = Object.keys(APTITUDE_SECTIONS);
  let activeSectionKey = queryParams.get('s') || 'verbal-ability';
  if (!APTITUDE_SECTIONS[activeSectionKey]) {
    activeSectionKey = 'verbal-ability';
  }

  let activeTopicId = queryParams.get('t') || APTITUDE_SECTIONS[activeSectionKey].topics[0].id;
  const progress = loadProgress();

  function getActiveSection() {
    return APTITUDE_SECTIONS[activeSectionKey];
  }

  function getActiveTopic() {
    const sec = getActiveSection();
    return sec.topics.find((t) => t.id === activeTopicId) || sec.topics[0];
  }

  function computeStats() {
    let total = 0;
    let solved = 0;
    for (const key of sectionKeys) {
      for (const topic of APTITUDE_SECTIONS[key].topics) {
        for (const q of topic.questions) {
          total++;
          if (progress[q.id]?.checked && progress[q.id]?.isCorrect) solved++;
        }
      }
    }
    return { total, solved };
  }

  function render() {
    const sec = getActiveSection();
    const topic = getActiveTopic();
    activeTopicId = topic.id;
    const stats = computeStats();

    container.innerHTML = `
      <div class="section-header">
        <div>
          <span class="tag tag-green">100% Free Forever · No Login Needed</span>
          <h1 style="margin-top:0.5rem;">GATE General Aptitude Studio</h1>
          <p class="muted">${sec.description}</p>
        </div>
        <div class="card" style="padding:0.75rem 1.1rem; min-width: 190px;">
          <div class="muted" style="font-size:0.8rem;">Mastery Progress</div>
          <div style="font-size:1.3rem; font-weight:700; color:var(--accent);">${stats.solved} / ${stats.total} Solved</div>
          <button id="resetAptProgress" class="btn" style="margin-top:0.4rem; padding:0.25rem 0.6rem; font-size:0.75rem;">Reset Progress</button>
        </div>
      </div>

      <div class="tabs" role="tablist">
        ${sectionKeys
          .map((key) => {
            const s = APTITUDE_SECTIONS[key];
            const active = key === activeSectionKey ? 'active' : '';
            return `<button type="button" class="tab-btn ${active}" data-section="${key}">${s.title}</button>`;
          })
          .join('')}
      </div>

      <div class="aptitude-layout">
        <aside class="sidebar-panel">
          <h3>${sec.title} Topics</h3>
          ${sec.topics
            .map((t) => {
              const tSolved = t.questions.filter((q) => progress[q.id]?.checked && progress[q.id]?.isCorrect).length;
              const isAct = t.id === topic.id ? 'active' : '';
              return `
                <button type="button" class="topic-item ${isAct}" data-topic="${t.id}">
                  <span>${t.name}</span>
                  <span style="float:right; font-size:0.78rem; opacity:0.8;">${tSolved}/${t.questions.length}</span>
                </button>
              `;
            })
            .join('')}
        </aside>

        <section>
          <div class="formula-box">
            <h3>Key Rules & Formulas — ${topic.name}</h3>
            <ul>
              ${topic.formulas.map((f) => `<li>${f}</li>`).join('')}
            </ul>
          </div>

          ${topic.questions
            .map((q, idx) => renderQuestionCard(q, idx, progress[q.id]))
            .join('')}
        </section>
      </div>
    `;

    bindEvents();
  }

  function renderQuestionCard(q, idx, state) {
    const selectedIdx = state?.selected;
    const checked = Boolean(state?.checked);

    return `
      <article class="question-card" data-qid="${q.id}">
        <div class="q-meta">
          <span>Question ${idx + 1}</span>
          <span class="tag">${q.difficulty}</span>
        </div>
        <div class="q-prompt">${q.prompt}</div>
        ${q.svg ? `<div style="margin:0.75rem 0;">${q.svg}</div>` : ''}
        <div class="options-list">
          ${q.options
            .map((opt, optIdx) => {
              const letter = String.fromCharCode(65 + optIdx);
              let cls = 'option-btn';
              if (selectedIdx === optIdx) cls += ' selected';
              if (checked) {
                if (optIdx === q.answer) cls += ' correct';
                else if (selectedIdx === optIdx && selectedIdx !== q.answer) cls += ' wrong';
              }
              return `
                <button type="button" class="${cls}" data-qid="${q.id}" data-opt="${optIdx}">
                  <strong>(${letter})</strong> ${opt}
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="btn-row" style="margin-top:0.85rem;">
          <button type="button" class="btn btn-primary check-btn" data-qid="${q.id}">Check Answer</button>
          <button type="button" class="btn toggle-sol-btn" data-qid="${q.id}">
            ${checked ? 'Solution Visible' : 'Show Solution'}
          </button>
        </div>

        <div class="solution-box ${checked ? '' : 'hidden'}" id="sol-${q.id}">
          <strong>Correct Answer: (${String.fromCharCode(65 + q.answer)})</strong><br />
          ${q.explanation}
        </div>
      </article>
    `;
  }

  function bindEvents() {
    container.querySelectorAll('.tab-btn[data-section]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSec = btn.dataset.section;
        const firstTopic = APTITUDE_SECTIONS[nextSec].topics[0].id;
        navigate(`/gate-corner/aptitude?s=${nextSec}&t=${firstTopic}`);
      });
    });

    container.querySelectorAll('.topic-item[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopicId = btn.dataset.topic;
        const url = `/gate-corner/aptitude?s=${activeSectionKey}&t=${activeTopicId}`;
        window.history.replaceState({}, '', url);
        render();
      });
    });

    container.querySelectorAll('.option-btn[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const opt = Number(btn.dataset.opt);
        progress[qid] = { ...(progress[qid] || {}), selected: opt, checked: false };
        saveProgress(progress);
        render();
      });
    });

    container.querySelectorAll('.check-btn[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const topic = getActiveTopic();
        const q = topic.questions.find((item) => item.id === qid);
        if (!q) return;
        const selected = progress[qid]?.selected;
        if (selected === undefined) {
          alert('Please select an option first.');
          return;
        }
        progress[qid] = {
          selected,
          checked: true,
          isCorrect: selected === q.answer
        };
        saveProgress(progress);
        render();
      });
    });

    container.querySelectorAll('.toggle-sol-btn[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sol = document.getElementById(`sol-${btn.dataset.qid}`);
        if (sol) sol.classList.toggle('hidden');
      });
    });

    document.getElementById('resetAptProgress')?.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      for (const k of Object.keys(progress)) delete progress[k];
      render();
    });
  }

  render();
}

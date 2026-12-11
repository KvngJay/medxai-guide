/**
 * The MedXAI Guide — Composable Block Renderer & Bespoke Quiz Engine (v1.1)
 * Renders tailored lesson blocks, 5 lightweight Try It widgets, auto-linked glossary
 * terms, per-option inline quiz feedback, and dynamic completion footer.
 */

import { GLOSSARY, autoLinkGlossary } from './glossary.js';
import { getState, toggleTrackerTick } from './state.js';
import { isLessonCompleted, getPrevLessonBefore, getNextLessonAfter } from './curriculum/index.js';

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderLessonView(lesson, callbacks = {}) {
  const { onQuizPassed, onNavigateLesson, onOpenGraduation, onToast } = callbacks;
  const state = getState();
  const completed = isLessonCompleted(lesson.id, state);

  // Header metadata
  document.getElementById('lessonSectionBadge').textContent =
    `${lesson.sectionRoman} · Lesson ${lesson.id}${lesson.edition ? ` · ${lesson.edition}` : ''}`;

  const optBadge = document.getElementById('lessonOptionalBadge');
  optBadge.classList.toggle('hidden', !lesson.optional);

  document.getElementById('lessonTitle').textContent = lesson.title;
  document.getElementById('lessonHook').textContent = lesson.hook || '';
  document.getElementById('lessonReadTime').textContent = `~${lesson.readTimeMinutes || 5} min read`;

  const termIds = (lesson.glossaryTerms || []).filter((id) => Boolean(GLOSSARY[id]));
  document.getElementById('lessonWordCount').textContent =
    termIds.length === 1 ? '1 new term' : `${termIds.length} new terms`;
  document.getElementById('lessonStatusText').textContent = completed ? 'Completed' : 'In progress';

  // Per-lesson collapsible glossary drawer
  const drawer = document.getElementById('lessonGlossaryDrawer');
  const chipsEl = document.getElementById('lessonGlossaryChips');
  if (termIds.length > 0) {
    drawer.classList.remove('hidden');
    drawer.open = false;
    document.getElementById('drawerTermCount').textContent = String(termIds.length);
    chipsEl.innerHTML = termIds
      .map(
        (id) =>
          `<button type="button" class="tab-btn glossary-term" data-term="${esc(id)}" style="text-decoration:none;">${esc(GLOSSARY[id].term)}</button>`
      )
      .join('');
  } else {
    drawer.classList.add('hidden');
    chipsEl.innerHTML = '';
  }

  // Composable blocks
  const blocksEl = document.getElementById('lessonBlocks');
  blocksEl.innerHTML = '';

  (lesson.blocks || []).forEach((block, index) => {
    const node = renderBlock(block, { lessonId: lesson.id, index, state, onToast });
    if (node) blocksEl.appendChild(node);
  });

  // Safely auto-link glossary terms inside rendered blocks
  autoLinkGlossary(blocksEl);

  // Quiz gate + dynamic footer bar
  renderQuizAndFooter(lesson, { state, completed, onQuizPassed, onNavigateLesson, onOpenGraduation });
}

function renderBlock(block, ctx) {
  switch (block.type) {
    case 'prose':
      return renderProse(block);
    case 'stepperTabs':
      return renderStepperTabs(block);
    case 'roadmapTabs':
      return renderRoadmapTabs(block);
    case 'mythBuster':
      return renderMythBuster(block);
    case 'beforeAfter':
      return renderBeforeAfter(block);
    case 'comparisonTable':
      return renderComparisonTable(block);
    case 'toolScorecard':
      return renderToolScorecard(block);
    case 'promptFormula':
      return renderPromptFormula(block);
    case 'copyablePrompt':
      return renderCopyablePrompt(block, ctx.onToast);
    case 'scenarioWalkthrough':
      return renderScenarioWalkthrough(block);
    case 'callout':
      return renderCallout(block);
    case 'johnsNote':
      return renderJohnsNote(block);
    case 'interactiveChecklist':
      return renderInteractiveChecklist(block, ctx.state);
    case 'tryIt':
      return renderTryItBasic(block, ctx.state);
    case 'tryItDrill':
      return renderTryItDrill(block);
    case 'tryItBuilder':
      return renderTryItBuilder(block, ctx.onToast);
    case 'tryItPicker':
      return renderTryItPicker(block);
    case 'tryItFlashcards':
      return renderTryItFlashcards(block);
    default:
      return null;
  }
}

function renderProse(block) {
  const el = document.createElement('section');
  el.className = 'block-prose';
  el.innerHTML = `${block.heading ? `<h2>${esc(block.heading)}</h2>` : ''}${block.html || ''}`;
  return el;
}

function renderStepperTabs(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  const steps = block.steps || [];
  let active = 0;

  const paint = () => {
    const cur = steps[active] || {};
    el.innerHTML = `
      ${block.title ? `<div class="eyebrow" style="margin-bottom:10px;">${esc(block.title)}</div>` : ''}
      <div class="tab-strip" role="tablist">
        ${steps
          .map(
            (s, i) => `
          <button type="button" class="tab-btn ${i === active ? 'active' : ''}" data-step-idx="${i}" role="tab" aria-selected="${i === active}">
            <span class="mono" style="margin-right:4px; opacity:0.75;">${i + 1}</span> ${esc(s.label)}
          </button>
        `
          )
          .join('')}
      </div>
      <div class="stepper-panel">
        <h3 style="color:var(--text-heading); font-size:1.05rem; margin-bottom:6px;">${esc(cur.title)}</h3>
        <p style="font-size:0.95rem;">${esc(cur.body)}</p>
        ${cur.example ? `<div class="glossary-analogy" style="margin-top:12px;">${esc(cur.example)}</div>` : ''}
      </div>
    `;
    el.querySelectorAll('[data-step-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        active = Number(btn.dataset.stepIdx);
        paint();
        autoLinkGlossary(el);
      });
    });
  };

  paint();
  return el;
}

function renderRoadmapTabs(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  const stages = block.stages || [];
  let active = 0;

  const paint = () => {
    const cur = stages[active] || {};
    el.innerHTML = `
      <div class="eyebrow" style="margin-bottom:10px;">4-Stage Progression</div>
      <div class="tab-strip" role="tablist">
        ${stages
          .map(
            (st, i) => `
          <button type="button" class="tab-btn ${i === active ? 'active' : ''}" data-stage-idx="${i}" role="tab" aria-selected="${i === active}">
            ${esc(st.label)}
          </button>
        `
          )
          .join('')}
      </div>
      <div>
        <h3 style="color:var(--text-heading); font-size:1.08rem; margin-bottom:6px;">${esc(cur.title)}</h3>
        <p class="muted" style="font-size:0.94rem; margin-bottom:12px;">${esc(cur.summary)}</p>
        <ul style="padding-left:20px; display:flex; flex-direction:column; gap:6px; font-size:0.93rem;">
          ${(cur.steps || []).map((s) => `<li>${esc(s.text)}</li>`).join('')}
        </ul>
      </div>
    `;
    el.querySelectorAll('[data-stage-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        active = Number(btn.dataset.stageIdx);
        paint();
        autoLinkGlossary(el);
      });
    });
  };

  paint();
  return el;
}

function renderMythBuster(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  el.innerHTML = `
    <div class="eyebrow" style="margin-bottom:12px;">${esc(block.title || 'Myth vs. Reality')}</div>
    <div style="display:flex; flex-direction:column; gap:12px;">
      ${(block.items || [])
        .map(
          (item) => `
        <div class="compare-grid">
          <div class="compare-panel is-before">
            <div class="mono" style="font-size:0.68rem; color:var(--status-danger); margin-bottom:4px; text-transform:uppercase;">Myth</div>
            <p style="font-size:0.91rem;">${esc(item.myth)}</p>
          </div>
          <div class="compare-panel is-after">
            <div class="mono" style="font-size:0.68rem; color:var(--status-success); margin-bottom:4px; text-transform:uppercase;">Reality</div>
            <p style="font-size:0.91rem;">${esc(item.reality)}</p>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
  return el;
}

function renderBeforeAfter(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  el.innerHTML = `
    <div class="eyebrow" style="margin-bottom:12px;">${esc(block.label || 'Before & After')}</div>
    <div class="compare-grid">
      <div class="compare-panel is-before">
        <div class="mono" style="font-size:0.68rem; color:var(--status-danger); margin-bottom:5px; text-transform:uppercase;">Before</div>
        <p style="font-size:0.92rem;">${esc(block.before)}</p>
      </div>
      <div class="compare-panel is-after">
        <div class="mono" style="font-size:0.68rem; color:var(--status-success); margin-bottom:5px; text-transform:uppercase;">After</div>
        <p style="font-size:0.92rem;">${esc(block.after)}</p>
      </div>
    </div>
    ${block.takeaway ? `<div class="glossary-analogy" style="margin-top:12px;"><strong>Takeaway:</strong> ${esc(block.takeaway)}</div>` : ''}
  `;
  return el;
}

function renderComparisonTable(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  el.innerHTML = `
    ${block.caption ? `<div class="eyebrow" style="margin-bottom:12px;">${esc(block.caption)}</div>` : ''}
    <div class="table-wrap">
      <table class="medx-table">
        <thead>
          <tr>${(block.headers || []).map((h) => `<th>${esc(h)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${(block.rows || [])
            .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`)
            .join('')}
        </tbody>
      </table>
    </div>
  `;
  return el;
}

function renderToolScorecard(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  el.innerHTML = `
    <div class="eyebrow" style="margin-bottom:8px;">Tool Scorecard</div>
    <h3 style="color:var(--text-heading); margin-bottom:12px;">${esc(block.toolName)}</h3>
    <div style="display:grid; gap:10px; font-size:0.92rem;">
      <div><strong>Best for:</strong> ${esc(block.bestFor)}</div>
      <div><strong>Free tier:</strong> ${esc(block.freeTier)}</div>
      <div><strong>Best everyday use case:</strong> ${esc(block.bestUseCase)}</div>
      <div><strong>Watch out for:</strong> ${esc(block.watchOut)}</div>
    </div>
  `;
  return el;
}

function renderPromptFormula(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  el.innerHTML = `
    <div class="eyebrow" style="margin-bottom:12px;">${esc(block.title || 'Prompt Framework')}</div>
    <div style="display:flex; flex-direction:column; gap:10px;">
      ${(block.parts || [])
        .map(
          (p) => `
        <div class="compare-panel">
          <div class="mono" style="font-size:0.72rem; color:var(--brand-coral); margin-bottom:3px;">${esc(p.tag)} · ${esc(p.label)}</div>
          <p style="font-size:0.91rem;">${esc(p.example)}</p>
        </div>
      `
        )
        .join('')}
    </div>
  `;
  return el;
}

function renderCopyablePrompt(block, onToast) {
  const el = document.createElement('section');
  el.className = 'block-prompt';
  el.innerHTML = `
    <div class="block-prompt-bar">
      <span>${esc(block.title || 'Copyable Prompt')}</span>
      <button type="button" class="btn-text" data-copy-prompt style="color:#7EE8DD; min-height:28px; font-size:0.76rem;">Copy prompt</button>
    </div>
    <pre><code>${esc(block.prompt)}</code></pre>
  `;
  el.querySelector('[data-copy-prompt]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(block.prompt);
      if (onToast) onToast('Prompt copied to clipboard');
    } catch {
      if (onToast) onToast('Select and copy the prompt text');
    }
  });
  return el;
}

function renderScenarioWalkthrough(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  el.innerHTML = `
    <div class="eyebrow" style="margin-bottom:12px;">${esc(block.title || 'Walkthrough')}</div>
    <ol style="padding-left:20px; display:flex; flex-direction:column; gap:10px; font-size:0.93rem;">
      ${(block.steps || [])
        .map((s) => `<li><strong>${esc(s.step)}:</strong> ${esc(s.action)} <span class="muted">→ ${esc(s.result)}</span></li>`)
        .join('')}
    </ol>
  `;
  return el;
}

function renderCallout(block) {
  const el = document.createElement('aside');
  el.className = block.variant === 'remember' ? 'block-johns-note' : 'block-card';
  el.innerHTML = `
    <div class="eyebrow" style="margin-bottom:6px;">${esc(block.title || 'Remember this')}</div>
    <p style="font-size:0.96rem; font-weight:500;">${esc(block.body)}</p>
  `;
  return el;
}

function renderJohnsNote(block) {
  const el = document.createElement('aside');
  el.className = 'block-johns-note';
  el.innerHTML = `
    <div class="johns-note-head">
      <img src="assets/dr-john-afam.jpg" alt="Dr. John Afam" class="johns-note-avatar" width="28" height="28" />
      <div class="eyebrow" style="color:var(--brand-blue);">${esc(block.title || "Dr. John's Note")}</div>
    </div>
    <p style="font-size:0.95rem;">${esc(block.body)}</p>
  `;
  return el;
}

function renderInteractiveChecklist(block, state) {
  const el = document.createElement('section');
  el.className = 'block-card';
  const ticks = state.trackerTicks || {};
  const allItems = (block.groups || []).flatMap((g) => g.items || []);

  const updateCounter = () => {
    const done = allItems.filter((item) => getState().trackerTicks?.[item.id]).length;
    const counterEl = el.querySelector('[data-checklist-counter]');
    if (counterEl) counterEl.textContent = `${done} of ${allItems.length} ticked`;
  };

  el.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:baseline; gap:10px; margin-bottom:12px;">
      <div>
        <div class="eyebrow">Try It · Synced Tracker</div>
        <h3 style="color:var(--text-heading); font-size:1.05rem; margin-top:4px;">${esc(block.title)}</h3>
      </div>
      <span class="mono muted" style="font-size:0.75rem;" data-checklist-counter></span>
    </div>
    <div style="display:flex; flex-direction:column; gap:16px;">
      ${(block.groups || [])
        .map(
          (group) => `
        <div>
          <div class="mono muted" style="font-size:0.74rem; margin-bottom:6px;">${esc(group.label)}</div>
          <div class="checklist-items">
            ${(group.items || [])
              .map(
                (item) => `
              <label class="checklist-item">
                <input type="checkbox" data-tick-id="${esc(item.id)}" ${ticks[item.id] ? 'checked' : ''} />
                <span style="font-size:0.92rem;">${esc(item.text)}</span>
              </label>
            `
              )
              .join('')}
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;

  el.querySelectorAll('[data-tick-id]').forEach((cb) => {
    cb.addEventListener('change', () => {
      toggleTrackerTick(cb.dataset.tickId, cb.checked);
      updateCounter();
    });
  });

  updateCounter();
  return el;
}

function renderTryItBasic(block, state) {
  const el = document.createElement('section');
  el.className = 'block-card';
  const items = block.checklist || [];
  const ticks = state.trackerTicks || {};

  el.innerHTML = `
    <div class="eyebrow" style="margin-bottom:6px;">Try It</div>
    <h3 style="color:var(--text-heading); font-size:1.05rem; margin-bottom:6px;">${esc(block.title || 'Hands-on check')}</h3>
    <p class="muted" style="font-size:0.92rem;">${esc(block.instruction || '')}</p>
    ${
      items.length
        ? `<div class="checklist-items">
          ${items
            .map((text, idx) => {
              const tickId = `${block.id || 'try'}-${idx}`;
              return `
                <label class="checklist-item">
                  <input type="checkbox" data-tick-id="${esc(tickId)}" ${ticks[tickId] ? 'checked' : ''} />
                  <span style="font-size:0.91rem;">${esc(text)}</span>
                </label>
              `;
            })
            .join('')}
        </div>`
        : ''
    }
  `;

  el.querySelectorAll('[data-tick-id]').forEach((cb) => {
    cb.addEventListener('change', () => toggleTrackerTick(cb.dataset.tickId, cb.checked));
  });

  return el;
}

function renderTryItDrill(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  const items = block.items || [];
  const choices = block.choices || [];
  let idx = 0;
  let score = 0;
  let answered = null;

  const paint = () => {
    if (idx >= items.length) {
      el.innerHTML = `
        <div class="eyebrow" style="margin-bottom:6px;">Try It · Scenario Drill Complete</div>
        <h3 style="color:var(--text-heading); margin-bottom:8px;">You scored ${score} of ${items.length}</h3>
        <p class="muted" style="font-size:0.92rem; margin-bottom:14px;">Clean judgment comes from spotting when a quick prompt is enough and when a real workflow or build pays off.</p>
        <button type="button" class="btn btn-outline" data-restart-drill>Run drill again</button>
      `;
      el.querySelector('[data-restart-drill]').addEventListener('click', () => {
        idx = 0;
        score = 0;
        answered = null;
        paint();
      });
      return;
    }

    const cur = items[idx];
    const isCorrect = answered === cur.correctIndex;

    el.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px; margin-bottom:6px;">
        <span class="eyebrow">Try It · Scenario Drill</span>
        <span class="mono muted" style="font-size:0.74rem;">Scenario ${idx + 1} of ${items.length}</span>
      </div>
      <h3 style="color:var(--text-heading); font-size:1.05rem; margin-bottom:4px;">${esc(block.title)}</h3>
      <p class="muted" style="font-size:0.89rem; margin-bottom:14px;">${esc(block.instruction)}</p>
      <div class="compare-panel" style="margin-bottom:12px;">
        <p style="font-size:0.96rem; font-weight:600;">${esc(cur.scenario)}</p>
      </div>
      <div class="quiz-options">
        ${choices
          .map((choice, cIdx) => {
            let cls = 'quiz-option';
            if (answered !== null) {
              if (cIdx === cur.correctIndex) cls += ' correct';
              else if (cIdx === answered) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" data-drill-choice="${cIdx}" ${answered !== null ? 'disabled' : ''}>${esc(choice)}</button>`;
          })
          .join('')}
      </div>
      ${
        answered !== null
          ? `
        <div class="quiz-explanation" style="margin-top:12px;">
          <strong>${isCorrect ? 'Right call.' : 'Not quite.'}</strong> ${esc(cur.feedback)}
        </div>
        <div style="margin-top:12px;">
          <button type="button" class="btn btn-primary" data-next-drill>${idx + 1 < items.length ? 'Next scenario →' : 'See result →'}</button>
        </div>
      `
          : ''
      }
    `;

    el.querySelectorAll('[data-drill-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        answered = Number(btn.dataset.drillChoice);
        if (answered === cur.correctIndex) score += 1;
        paint();
      });
    });

    const nextBtn = el.querySelector('[data-next-drill]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        idx += 1;
        answered = null;
        paint();
      });
    }
  };

  paint();
  return el;
}

function renderTryItBuilder(block, onToast) {
  const el = document.createElement('section');
  el.className = 'block-card';
  const values = {};
  (block.fields || []).forEach((f) => {
    values[f.key] = f.defaultValue || '';
  });

  const assemble = () =>
    (block.template || '').replace(/\{\{(\w+)\}\}/g, (_, k) => values[k] || `[${k}]`);

  el.innerHTML = `
    <div class="eyebrow" style="margin-bottom:6px;">Try It · Live Builder</div>
    <h3 style="color:var(--text-heading); font-size:1.05rem; margin-bottom:4px;">${esc(block.title)}</h3>
    <p class="muted" style="font-size:0.9rem; margin-bottom:14px;">${esc(block.instruction)}</p>
    <div style="display:grid; gap:10px; margin-bottom:14px;">
      ${(block.fields || [])
        .map(
          (f) => `
        <label style="display:flex; flex-direction:column; gap:4px; font-size:0.84rem; font-weight:600;">
          <span>${esc(f.label)}</span>
          <input type="text" class="search-input" style="min-height:40px; padding:8px 12px;" data-builder-key="${esc(f.key)}" placeholder="${esc(f.placeholder || '')}" value="${esc(f.defaultValue || '')}" />
        </label>
      `
        )
        .join('')}
    </div>
    <div class="block-prompt">
      <div class="block-prompt-bar">
        <span>Live Output</span>
        <button type="button" class="btn-text" data-copy-built style="color:#7EE8DD; min-height:28px; font-size:0.76rem;">Copy it</button>
      </div>
      <pre><code data-builder-output>${esc(assemble())}</code></pre>
    </div>
  `;

  const outEl = el.querySelector('[data-builder-output]');
  el.querySelectorAll('[data-builder-key]').forEach((input) => {
    input.addEventListener('input', () => {
      values[input.dataset.builderKey] = input.value;
      outEl.textContent = assemble();
    });
  });

  el.querySelector('[data-copy-built]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(assemble());
      if (onToast) onToast('Copied to clipboard');
    } catch {
      if (onToast) onToast('Select and copy the output');
    }
  });

  return el;
}

function renderTryItPicker(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  const picks = {};

  const renderOutcome = () => {
    const outBox = el.querySelector('[data-picker-outcome]');
    const qs = block.questions || [];
    if (Object.keys(picks).length < qs.length) return;
    const counts = {};
    Object.values(picks).forEach((tag) => {
      counts[tag] = (counts[tag] || 0) + 1;
    });
    const bestTag = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
    const outcome = (block.outcomes || {})[bestTag];
    if (outcome && outBox) {
      outBox.classList.remove('hidden');
      outBox.innerHTML = `<strong>Recommended fit: ${esc(outcome.title)}</strong><p style="margin-top:4px;">${esc(outcome.body)}</p>`;
    }
  };

  el.innerHTML = `
    <div class="eyebrow" style="margin-bottom:6px;">Try It · Quick Picker</div>
    <h3 style="color:var(--text-heading); font-size:1.05rem; margin-bottom:4px;">${esc(block.title)}</h3>
    <p class="muted" style="font-size:0.9rem; margin-bottom:14px;">${esc(block.instruction)}</p>
    <div style="display:flex; flex-direction:column; gap:14px;">
      ${(block.questions || [])
        .map(
          (q, qIdx) => `
        <div>
          <div style="font-weight:700; font-size:0.92rem; margin-bottom:8px;">${qIdx + 1}. ${esc(q.prompt)}</div>
          <div class="tab-strip">
            ${(q.options || [])
              .map(
                (opt) => `<button type="button" class="tab-btn" data-pq="${qIdx}" data-ptag="${esc(opt.tag)}">${esc(opt.label)}</button>`
              )
              .join('')}
          </div>
        </div>
      `
        )
        .join('')}
    </div>
    <div class="glossary-analogy hidden" data-picker-outcome style="margin-top:12px;"></div>
  `;

  el.querySelectorAll('[data-pq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qIdx = btn.dataset.pq;
      el.querySelectorAll(`[data-pq="${qIdx}"]`).forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      picks[qIdx] = btn.dataset.ptag;
      renderOutcome();
    });
  });

  return el;
}

function renderTryItFlashcards(block) {
  const el = document.createElement('section');
  el.className = 'block-card';
  const ids = (block.termIds || Object.keys(GLOSSARY)).filter((id) => Boolean(GLOSSARY[id]));
  let idx = 0;
  let flipped = false;
  const known = new Set();

  const paint = () => {
    const id = ids[idx];
    const item = GLOSSARY[id];
    if (!item) return;

    el.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:10px;">
        <span class="eyebrow">${esc(block.title || 'Try It · Flashcards')}</span>
        <span class="mono muted" style="font-size:0.74rem;">Card ${idx + 1} of ${ids.length} · ${known.size} known</span>
      </div>
      <button type="button" class="compare-panel" data-flip-card style="width:100%; text-align:left; cursor:pointer; padding:20px;">
        <div class="mono muted" style="font-size:0.72rem; margin-bottom:6px;">${flipped ? 'Plain-English Definition' : 'What does this mean? (Tap to flip)'}</div>
        <div style="font-size:${flipped ? '0.96rem' : '1.22rem'}; font-weight:${flipped ? '500' : '800'}; color:var(--text-heading);">
          ${flipped ? esc(item.shortDef) : esc(item.term)}
        </div>
        ${flipped ? `<div class="muted" style="font-size:0.86rem; margin-top:8px;">Analogy: ${esc(item.analogy)}</div>` : ''}
      </button>
      <div class="hero-cta-row" style="margin-top:12px;">
        <button type="button" class="btn btn-outline" data-mark-practice>Practice again</button>
        <button type="button" class="btn btn-primary" data-mark-known>I know this →</button>
      </div>
    `;

    el.querySelector('[data-flip-card]').addEventListener('click', () => {
      flipped = !flipped;
      paint();
    });
    el.querySelector('[data-mark-practice]').addEventListener('click', () => {
      known.delete(id);
      idx = (idx + 1) % ids.length;
      flipped = false;
      paint();
    });
    el.querySelector('[data-mark-known]').addEventListener('click', () => {
      known.add(id);
      idx = (idx + 1) % ids.length;
      flipped = false;
      paint();
    });
  };

  paint();
  return el;
}

function renderQuizAndFooter(lesson, { state, completed, onQuizPassed, onNavigateLesson, onOpenGraduation }) {
  const container = document.getElementById('quizContainer');
  const prevId = getPrevLessonBefore(lesson.id);
  const nextId = getNextLessonAfter(lesson.id);

  if (!lesson.quiz || !lesson.quiz.questions?.length) {
    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
        ${prevId ? `<button type="button" class="btn btn-outline" data-go-lesson="${prevId}">← Lesson ${prevId}</button>` : '<span></span>'}
        ${nextId ? `<button type="button" class="btn btn-outline" data-go-lesson="${nextId}">Preview Lesson ${nextId} →</button>` : ''}
      </div>
    `;
    container.querySelectorAll('[data-go-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => onNavigateLesson(Number(btn.dataset.goLesson)));
    });
    return;
  }

  const questions = lesson.quiz.questions;
  const passScore = lesson.quiz.passScore || Math.ceil(questions.length * 0.65);
  const answers = {};
  let passedNow = completed;
  let completionRecorded = completed;

  const paintQuiz = () => {
    const answeredCount = Object.keys(answers).length;
    const allAnswered = answeredCount === questions.length;
    const score = questions.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0);

    if (allAnswered && score >= passScore) {
      passedNow = true;
      const statusEl = document.getElementById('lessonStatusText');
      if (statusEl) statusEl.textContent = 'Completed';
      if (!completionRecorded) {
        completionRecorded = true;
        if (typeof onQuizPassed === 'function') {
          onQuizPassed({ lesson, score, total: questions.length });
        }
      }
    }

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:baseline; gap:10px; margin-bottom:8px; flex-wrap:wrap;">
        <div>
          <div class="eyebrow">Quick Check</div>
          <h2 style="font-size:1.22rem; color:var(--text-heading); margin-top:4px;">Check your understanding</h2>
        </div>
        <span class="mono muted" style="font-size:0.76rem;">Pass bar: ${passScore} of ${questions.length}</span>
      </div>
      <p class="muted" style="font-size:0.9rem; margin-bottom:14px;">
        ${completed && answeredCount === 0 ? 'You already passed this check. You can continue below or retake it anytime.' : 'Answer all questions to unlock the next lesson. Every answer shows an instant explanation.'}
      </p>

      <div>
        ${questions
          .map((q, qIdx) => {
            const chosen = answers[qIdx];
            const isAnswered = chosen !== undefined;
            return `
            <div class="quiz-question">
              <div class="quiz-prompt">${qIdx + 1}. ${esc(q.prompt)}</div>
              <div class="quiz-options">
                ${q.options
                  .map((opt, oIdx) => {
                    let cls = 'quiz-option';
                    if (isAnswered) {
                      if (oIdx === q.correctIndex) cls += ' correct';
                      else if (oIdx === chosen) cls += ' wrong';
                    }
                    return `<button type="button" class="${cls}" data-q="${qIdx}" data-o="${oIdx}" ${isAnswered ? 'disabled' : ''}>${esc(opt)}</button>`;
                  })
                  .join('')}
              </div>
              ${
                isAnswered
                  ? `<div class="quiz-explanation"><strong>${chosen === q.correctIndex ? 'Correct.' : 'Not quite.'}</strong> ${esc(q.explanation)}</div>`
                  : ''
              }
            </div>
          `;
          })
          .join('')}
      </div>

      ${
        allAnswered
          ? `
        <div class="form-feedback ${score >= passScore ? 'success' : 'error'}" style="margin-top:16px;">
          ${
            score >= passScore
              ? `Passed (${score}/${questions.length}). Lesson ${lesson.id} complete—you can continue below.`
              : `You scored ${score}/${questions.length} (need ${passScore}/${questions.length}). Review the notes above and try once more.`
          }
        </div>
        ${score < passScore ? `<div style="margin-top:12px;"><button type="button" class="btn btn-outline" data-retry-quiz>Retry Quick Check</button></div>` : ''}
      `
          : ''
      }

      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; margin-top:22px; padding-top:16px; border-top:1px solid var(--border-color);">
        ${prevId ? `<button type="button" class="btn btn-outline" data-go-lesson="${prevId}">← Previous lesson</button>` : '<span></span>'}
        <button type="button" class="btn btn-primary" data-continue-next ${passedNow ? '' : 'disabled'}>
          ${passedNow ? (nextId ? 'Complete and continue →' : 'Go to Graduation & Certificate →') : 'Answer the quick check to finish'}
        </button>
      </div>
    `;

    container.querySelectorAll('[data-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.q);
        const oIdx = Number(btn.dataset.o);
        if (answers[qIdx] !== undefined) return;
        answers[qIdx] = oIdx;
        paintQuiz();
      });
    });

    const retryBtn = container.querySelector('[data-retry-quiz]');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        Object.keys(answers).forEach((k) => delete answers[k]);
        paintQuiz();
      });
    }

    container.querySelectorAll('[data-go-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => onNavigateLesson(Number(btn.dataset.goLesson)));
    });

    const continueBtn = container.querySelector('[data-continue-next]');
    if (continueBtn && passedNow) {
      continueBtn.addEventListener('click', () => {
        if (nextId) onNavigateLesson(nextId);
        else if (typeof onOpenGraduation === 'function') onOpenGraduation();
      });
    }
  };

  paintQuiz();
}

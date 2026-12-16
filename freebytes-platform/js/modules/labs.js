/**
 * Interactive Engineering Labs & Free Student Utilities
 * 1. Digital Logic & K-Map Solver (Quine-McCluskey 2/3/4-variable SOP & POS)
 * 2. Verilog & RTL Practice Arena (Interactive behavioral simulator + ASCII waveforms)
 * 3. Engineering Tools (SGPA/CGPA, Attendance Planner, Number Base & IEEE-754 Float32)
 */

/* ================= 1. K-MAP SOLVER (PURE LOGIC) ================= */

const VAR_NAMES = ['A', 'B', 'C', 'D'];

function popCount(n) {
  let c = 0;
  let x = n;
  while (x > 0) {
    c += x & 1;
    x >>= 1;
  }
  return c;
}

function implicantToTerm(val, mask, vars, isPos) {
  const literals = [];
  for (let i = 0; i < vars; i++) {
    const bitPos = vars - 1 - i;
    if ((mask >> bitPos) & 1) continue; // Eliminated variable
    const bitVal = (val >> bitPos) & 1;
    const name = VAR_NAMES[i];
    if (!isPos) {
      literals.push(bitVal === 1 ? name : `${name}'`);
    } else {
      // Maxterm/POS inverted literal convention
      literals.push(bitVal === 0 ? name : `${name}'`);
    }
  }
  if (literals.length === 0) return isPos ? '0' : '1';
  return isPos ? `(${literals.join(' + ')})` : literals.join('');
}

function quineMcCluskey(vars, targetMinterms, dontCares, isPos = false) {
  const total = 1 << vars;
  if (targetMinterms.length === 0) return isPos ? '1' : '0';
  if (targetMinterms.length + dontCares.length === total) return isPos ? '0' : '1';

  const allOnes = [...new Set([...targetMinterms, ...dontCares])].sort((a, b) => a - b);
  let groups = new Map();
  for (const m of allOnes) {
    const ones = popCount(m);
    if (!groups.has(ones)) groups.set(ones, []);
    groups.get(ones).push({ val: m, mask: 0, covered: new Set([m]), used: false });
  }

  const primeImplicants = [];
  while (groups.size > 0) {
    const nextGroups = new Map();
    const seen = new Set();
    const keys = [...groups.keys()].sort((a, b) => a - b);

    for (const k of keys) {
      if (!groups.has(k + 1)) continue;
      for (const a of groups.get(k)) {
        for (const b of groups.get(k + 1)) {
          if (a.mask !== b.mask) continue;
          const diff = a.val ^ b.val;
          if (diff !== 0 && (diff & (diff - 1)) === 0) {
            a.used = true;
            b.used = true;
            const newMask = a.mask | diff;
            const newVal = a.val & ~diff;
            const sig = `${newVal}:${newMask}`;
            if (!seen.has(sig)) {
              seen.add(sig);
              const covered = new Set([...a.covered, ...b.covered]);
              const ones = popCount(newVal);
              if (!nextGroups.has(ones)) nextGroups.set(ones, []);
              nextGroups.get(ones).push({ val: newVal, mask: newMask, covered, used: false });
            }
          }
        }
      }
    }

    for (const list of groups.values()) {
      for (const item of list) {
        if (!item.used) primeImplicants.push(item);
      }
    }
    groups = nextGroups;
  }

  // Petrick / greedy minimal cover on required minterms
  const remaining = new Set(targetMinterms);
  const chosen = [];

  // 1. Essential prime implicants
  for (const m of targetMinterms) {
    const owners = primeImplicants.filter((pi) => pi.covered.has(m));
    if (owners.length === 1) {
      const epi = owners[0];
      if (!chosen.includes(epi)) {
        chosen.push(epi);
        for (const cov of epi.covered) remaining.delete(cov);
      }
    }
  }

  // 2. Greedy cover for remaining cyclic minterms
  while (remaining.size > 0) {
    let bestPi = null;
    let bestGain = -1;
    let bestLiterals = 99;
    for (const pi of primeImplicants) {
      if (chosen.includes(pi)) continue;
      let gain = 0;
      for (const m of remaining) if (pi.covered.has(m)) gain++;
      const lits = vars - popCount(pi.mask);
      if (gain > bestGain || (gain === bestGain && lits < bestLiterals)) {
        bestGain = gain;
        bestLiterals = lits;
        bestPi = pi;
      }
    }
    if (!bestPi || bestGain <= 0) break;
    chosen.push(bestPi);
    for (const cov of bestPi.covered) remaining.delete(cov);
  }

  const terms = chosen.map((pi) => implicantToTerm(pi.val, pi.mask, vars, isPos));
  return isPos ? terms.join(' · ') : terms.join(' + ');
}

export function solveKMap(vars, values) {
  const minterms = [];
  const maxterms = [];
  const dontCares = [];

  for (let i = 0; i < 1 << vars; i++) {
    const v = values[i];
    if (v === 1 || v === '1') minterms.push(i);
    else if (v === 'X' || v === 'x') dontCares.push(i);
    else maxterms.push(i);
  }

  return {
    vars,
    minterms,
    maxterms,
    dontCares,
    sop: quineMcCluskey(vars, minterms, dontCares, false),
    pos: quineMcCluskey(vars, maxterms, dontCares, true)
  };
}

export function renderKMapLab(container) {
  let vars = 4;
  let values = new Array(16).fill(0);
  // Default interesting preset: 4-variable example
  [0, 1, 2, 5, 8, 9, 10].forEach((m) => (values[m] = 1));
  [7, 15].forEach((d) => (values[d] = 'X'));

  const presets = {
    full_adder_cout: { vars: 3, ones: [3, 5, 6, 7], x: [], label: '3-Var Majority / Carry' },
    bcd_even: { vars: 4, ones: [0, 2, 4, 6, 8], x: [10, 11, 12, 13, 14, 15], label: '4-Var BCD Even (w/ Don\'t Cares)' },
    clear: { vars: 4, ones: [], x: [], label: 'Clear All' }
  };

  function renderGrid() {
    const rowGray = vars >= 3 ? [0, 1, 3, 2] : [0, 1];
    const colGray = vars === 4 ? [0, 1, 3, 2] : [0, 1];

    const rowBits = vars === 2 ? 1 : vars === 3 ? 2 : 2;
    const colBits = vars === 4 ? 2 : 1;

    const rowNames = rowBits === 1 ? 'A' : 'AB';
    const colNames = vars === 2 ? 'B' : vars === 3 ? 'C' : 'CD';

    const colHeaders = colGray.map((c) => c.toString(2).padStart(colBits, '0'));
    const rowLabels = rowGray.map((r) => r.toString(2).padStart(rowBits, '0'));

    return `
      <table class="kmap-table">
        <thead>
          <tr>
            <th>${rowNames} \\ ${colNames}</th>
            ${colHeaders.map((h) => `<th>${h}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rowGray
            .map(
              (rVal, rIdx) => `
              <tr>
                <th>${rowLabels[rIdx]}</th>
                ${colGray
                  .map((cVal) => {
                    const mIdx = (rVal << colBits) | cVal;
                    const v = values[mIdx];
                    const cls = v === 1 ? 'val-1' : v === 'X' ? 'val-x' : '';
                    return `
                      <td>
                        <button type="button" class="kmap-cell-btn ${cls}" data-m="${mIdx}">
                          <span>${v}</span>
                          <span style="font-size:0.65rem;opacity:0.65;font-weight:400;">m${mIdx}</span>
                        </button>
                      </td>
                    `;
                  })
                  .join('')}
              </tr>
            `
            )
            .join('')}
        </tbody>
      </table>
    `;
  }

  function render() {
    const total = 1 << vars;
    const activeVals = values.slice(0, total);
    const res = solveKMap(vars, activeVals);

    container.innerHTML = `
      <div class="section-header">
        <div>
          <span class="tag tag-green">Interactive Lab · 100% Free</span>
          <h1 style="margin-top:0.5rem;">Digital Logic & Karnaugh Map Minimizer</h1>
          <p class="muted">Click any cell to cycle <strong>0 → 1 → X (Don't Care)</strong>. Real-time Quine-McCluskey SOP & POS solver.</p>
        </div>
        <div class="btn-row">
          ${[2, 3, 4]
            .map(
              (v) =>
                `<button type="button" class="btn ${vars === v ? 'btn-primary' : ''} var-btn" data-vars="${v}">${v} Variables</button>`
            )
            .join('')}
        </div>
      </div>

      <div class="btn-row" style="margin-bottom:1.1rem;">
        ${Object.entries(presets)
          .map(([k, p]) => `<button type="button" class="btn preset-btn" data-preset="${k}">${p.label}</button>`)
          .join('')}
      </div>

      <div class="grid-cards" style="grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));">
        <div class="card">
          <h3>Karnaugh Map (${VAR_NAMES.slice(0, vars).join(', ')})</h3>
          <div style="overflow-x:auto; margin-top:0.75rem;">
            ${renderGrid()}
          </div>
          <div style="margin-top:1rem; padding:0.9rem; background:var(--bg-elevated); border-radius:10px; border:1px solid var(--border);">
            <div><strong>Minimal SOP:</strong> <code style="color:var(--success); font-size:1rem;">F = ${res.sop}</code></div>
            <div style="margin-top:0.45rem;"><strong>Minimal POS:</strong> <code style="color:var(--accent); font-size:1rem;">F = ${res.pos}</code></div>
            <div class="muted" style="margin-top:0.5rem; font-size:0.84rem;">
              Σm(${res.minterms.join(', ') || '∅'}) ${res.dontCares.length ? `+ d(${res.dontCares.join(', ')})` : ''}
            </div>
          </div>
        </div>

        <div class="card">
          <h3>Live Truth Table</h3>
          <div style="max-height:360px; overflow:auto; margin-top:0.6rem;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>m</th>
                  ${VAR_NAMES.slice(0, vars).map((n) => `<th>${n}</th>`).join('')}
                  <th>F</th>
                </tr>
              </thead>
              <tbody>
                ${Array.from({ length: total }, (_, m) => {
                  const bits = m.toString(2).padStart(vars, '0').split('');
                  return `
                    <tr>
                      <td>${m}</td>
                      ${bits.map((b) => `<td>${b}</td>`).join('')}
                      <td><strong>${values[m]}</strong></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('.kmap-cell-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = Number(btn.dataset.m);
        values[m] = values[m] === 0 ? 1 : values[m] === 1 ? 'X' : 0;
        render();
      });
    });

    container.querySelectorAll('.var-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        vars = Number(btn.dataset.vars);
        values = new Array(16).fill(0);
        if (vars === 2) values[1] = values[2] = 1;
        if (vars === 3) [3, 5, 6, 7].forEach((i) => (values[i] = 1));
        if (vars === 4) [0, 1, 2, 5, 8, 9, 10].forEach((i) => (values[i] = 1));
        render();
      });
    });

    container.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[btn.dataset.preset];
        vars = p.vars;
        values = new Array(16).fill(0);
        p.ones.forEach((m) => (values[m] = 1));
        p.x.forEach((m) => (values[m] = 'X'));
        render();
      });
    });
  }

  render();
}

/* ================= 2. VERILOG & RTL ARENA ================= */

export const VERILOG_CHALLENGES = [
  {
    id: 'mux2to1',
    title: '2:1 Combinational Multiplexer',
    difficulty: 'Beginner',
    prompt: 'Implement `y = sel ? b : a;` using `assign` in Verilog.',
    starter: `module mux2to1(\n  input a,\n  input b,\n  input sel,\n  output y\n);\n  // Write your RTL below\n  assign y = sel ? b : a;\nendmodule`,
    solution: `assign y = sel ? b : a;`,
    vectors: [
      { a: 0, b: 1, sel: 0, expected: { y: 0 } },
      { a: 0, b: 1, sel: 1, expected: { y: 1 } },
      { a: 1, b: 0, sel: 0, expected: { y: 1 } },
      { a: 1, b: 0, sel: 1, expected: { y: 0 } }
    ]
  },
  {
    id: 'full_adder',
    title: '1-Bit Full Adder',
    difficulty: 'Beginner',
    prompt: 'Compute `sum = a ^ b ^ cin` and `cout = (a & b) | (b & cin) | (a & cin)`.',
    starter: `module full_adder(\n  input a,\n  input b,\n  input cin,\n  output sum,\n  output cout\n);\n  assign sum  = a ^ b ^ cin;\n  assign cout = (a & b) | (b & cin) | (a & cin);\nendmodule`,
    solution: `assign sum = a ^ b ^ cin;\nassign cout = (a & b) | (b & cin) | (a & cin);`,
    vectors: [
      { a: 0, b: 0, cin: 0, expected: { sum: 0, cout: 0 } },
      { a: 0, b: 1, cin: 0, expected: { sum: 1, cout: 0 } },
      { a: 1, b: 1, cin: 0, expected: { sum: 0, cout: 1 } },
      { a: 1, b: 1, cin: 1, expected: { sum: 1, cout: 1 } }
    ]
  },
  {
    id: 'dff_reset',
    title: 'D Flip-Flop with Synchronous Reset',
    difficulty: 'Intermediate',
    prompt: 'On `posedge clk`, if `rst` is high set `q <= 0`, else `q <= d`.',
    starter: `module dff_sync(\n  input clk,\n  input rst,\n  input d,\n  output reg q\n);\n  always @(posedge clk) begin\n    if (rst)\n      q <= 1'b0;\n    else\n      q <= d;\n  end\nendmodule`,
    solution: `always @(posedge clk) begin\n  if (rst) q <= 1'b0;\n  else q <= d;\nend`,
    sequential: true,
    vectors: [
      { clk: 1, rst: 1, d: 1, expected: { q: 0 } },
      { clk: 1, rst: 0, d: 1, expected: { q: 1 } },
      { clk: 1, rst: 0, d: 0, expected: { q: 0 } },
      { clk: 1, rst: 1, d: 1, expected: { q: 0 } }
    ]
  }
];

function evalVerilogExpr(expr, env) {
  let clean = expr
    .replace(/\b\d+'b([01]+)\b/gi, (_, bits) => String(parseInt(bits, 2)))
    .replace(/\b\d+'h([0-9a-f]+)\b/gi, (_, hex) => String(parseInt(hex, 16)))
    .replace(/\b\d+'d(\d+)\b/gi, '$1')
    .trim();

  if (!/^[a-zA-Z0-9_()\s&|^~?:+\-*/<>!]+$/.test(clean)) {
    throw new Error(`Unsupported syntax in expression: ${expr}`);
  }
  const keys = Object.keys(env);
  const vals = keys.map((k) => env[k]);
  const fn = new Function(...keys, `return (${clean}) ? 1 : 0;`);
  return Number(fn(...vals));
}

export function evaluateVerilogChallenge(id, code) {
  const ch = VERILOG_CHALLENGES.find((c) => c.id === id);
  if (!ch) return { passed: false, results: [], waveform: '', error: 'Unknown challenge.' };

  if (!/module\s+\w+/i.test(code) || !/endmodule/i.test(code)) {
    return { passed: false, results: [], waveform: '', error: 'Missing module ... endmodule wrapper.' };
  }

  const results = [];
  const state = { q: 0 };

  try {
    if (!ch.sequential) {
      // Parse `assign lhs = rhs;`
      const assigns = [...code.matchAll(/assign\s+([a-zA-Z_]\w*)\s*=\s*([^;]+);/g)];
      if (assigns.length === 0) {
        return { passed: false, results: [], waveform: '', error: 'Expected continuous `assign <out> = <expr>;` statements.' };
      }

      for (const vec of ch.vectors) {
        const env = { ...vec };
        delete env.expected;
        const actual = {};
        for (const [, lhs, rhs] of assigns) {
          actual[lhs] = evalVerilogExpr(rhs, { ...env, ...actual });
        }
        const ok = Object.entries(ch.vectors[0].expected).every(
          ([k]) => actual[k] === vec.expected[k]
        );
        results.push({ vec, actual, ok });
      }
    } else {
      // Sequential synchronous DFF evaluator for `always @(posedge clk)`
      if (!/always\s*@\s*\(\s*posedge\s+clk\s*\)/i.test(code)) {
        return { passed: false, results: [], waveform: '', error: 'Expected `always @(posedge clk)` block.' };
      }
      const ifMatch = code.match(/if\s*\(\s*([^)]+)\s*\)\s*([a-zA-Z_]\w*)\s*<=\s*([^;]+);\s*else\s*([a-zA-Z_]\w*)\s*<=\s*([^;]+);/i);
      if (!ifMatch) {
        return { passed: false, results: [], waveform: '', error: 'Expected `if (cond) q <= ...; else q <= ...;` inside always block.' };
      }
      const [, condExpr, lhs1, expr1, lhs2, expr2] = ifMatch;
      for (const vec of ch.vectors) {
        const env = { ...vec, ...state };
        delete env.expected;
        if (evalVerilogExpr(condExpr, env)) {
          state[lhs1] = evalVerilogExpr(expr1, env);
        } else {
          state[lhs2] = evalVerilogExpr(expr2, env);
        }
        const actual = { q: state.q };
        const ok = actual.q === vec.expected.q;
        results.push({ vec, actual, ok });
      }
    }
  } catch (err) {
    return { passed: false, results: [], waveform: '', error: err.message };
  }

  const passed = results.every((r) => r.ok);
  const sigNames = Object.keys(ch.vectors[0]).filter((k) => k !== 'expected');
  const outNames = Object.keys(ch.vectors[0].expected);

  const lines = [];
  for (const s of sigNames) {
    lines.push(`${s.padEnd(6)}: ${results.map((r) => (r.vec[s] ? '‾‾' : '__')).join('|')}`);
  }
  for (const o of outNames) {
    lines.push(`${o.padEnd(6)}: ${results.map((r) => (r.actual[o] ? '‾‾' : '__')).join('|')}  (actual)`);
    lines.push(`${(o + '*').padEnd(6)}: ${results.map((r) => (r.vec.expected[o] ? '‾‾' : '__')).join('|')}  (expected)`);
  }

  return { passed, results, waveform: lines.join('\n'), error: null };
}

export function renderVerilogLab(container) {
  let activeId = VERILOG_CHALLENGES[0].id;
  const codeMap = Object.fromEntries(VERILOG_CHALLENGES.map((c) => [c.id, c.starter]));
  let lastRun = null;

  function render() {
    const ch = VERILOG_CHALLENGES.find((c) => c.id === activeId);

    container.innerHTML = `
      <div class="section-header">
        <div>
          <span class="tag tag-green">RTL Sandbox · Instant Waveform Check</span>
          <h1 style="margin-top:0.5rem;">Verilog & Digital RTL Practice Arena</h1>
          <p class="muted">Write synthesizable Verilog modules and verify them against built-in testbench vectors.</p>
        </div>
      </div>

      <div class="tabs">
        ${VERILOG_CHALLENGES.map(
          (c) =>
            `<button type="button" class="tab-btn ${c.id === activeId ? 'active' : ''}" data-chid="${c.id}">${c.title} (${c.difficulty})</button>`
        ).join('')}
      </div>

      <div class="grid-cards" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));">
        <div class="card">
          <h3>${ch.title}</h3>
          <p class="muted" style="margin:0.4rem 0 0.85rem;">${ch.prompt}</p>
          <textarea id="verilogEditor" class="code-editor">${codeMap[activeId]}</textarea>
          <div class="btn-row" style="margin-top:0.85rem;">
            <button type="button" class="btn btn-primary" id="runTbBtn">▶ Run Testbench</button>
            <button type="button" class="btn" id="resetRtlBtn">Reset Code</button>
          </div>
        </div>

        <div class="card">
          <h3>Simulation & Timing Output</h3>
          ${
            !lastRun
              ? `<p class="muted" style="margin-top:0.75rem;">Click <strong>Run Testbench</strong> to simulate your RTL design and inspect the digital timing diagram.</p>`
              : lastRun.error
              ? `<div class="solution-box" style="border-left-color:var(--danger);"><strong>Syntax / Elaboration Error:</strong> ${lastRun.error}</div>`
              : `
                <div style="margin:0.65rem 0;">
                  <span class="tag ${lastRun.passed ? 'tag-green' : 'tag-amber'}">
                    ${lastRun.passed ? 'ALL TEST VECTORS PASSED ✓' : 'SOME VECTORS FAILED ✗'}
                  </span>
                </div>
                <pre class="waveform-pre">${lastRun.waveform}</pre>
                <table class="data-table" style="margin-top:0.85rem;">
                  <thead><tr><th>#</th><th>Inputs</th><th>Expected</th><th>Actual</th><th>Status</th></tr></thead>
                  <tbody>
                    ${lastRun.results
                      .map((r, i) => {
                        const inputs = Object.entries(r.vec)
                          .filter(([k]) => k !== 'expected')
                          .map(([k, v]) => `${k}=${v}`)
                          .join(', ');
                        const exp = Object.entries(r.vec.expected)
                          .map(([k, v]) => `${k}=${v}`)
                          .join(', ');
                        const act = Object.entries(r.actual)
                          .map(([k, v]) => `${k}=${v}`)
                          .join(', ');
                        return `<tr><td>${i + 1}</td><td>${inputs}</td><td>${exp}</td><td>${act}</td><td>${r.ok ? 'PASS' : 'FAIL'}</td></tr>`;
                      })
                      .join('')}
                  </tbody>
                </table>
              `
          }
        </div>
      </div>
    `;

    container.querySelectorAll('.tab-btn[data-chid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.chid;
        lastRun = null;
        render();
      });
    });

    const editor = document.getElementById('verilogEditor');
    editor?.addEventListener('input', () => {
      codeMap[activeId] = editor.value;
    });

    document.getElementById('runTbBtn')?.addEventListener('click', () => {
      codeMap[activeId] = editor.value;
      lastRun = evaluateVerilogChallenge(activeId, codeMap[activeId]);
      render();
    });

    document.getElementById('resetRtlBtn')?.addEventListener('click', () => {
      codeMap[activeId] = ch.starter;
      lastRun = null;
      render();
    });
  }

  render();
}

/* ================= 3. ENGINEERING TOOLS HUB ================= */

export function renderToolsView(container) {
  let courses = [
    { name: 'Data Structures', credits: 4, grade: 9 },
    { name: 'Operating Systems', credits: 4, grade: 10 },
    { name: 'Discrete Mathematics', credits: 3, grade: 8 },
    { name: 'Digital Logic Lab', credits: 2, grade: 10 }
  ];

  function floatToIeee754(num) {
    const buf = new ArrayBuffer(4);
    const view = new DataView(buf);
    view.setFloat32(0, num, false);
    const bits = view.getUint32(0, false).toString(2).padStart(32, '0');
    const hex = view.getUint32(0, false).toString(16).toUpperCase().padStart(8, '0');
    return {
      sign: bits[0],
      exponent: bits.slice(1, 9),
      mantissa: bits.slice(9),
      hex: `0x${hex}`
    };
  }

  function render() {
    const totalCredits = courses.reduce((s, c) => s + Number(c.credits || 0), 0);
    const weighted = courses.reduce((s, c) => s + Number(c.credits || 0) * Number(c.grade || 0), 0);
    const sgpa = totalCredits > 0 ? (weighted / totalCredits).toFixed(2) : '0.00';

    container.innerHTML = `
      <div class="section-header">
        <div>
          <span class="tag tag-green">Student Utilities · 100% Free</span>
          <h1 style="margin-top:0.5rem;">Engineering Calculators & Converters</h1>
          <p class="muted">Fast, offline-capable tools for B.Tech / GATE students: SGPA planner, attendance tracker, and IEEE-754 float converter.</p>
        </div>
      </div>

      <div class="grid-cards">
        <div class="card">
          <h3>SGPA / GPA Calculator</h3>
          <div style="margin-top:0.65rem;">
            ${courses
              .map(
                (c, i) => `
                <div style="display:grid; grid-template-columns: 1.5fr 0.7fr 0.7fr auto; gap:0.4rem; margin-bottom:0.45rem;">
                  <input class="input c-name" data-idx="${i}" value="${c.name}" />
                  <input class="input c-cred" data-idx="${i}" type="number" min="1" max="10" value="${c.credits}" title="Credits" />
                  <input class="input c-grad" data-idx="${i}" type="number" min="0" max="10" value="${c.grade}" title="Grade Point (0-10)" />
                  <button type="button" class="btn c-del" data-idx="${i}" style="padding:0.35rem 0.55rem;">×</button>
                </div>
              `
              )
              .join('')}
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.75rem;">
            <button type="button" class="btn" id="addCourseBtn">+ Add Course</button>
            <div><strong>SGPA:</strong> <span style="font-size:1.35rem; color:var(--accent); font-weight:700;">${sgpa}</span></div>
          </div>
        </div>

        <div class="card">
          <h3>Attendance Bunk / Recovery Planner</h3>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.6rem; margin-top:0.75rem;">
            <div>
              <label class="muted" style="font-size:0.8rem;">Classes Attended</label>
              <input id="attPresent" class="input" type="number" value="38" min="0" style="width:100%;" />
            </div>
            <div>
              <label class="muted" style="font-size:0.8rem;">Total Classes Held</label>
              <input id="attTotal" class="input" type="number" value="50" min="1" style="width:100%;" />
            </div>
          </div>
          <div style="margin-top:0.6rem;">
            <label class="muted" style="font-size:0.8rem;">Required Target (%)</label>
            <input id="attTarget" class="input" type="number" value="75" min="1" max="100" style="width:100%;" />
          </div>
          <div id="attOutput" class="solution-box" style="margin-top:0.85rem;"></div>
        </div>

        <div class="card">
          <h3>Number Base & IEEE-754 Float32 Converter</h3>
          <div style="margin-top:0.75rem;">
            <label class="muted" style="font-size:0.8rem;">Decimal Number (Integer or Float)</label>
            <input id="convInput" class="input" type="number" step="any" value="-13.625" style="width:100%;" />
          </div>
          <div id="convOutput" class="solution-box" style="margin-top:0.85rem; font-family:var(--font-mono); font-size:0.85rem;"></div>
        </div>
      </div>
    `;

    bindEvents();
    updateAttendance();
    updateConverter();
  }

  function updateAttendance() {
    const p = Number(document.getElementById('attPresent')?.value || 0);
    const t = Math.max(1, Number(document.getElementById('attTotal')?.value || 1));
    const req = Math.min(99, Math.max(1, Number(document.getElementById('attTarget')?.value || 75))) / 100;
    const out = document.getElementById('attOutput');
    if (!out) return;

    const currentPct = ((p / t) * 100).toFixed(2);
    if (p / t >= req) {
      const canBunk = Math.floor(p / req - t);
      out.innerHTML = `<strong>Current: ${currentPct}%</strong><br />Safe! You can skip <strong>${Math.max(0, canBunk)}</strong> consecutive class(es) and still stay ≥ ${(req * 100).toFixed(0)}%.`;
    } else {
      const need = Math.ceil((req * t - p) / (1 - req));
      out.innerHTML = `<strong>Current: ${currentPct}%</strong><br />Shortage! Attend the next <strong>${Math.max(1, need)}</strong> consecutive class(es) to reach ${(req * 100).toFixed(0)}%.`;
    }
  }

  function updateConverter() {
    const val = Number(document.getElementById('convInput')?.value ?? 0);
    const out = document.getElementById('convOutput');
    if (!out) return;
    if (!Number.isFinite(val)) {
      out.textContent = 'Enter a valid finite number.';
      return;
    }
    const ieee = floatToIeee754(val);
    const intPart = Math.trunc(val);
    out.innerHTML = `
      <div><strong>Int Bin:</strong> ${(intPart >>> 0).toString(2)} (32-bit unsigned)</div>
      <div><strong>Int Hex:</strong> 0x${(intPart >>> 0).toString(16).toUpperCase()} | <strong>Oct:</strong> ${intPart.toString(8)}</div>
      <hr style="border-color:var(--border); margin:0.45rem 0;" />
      <div><strong>IEEE-754 (32-bit):</strong> ${ieee.hex}</div>
      <div>S: ${ieee.sign} | Exp: ${ieee.exponent}</div>
      <div>Mantissa: ${ieee.mantissa}</div>
    `;
  }

  function bindEvents() {
    document.getElementById('addCourseBtn')?.addEventListener('click', () => {
      courses.push({ name: `Course ${courses.length + 1}`, credits: 3, grade: 9 });
      render();
    });
    container.querySelectorAll('.c-del').forEach((btn) => {
      btn.addEventListener('click', () => {
        courses.splice(Number(btn.dataset.idx), 1);
        render();
      });
    });
    container.querySelectorAll('.c-cred, .c-grad, .c-name').forEach((inp) => {
      inp.addEventListener('change', () => {
        const idx = Number(inp.dataset.idx);
        if (inp.classList.contains('c-name')) courses[idx].name = inp.value;
        if (inp.classList.contains('c-cred')) courses[idx].credits = Number(inp.value);
        if (inp.classList.contains('c-grad')) courses[idx].grade = Number(inp.value);
        render();
      });
    });

    ['attPresent', 'attTotal', 'attTarget'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateAttendance);
    });
    document.getElementById('convInput')?.addEventListener('input', updateConverter);
  }

  render();
}

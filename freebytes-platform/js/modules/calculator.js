/**
 * Floating Draggable GATE Scientific Calculator
 * Zero dependencies, supports trig (DEG/RAD), log, ln, powers, roots, factorial, constants.
 */

export function initCalculator() {
  const modal = document.getElementById('calcModal');
  const handle = document.getElementById('calcDragHandle');
  const closeBtn = document.getElementById('closeCalcBtn');
  const display = document.getElementById('calcDisplay');
  const exprEl = document.getElementById('calcExpr');
  const grid = document.getElementById('calcButtons');

  if (!modal || !grid) return;

  let currentInput = '0';
  let pendingValue = null;
  let pendingOp = null;
  let freshEntry = true;
  let degreeMode = true;

  const buttons = [
    { label: 'DEG', action: 'mode', cls: 'op', id: 'calcModeBtn' },
    { label: 'C', action: 'clear', cls: 'op' },
    { label: '⌫', action: 'back', cls: 'op' },
    { label: 'π', action: 'const', val: Math.PI, cls: 'op' },
    { label: 'e', action: 'const', val: Math.E, cls: 'op' },

    { label: 'sin', action: 'unary', fn: 'sin', cls: 'op' },
    { label: 'cos', action: 'unary', fn: 'cos', cls: 'op' },
    { label: 'tan', action: 'unary', fn: 'tan', cls: 'op' },
    { label: 'ln', action: 'unary', fn: 'ln', cls: 'op' },
    { label: 'log₁₀', action: 'unary', fn: 'log10', cls: 'op' },

    { label: 'x²', action: 'unary', fn: 'sq', cls: 'op' },
    { label: '√x', action: 'unary', fn: 'sqrt', cls: 'op' },
    { label: '1/x', action: 'unary', fn: 'inv', cls: 'op' },
    { label: 'n!', action: 'unary', fn: 'fact', cls: 'op' },
    { label: 'x^y', action: 'binary', op: '^', cls: 'op' },

    { label: '7', action: 'digit', val: '7' },
    { label: '8', action: 'digit', val: '8' },
    { label: '9', action: 'digit', val: '9' },
    { label: '÷', action: 'binary', op: '/', cls: 'op' },
    { label: '±', action: 'unary', fn: 'neg', cls: 'op' },

    { label: '4', action: 'digit', val: '4' },
    { label: '5', action: 'digit', val: '5' },
    { label: '6', action: 'digit', val: '6' },
    { label: '×', action: 'binary', op: '*', cls: 'op' },
    { label: '2^x', action: 'unary', fn: 'pow2', cls: 'op' },

    { label: '1', action: 'digit', val: '1' },
    { label: '2', action: 'digit', val: '2' },
    { label: '3', action: 'digit', val: '3' },
    { label: '-', action: 'binary', op: '-', cls: 'op' },
    { label: 'e^x', action: 'unary', fn: 'exp', cls: 'op' },

    { label: '0', action: 'digit', val: '0' },
    { label: '.', action: 'dot' },
    { label: 'log₂', action: 'unary', fn: 'log2', cls: 'op' },
    { label: '+', action: 'binary', op: '+', cls: 'op' },
    { label: '=', action: 'equals', cls: 'eq' }
  ];

  function formatNum(num) {
    if (!Number.isFinite(num)) return 'Error';
    const rounded = Math.abs(num) < 1e-12 ? 0 : Number(num.toPrecision(10));
    return String(rounded);
  }

  function factorial(n) {
    if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  }

  function updateDisplay(exprText = '') {
    display.value = currentInput;
    if (exprText !== null) {
      exprEl.textContent = exprText;
    }
  }

  function applyBinary(a, b, op) {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b === 0 ? NaN : a / b;
      case '^': return Math.pow(a, b);
      default: return b;
    }
  }

  function applyUnary(fn, val) {
    const rad = degreeMode ? (val * Math.PI) / 180 : val;
    switch (fn) {
      case 'sin': return Math.sin(rad);
      case 'cos': return Math.cos(rad);
      case 'tan': return Math.tan(rad);
      case 'ln': return val > 0 ? Math.log(val) : NaN;
      case 'log10': return val > 0 ? Math.log10(val) : NaN;
      case 'log2': return val > 0 ? Math.log2(val) : NaN;
      case 'sq': return val * val;
      case 'sqrt': return val >= 0 ? Math.sqrt(val) : NaN;
      case 'inv': return val === 0 ? NaN : 1 / val;
      case 'fact': return factorial(val);
      case 'neg': return -val;
      case 'pow2': return Math.pow(2, val);
      case 'exp': return Math.exp(val);
      default: return val;
    }
  }

  grid.innerHTML = '';
  for (const b of buttons) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = `calc-key ${b.cls || ''}`;
    el.textContent = b.label;
    if (b.id) el.id = b.id;

    el.addEventListener('click', () => {
      if (b.action === 'mode') {
        degreeMode = !degreeMode;
        el.textContent = degreeMode ? 'DEG' : 'RAD';
        return;
      }
      if (b.action === 'clear') {
        currentInput = '0';
        pendingValue = null;
        pendingOp = null;
        freshEntry = true;
        updateDisplay('');
        return;
      }
      if (b.action === 'back') {
        if (freshEntry || currentInput === 'Error') {
          currentInput = '0';
        } else {
          currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
        }
        updateDisplay(null);
        return;
      }
      if (b.action === 'digit') {
        if (freshEntry || currentInput === '0' || currentInput === 'Error') {
          currentInput = b.val;
          freshEntry = false;
        } else {
          currentInput += b.val;
        }
        updateDisplay(null);
        return;
      }
      if (b.action === 'dot') {
        if (freshEntry || currentInput === 'Error') {
          currentInput = '0.';
          freshEntry = false;
        } else if (!currentInput.includes('.')) {
          currentInput += '.';
        }
        updateDisplay(null);
        return;
      }
      if (b.action === 'const') {
        currentInput = formatNum(b.val);
        freshEntry = true;
        updateDisplay(null);
        return;
      }
      if (b.action === 'unary') {
        const val = parseFloat(currentInput);
        const out = applyUnary(b.fn, val);
        currentInput = formatNum(out);
        freshEntry = true;
        updateDisplay(`${b.label}(${val})`);
        return;
      }
      if (b.action === 'binary') {
        const cur = parseFloat(currentInput);
        if (pendingValue !== null && pendingOp && !freshEntry) {
          pendingValue = applyBinary(pendingValue, cur, pendingOp);
          currentInput = formatNum(pendingValue);
        } else {
          pendingValue = cur;
        }
        pendingOp = b.op;
        freshEntry = true;
        updateDisplay(`${formatNum(pendingValue)} ${b.op}`);
        return;
      }
      if (b.action === 'equals') {
        if (pendingValue !== null && pendingOp) {
          const rhs = parseFloat(currentInput);
          const result = applyBinary(pendingValue, rhs, pendingOp);
          updateDisplay(`${formatNum(pendingValue)} ${pendingOp} ${rhs} =`);
          currentInput = formatNum(result);
          pendingValue = null;
          pendingOp = null;
          freshEntry = true;
        }
      }
    });

    grid.appendChild(el);
  }

  closeBtn?.addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  // Simple drag support on desktop
  if (handle) {
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    handle.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      dragging = true;
      const rect = modal.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      modal.style.right = 'auto';
      modal.style.left = `${rect.left}px`;
      modal.style.top = `${rect.top}px`;
    });

    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const x = Math.max(8, Math.min(window.innerWidth - 330, e.clientX - offsetX));
      const y = Math.max(8, Math.min(window.innerHeight - 120, e.clientY - offsetY));
      modal.style.left = `${x}px`;
      modal.style.top = `${y}px`;
    });

    window.addEventListener('mouseup', () => {
      dragging = false;
    });
  }
}

export function openCalculator() {
  const modal = document.getElementById('calcModal');
  if (modal) {
    modal.classList.remove('hidden');
  }
}

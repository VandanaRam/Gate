import React, { useState } from 'react';
import { X, GripHorizontal } from 'lucide-react';

/**
 * Floating GATE Virtual Scientific Calculator (TCS iON style)
 * Supports DEG/RAD, trig, ln, log10, log2, x^2, sqrt, 1/x, n!, x^y, e^x, 2^x, pi, e.
 */
export default function CalculatorModal({ open, onClose }) {
  const [display, setDisplay] = useState('0');
  const [expr, setExpr] = useState('');
  const [pendingVal, setPendingVal] = useState(null);
  const [pendingOp, setPendingOp] = useState(null);
  const [fresh, setFresh] = useState(true);
  const [deg, setDeg] = useState(true);
  const [pos, setPos] = useState({ x: null, y: 84 });

  if (!open) return null;

  const fmt = (n) => {
    if (!Number.isFinite(n)) return 'Error';
    const v = Math.abs(n) < 1e-12 ? 0 : Number(n.toPrecision(10));
    return String(v);
  };

  const fact = (n) => {
    if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  };

  const applyBinary = (a, b, op) => {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return b === 0 ? NaN : a / b;
    if (op === '^') return Math.pow(a, b);
    return b;
  };

  const applyUnary = (fn, v) => {
    const rad = deg ? (v * Math.PI) / 180 : v;
    switch (fn) {
      case 'sin': return Math.sin(rad);
      case 'cos': return Math.cos(rad);
      case 'tan': return Math.tan(rad);
      case 'ln': return v > 0 ? Math.log(v) : NaN;
      case 'log10': return v > 0 ? Math.log10(v) : NaN;
      case 'log2': return v > 0 ? Math.log2(v) : NaN;
      case 'sq': return v * v;
      case 'sqrt': return v >= 0 ? Math.sqrt(v) : NaN;
      case 'inv': return v === 0 ? NaN : 1 / v;
      case 'fact': return fact(v);
      case 'neg': return -v;
      case 'pow2': return Math.pow(2, v);
      case 'exp': return Math.exp(v);
      default: return v;
    }
  };

  const pressDigit = (d) => {
    if (fresh || display === '0' || display === 'Error') {
      setDisplay(d);
      setFresh(false);
    } else {
      setDisplay(display + d);
    }
  };

  const pressDot = () => {
    if (fresh || display === 'Error') {
      setDisplay('0.');
      setFresh(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const pressBinary = (op) => {
    const cur = parseFloat(display);
    let nextPending = cur;
    if (pendingVal !== null && pendingOp && !fresh) {
      nextPending = applyBinary(pendingVal, cur, pendingOp);
      setDisplay(fmt(nextPending));
    }
    setPendingVal(nextPending);
    setPendingOp(op);
    setFresh(true);
    setExpr(`${fmt(nextPending)} ${op}`);
  };

  const pressEquals = () => {
    if (pendingVal !== null && pendingOp) {
      const rhs = parseFloat(display);
      const res = applyBinary(pendingVal, rhs, pendingOp);
      setExpr(`${fmt(pendingVal)} ${pendingOp} ${rhs} =`);
      setDisplay(fmt(res));
      setPendingVal(null);
      setPendingOp(null);
      setFresh(true);
    }
  };

  const pressUnary = (fn, label) => {
    const val = parseFloat(display);
    const out = applyUnary(fn, val);
    setExpr(`${label}(${val})`);
    setDisplay(fmt(out));
    setFresh(true);
  };

  const startDrag = (e) => {
    const modal = e.currentTarget.parentElement;
    const rect = modal.getBoundingClientRect();
    const ox = e.clientX - rect.left;
    const oy = e.clientY - rect.top;

    const onMove = (ev) => {
      const nx = Math.max(8, Math.min(window.innerWidth - 330, ev.clientX - ox));
      const ny = Math.max(8, Math.min(window.innerHeight - 120, ev.clientY - oy));
      setPos({ x: nx, y: ny });
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const stylePos =
    pos.x === null ? { right: 20, top: pos.y } : { left: pos.x, top: pos.y };

  const btnCls =
    'rounded-md border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-100 py-1.5 text-xs font-medium transition';
  const opCls =
    'rounded-md border border-slate-700 bg-slate-900 hover:bg-slate-800 text-sky-400 py-1.5 text-xs font-semibold transition';

  return (
    <div
      style={stylePos}
      className="fixed z-50 w-80 rounded-xl border border-slate-700 bg-slate-950 shadow-2xl overflow-hidden"
    >
      <div
        onMouseDown={startDrag}
        className="flex items-center justify-between bg-slate-900 px-3 py-2 border-b border-slate-800 cursor-move select-none"
      >
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
          <GripHorizontal className="w-4 h-4 text-slate-400" />
          GATE Virtual Calculator
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-white p-0.5 rounded"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-2.5 mb-2.5">
          <div className="text-[11px] text-slate-400 text-right min-h-[16px] font-mono">
            {expr}
          </div>
          <input
            type="text"
            readOnly
            value={display}
            className="w-full bg-transparent text-right text-xl font-bold font-mono text-white outline-none"
          />
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          <button type="button" className={opCls} onClick={() => setDeg(!deg)}>
            {deg ? 'DEG' : 'RAD'}
          </button>
          <button
            type="button"
            className={opCls}
            onClick={() => {
              setDisplay('0');
              setExpr('');
              setPendingVal(null);
              setPendingOp(null);
              setFresh(true);
            }}
          >
            C
          </button>
          <button
            type="button"
            className={opCls}
            onClick={() =>
              setDisplay((d) => (fresh || d.length <= 1 ? '0' : d.slice(0, -1)))
            }
          >
            ⌫
          </button>
          <button
            type="button"
            className={opCls}
            onClick={() => {
              setDisplay(fmt(Math.PI));
              setFresh(true);
            }}
          >
            π
          </button>
          <button
            type="button"
            className={opCls}
            onClick={() => {
              setDisplay(fmt(Math.E));
              setFresh(true);
            }}
          >
            e
          </button>

          <button type="button" className={opCls} onClick={() => pressUnary('sin', 'sin')}>sin</button>
          <button type="button" className={opCls} onClick={() => pressUnary('cos', 'cos')}>cos</button>
          <button type="button" className={opCls} onClick={() => pressUnary('tan', 'tan')}>tan</button>
          <button type="button" className={opCls} onClick={() => pressUnary('ln', 'ln')}>ln</button>
          <button type="button" className={opCls} onClick={() => pressUnary('log10', 'log10')}>log₁₀</button>

          <button type="button" className={opCls} onClick={() => pressUnary('sq', 'sq')}>x²</button>
          <button type="button" className={opCls} onClick={() => pressUnary('sqrt', 'sqrt')}>√x</button>
          <button type="button" className={opCls} onClick={() => pressUnary('inv', '1/x')}>1/x</button>
          <button type="button" className={opCls} onClick={() => pressUnary('fact', 'fact')}>n!</button>
          <button type="button" className={opCls} onClick={() => pressBinary('^')}>x^y</button>

          {['7', '8', '9'].map((d) => (
            <button key={d} type="button" className={btnCls} onClick={() => pressDigit(d)}>{d}</button>
          ))}
          <button type="button" className={opCls} onClick={() => pressBinary('/')}>÷</button>
          <button type="button" className={opCls} onClick={() => pressUnary('neg', '±')}>±</button>

          {['4', '5', '6'].map((d) => (
            <button key={d} type="button" className={btnCls} onClick={() => pressDigit(d)}>{d}</button>
          ))}
          <button type="button" className={opCls} onClick={() => pressBinary('*')}>×</button>
          <button type="button" className={opCls} onClick={() => pressUnary('pow2', '2^x')}>2^x</button>

          {['1', '2', '3'].map((d) => (
            <button key={d} type="button" className={btnCls} onClick={() => pressDigit(d)}>{d}</button>
          ))}
          <button type="button" className={opCls} onClick={() => pressBinary('-')}>-</button>
          <button type="button" className={opCls} onClick={() => pressUnary('exp', 'e^x')}>e^x</button>

          <button type="button" className={btnCls} onClick={() => pressDigit('0')}>0</button>
          <button type="button" className={btnCls} onClick={pressDot}>.</button>
          <button type="button" className={opCls} onClick={() => pressUnary('log2', 'log2')}>log₂</button>
          <button type="button" className={opCls} onClick={() => pressBinary('+')}>+</button>
          <button
            type="button"
            onClick={pressEquals}
            className="rounded-md bg-sky-600 hover:bg-sky-500 text-white py-1.5 text-xs font-bold transition"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}

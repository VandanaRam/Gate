import React, { useState, useEffect, useRef } from 'react';
import {
  Calculator,
  Bookmark,
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  RotateCcw,
} from 'lucide-react';
import { GATE_SUBJECTS } from '../data/syllabus';
import { SAMPLE_QUESTIONS, buildFullGateMockPaper } from '../data/questions';

function isAnswered(q, val) {
  if (val === null || val === undefined) return false;
  if (q.type === 'MSQ') return Array.isArray(val) && val.length > 0;
  if (q.type === 'NAT') return String(val).trim() !== '';
  return typeof val === 'number';
}

export function gradeGateQuestion(q, val) {
  if (!isAnswered(q, val)) {
    return { status: 'unattempted', delta: 0 };
  }
  if (q.type === 'MCQ') {
    if (val === q.answer) return { status: 'correct', delta: q.marks };
    return { status: 'wrong', delta: q.marks === 1 ? -(1 / 3) : -(2 / 3) };
  }
  if (q.type === 'MSQ') {
    const exp = [...q.answer].sort((a, b) => a - b);
    const act = [...val].sort((a, b) => a - b);
    const ok = exp.length === act.length && exp.every((v, i) => v === act[i]);
    return { status: ok ? 'correct' : 'wrong', delta: ok ? q.marks : 0 };
  }
  const num = Number(val);
  if (Number.isNaN(num)) return { status: 'wrong', delta: 0 };
  const [lo, hi] = q.range || [q.answer, q.answer];
  const ok = num >= lo - 1e-6 && num <= hi + 1e-6;
  return { status: ok ? 'correct' : 'wrong', delta: ok ? q.marks : 0 };
}

function formatTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function MockEngine({
  initialSubjectFilter,
  bookmarks,
  onToggleBookmark,
  onOpenCalculator,
  onFinishTest,
}) {
  const [mode, setMode] = useState(null); // null | 'topic' | 'full'
  const [subjectFilter, setSubjectFilter] = useState(initialSubjectFilter || 'ALL');
  const [questions, setQuestions] = useState([]);
  const [curIdx, setCurIdx] = useState(0);
  const [responses, setResponses] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [timeSpent, setTimeSpent] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [instantReveal, setInstantReveal] = useState({});
  const lastSwitchRef = useRef(Date.now());

  useEffect(() => {
    if (initialSubjectFilter) {
      setSubjectFilter(initialSubjectFilter);
    }
  }, [initialSubjectFilter]);

  // Countdown timer for Full-Length Timed Mock Test (180 mins)
  useEffect(() => {
    if (mode !== 'full') return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [mode, questions.length]);

  const startSession = (selectedMode) => {
    const qs =
      selectedMode === 'full'
        ? buildFullGateMockPaper()
        : SAMPLE_QUESTIONS.filter(
            (q) => subjectFilter === 'ALL' || q.subjectId === subjectFilter
          );

    if (qs.length === 0) return;

    setQuestions(qs);
    setCurIdx(0);
    setResponses(new Array(qs.length).fill(null));
    setStatuses(qs.map((_, i) => (i === 0 ? 'not-answered' : 'not-visited')));
    setTimeSpent(new Array(qs.length).fill(0));
    setInstantReveal({});
    setSecondsLeft(selectedMode === 'full' ? 180 * 60 : 0);
    lastSwitchRef.current = Date.now();
    setMode(selectedMode);
  };

  const recordTimeForCurrent = () => {
    const now = Date.now();
    const elapsedSec = Math.max(0, Math.round((now - lastSwitchRef.current) / 1000));
    lastSwitchRef.current = now;
    setTimeSpent((prev) => {
      const next = [...prev];
      next[curIdx] = (next[curIdx] || 0) + elapsedSec;
      return next;
    });
  };

  const syncStatus = (idx, markForReview) => {
    const q = questions[idx];
    const hasAns = isAnswered(q, responses[idx]);
    setStatuses((prev) => {
      const next = [...prev];
      if (markForReview) {
        next[idx] = hasAns ? 'answered-marked' : 'marked';
      } else {
        next[idx] = hasAns ? 'answered' : 'not-answered';
      }
      return next;
    });
  };

  const jumpTo = (nextIdx, markCurrent = false) => {
    recordTimeForCurrent();
    syncStatus(curIdx, markCurrent);
    setStatuses((prev) => {
      const next = [...prev];
      if (next[nextIdx] === 'not-visited') next[nextIdx] = 'not-answered';
      return next;
    });
    setCurIdx(nextIdx);
  };

  const handleSubmit = (auto = false) => {
    const now = Date.now();
    const extraSec = Math.max(0, Math.round((now - lastSwitchRef.current) / 1000));
    const finalTimes = timeSpent.map((t, i) => (i === curIdx ? t + extraSec : t));

    let netScore = 0;
    let maxMarks = 0;
    let positiveMarks = 0;
    let negativeMarks = 0;
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    const weakMap = {};
    const wrongItems = [];

    const breakdown = questions.map((q, i) => {
      maxMarks += q.marks;
      const g = gradeGateQuestion(q, responses[i]);
      netScore += g.delta;
      if (g.status === 'correct') {
        correct++;
        positiveMarks += g.delta;
      } else if (g.status === 'wrong') {
        wrong++;
        negativeMarks += Math.abs(g.delta);
        weakMap[q.subjectId] = (weakMap[q.subjectId] || 0) + 1;
        wrongItems.push(q);
      } else {
        unattempted++;
      }
      return {
        question: q,
        response: responses[i],
        grade: g,
        timeSec: finalTimes[i] || 0,
      };
    });

    const attempted = correct + wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    const report = {
      id: `test-${Date.now()}`,
      date: new Date().toISOString(),
      modeLabel: mode === 'full' ? 'Full-Length Timed Mock (180m)' : 'Topic-Wise Practice',
      autoSubmitted: auto,
      netScore,
      maxMarks,
      positiveMarks,
      negativeMarks,
      correct,
      wrong,
      unattempted,
      accuracy,
      weakSubjects: Object.entries(weakMap).map(([subjectId, count]) => ({
        subjectId,
        count,
      })),
      breakdown,
    };

    setMode(null);
    onFinishTest(report, wrongItems);
  };

  // Launcher screen when no test is active
  if (!mode) {
    const filteredCount = SAMPLE_QUESTIONS.filter(
      (q) => subjectFilter === 'ALL' || q.subjectId === subjectFilter
    ).length;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mode 1: Topic-Wise Practice */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400">
              Mode 1 · Instant Solution Reveal
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-3">
              Topic-Wise PYQ Practice
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Practice GATE MCQ, MSQ, and NAT questions filtered by subject with immediate step-by-step explanations and zero time pressure.
            </p>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Select Subject
              </label>
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="ALL">All Subjects ({SAMPLE_QUESTIONS.length} Questions)</option>
                {GATE_SUBJECTS.map((s) => {
                  const cnt = SAMPLE_QUESTIONS.filter((q) => q.subjectId === s.id).length;
                  return (
                    <option key={s.id} value={s.id} disabled={cnt === 0}>
                      {s.code} — {s.name} ({cnt})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <button
            type="button"
            disabled={filteredCount === 0}
            onClick={() => startSession('topic')}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-50 px-4 py-2.5 text-sm font-semibold text-white transition"
          >
            <Play className="w-4 h-4" />
            Start Topic-Wise Practice ({filteredCount} Qs)
          </button>
        </div>

        {/* Mode 2: Full-Length Timed Mock Test */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              Mode 2 · Official TCS iON Simulation
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-3">
              Full-Length Timed GATE Mock Test
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Strict <strong>180-minute</strong> countdown timer, <strong>65 questions</strong> (10 GA + 55 CS), <strong>100 marks</strong> total, official negative marking, and floating virtual scientific calculator.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              <li>• MCQ: -1/3 (1M) and -2/3 (2M) negative marking</li>
              <li>• MSQ &amp; NAT: Zero negative marking, on-screen numeric keypad</li>
              <li>• Auto-saves mistakes to your Mistake Notebook upon submission</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => startSession('full')}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white transition"
          >
            <Clock className="w-4 h-4" />
            Launch 180-Min Full Mock (65 Qs · 100 Marks)
          </button>
        </div>
      </div>
    );
  }

  const q = questions[curIdx];
  const resp = responses[curIdx];
  const isBookmarked = bookmarks.includes(q.id);
  const revealed = Boolean(instantReveal[q.id]);

  const palColor = (st, isCur) => {
    let base = 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
    if (st === 'answered') base = 'bg-emerald-600 text-white';
    else if (st === 'not-answered') base = 'bg-red-600 text-white';
    else if (st === 'marked') base = 'bg-purple-600 text-white';
    else if (st === 'answered-marked')
      base = 'bg-purple-600 text-white ring-2 ring-emerald-400';
    return `${base} ${isCur ? 'outline outline-2 outline-sky-400 outline-offset-1' : ''}`;
  };

  const natKeys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '-', '⌫', 'Clear'];

  return (
    <div className="space-y-4">
      {/* TCS iON style Top Exam Header */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded bg-sky-600 text-white text-xs font-bold">
            GATE CSE
          </span>
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              {mode === 'full' ? 'Full-Length Mock Test (100 Marks)' : 'Topic-Wise Practice Mode'}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {q.section ? `${q.section} · ` : ''}Question {curIdx + 1} of {questions.length}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={onOpenCalculator}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            <Calculator className="w-4 h-4 text-sky-500" />
            Virtual Calculator
          </button>

          {mode === 'full' && (
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
              <Clock className="w-4 h-4" />
              {formatTime(secondsLeft)}
            </div>
          )}

          <button
            type="button"
            onClick={() => handleSubmit(false)}
            className="rounded-lg bg-red-600 hover:bg-red-500 px-3.5 py-1.5 text-xs font-semibold text-white transition"
          >
            Submit Test
          </button>
        </div>
      </div>

      {/* Main Split: Question Area + Right TCS iON Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between min-h-[460px]">
          <div>
            {/* Question Metadata Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-slate-900 dark:text-white">
                  Q.{curIdx + 1}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300">
                  {q.type}
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                  +{q.marks} Mark{q.marks > 1 ? 's' : ''}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {q.type === 'MCQ'
                    ? `Negative: -${q.marks}/3`
                    : 'No Negative Marking'}
                </span>
                <span className="hidden sm:inline text-slate-400">· {q.year}</span>
              </div>

              <button
                type="button"
                onClick={() => onToggleBookmark(q.id)}
                className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md border transition ${
                  isBookmarked
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-500'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>
            </div>

            {/* Prompt */}
            <p className="mt-4 text-base leading-relaxed text-slate-900 dark:text-slate-100 font-medium">
              {q.prompt}
            </p>

            {/* Answer Input Area */}
            <div className="mt-5">
              {q.type === 'MCQ' && (
                <div className="space-y-2.5">
                  {q.options.map((opt, i) => {
                    const selected = resp === i;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          const next = [...responses];
                          next[curIdx] = i;
                          setResponses(next);
                        }}
                        className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition flex items-start gap-2.5 ${
                          selected
                            ? 'border-sky-500 bg-sky-500/10 text-slate-900 dark:text-white font-medium'
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="font-bold">({String.fromCharCode(65 + i)})</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'MSQ' && (
                <div className="space-y-2.5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Multiple Select Question — select ALL correct options:
                  </p>
                  {q.options.map((opt, i) => {
                    const arr = Array.isArray(resp) ? resp : [];
                    const selected = arr.includes(i);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          const nextArr = selected
                            ? arr.filter((x) => x !== i)
                            : [...arr, i];
                          const next = [...responses];
                          next[curIdx] = nextArr;
                          setResponses(next);
                        }}
                        className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition flex items-start gap-2.5 ${
                          selected
                            ? 'border-sky-500 bg-sky-500/10 text-slate-900 dark:text-white font-medium'
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="font-mono font-bold">[{selected ? '✓' : ' '}]</span>
                        <span>
                          <strong>({String.fromCharCode(65 + i)})</strong> {opt}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'NAT' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Numerical Answer Type (NAT) — enter value via keyboard or keypad:
                  </p>
                  <input
                    type="text"
                    value={resp ?? ''}
                    onChange={(e) => {
                      const next = [...responses];
                      next[curIdx] = e.target.value;
                      setResponses(next);
                    }}
                    placeholder="Enter numerical answer"
                    className="w-56 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 font-mono text-base font-semibold text-slate-900 dark:text-white outline-none focus:border-sky-500"
                  />
                  <div className="grid grid-cols-3 gap-1.5 max-w-[224px]">
                    {natKeys.map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => {
                          let v = String(resp ?? '');
                          if (k === 'Clear') v = '';
                          else if (k === '⌫') v = v.slice(0, -1);
                          else if (k === '-' && v !== '') return;
                          else if (k === '.' && v.includes('.')) return;
                          else v += k;
                          const next = [...responses];
                          next[curIdx] = v;
                          setResponses(next);
                        }}
                        className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Instant Solution Reveal for Topic-Wise Practice */}
            {mode === 'topic' && revealed && (
              <div className="mt-5 rounded-lg border-l-4 border-sky-500 bg-slate-50 dark:bg-slate-950 p-4 text-sm">
                <div className="flex items-center gap-1.5 font-semibold text-sky-600 dark:text-sky-400 mb-1">
                  {gradeGateQuestion(q, resp).status === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Correct!
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-amber-500" /> Official Solution
                    </>
                  )}
                </div>
                <p className="text-slate-700 dark:text-slate-300">{q.explanation}</p>
              </div>
            )}
          </div>

          {/* Bottom Navigation Bar */}
          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={curIdx === 0}
                onClick={() => jumpTo(curIdx - 1, false)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => jumpTo((curIdx + 1) % questions.length, true)}
                className="rounded-lg bg-purple-600 hover:bg-purple-500 px-3 py-1.5 text-xs font-semibold text-white"
              >
                Mark for Review &amp; Next
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = [...responses];
                  next[curIdx] = null;
                  setResponses(next);
                  setStatuses((prev) => {
                    const st = [...prev];
                    st[curIdx] = 'not-answered';
                    return st;
                  });
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear Response
              </button>
            </div>

            <div className="flex items-center gap-2">
              {mode === 'topic' && (
                <button
                  type="button"
                  onClick={() =>
                    setInstantReveal((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="rounded-lg border border-sky-500/40 text-sky-600 dark:text-sky-400 px-3 py-1.5 text-xs font-semibold hover:bg-sky-500/10"
                >
                  {revealed ? 'Hide Solution' : 'Check & Show Solution'}
                </button>
              )}
              <button
                type="button"
                onClick={() => jumpTo((curIdx + 1) % questions.length, false)}
                className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white"
              >
                Save &amp; Next →
              </button>
            </div>
          </div>
        </div>

        {/* Right TCS iON Question Palette */}
        <aside className="lg:col-span-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm h-fit">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Question Palette
          </h3>
          <div className="grid grid-cols-5 gap-1.5 max-h-72 overflow-y-auto pr-1">
            {questions.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => jumpTo(i, false)}
                className={`rounded-md py-1.5 text-xs font-bold transition ${palColor(
                  statuses[i],
                  i === curIdx
                )}`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-600 inline-block" /> Answered
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-red-600 inline-block" /> Not Answered
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-purple-600 inline-block" /> Marked
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-300 dark:bg-slate-700 inline-block" /> Not Visited
            </div>
            <div className="col-span-2 flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-purple-600 ring-2 ring-emerald-400 inline-block" /> Answered &amp; Marked
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

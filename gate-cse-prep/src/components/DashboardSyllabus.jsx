import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  BookOpen,
  PlayCircle,
  Target,
} from 'lucide-react';
import { GATE_SUBJECTS } from '../data/syllabus';

const CHECK_FIELDS = [
  { key: 'concept', label: 'Concept Learned' },
  { key: 'notes', label: 'Notes Revised' },
  { key: 'pyqs', label: 'PYQs Solved' },
];

export default function DashboardSyllabus({
  syllabusState,
  onToggleCheck,
  examDate,
  onChangeExamDate,
  onOpenStudy,
  onOpenTopicPractice,
  scoresHistory,
}) {
  const [expanded, setExpanded] = useState({ os: true, pds: true, ga: true });

  // Overall readiness calculation
  let totalChecks = 0;
  let completedChecks = 0;
  const subjectStats = GATE_SUBJECTS.map((sub) => {
    let subTotal = sub.subtopics.length * 3;
    let subDone = 0;
    for (const st of sub.subtopics) {
      const entry = syllabusState[st.id] || {};
      if (entry.concept) subDone++;
      if (entry.notes) subDone++;
      if (entry.pyqs) subDone++;
    }
    totalChecks += subTotal;
    completedChecks += subDone;
    return {
      ...sub,
      subTotal,
      subDone,
      pct: subTotal ? Math.round((subDone / subTotal) * 100) : 0,
    };
  });

  const overallPct = totalChecks ? Math.round((completedChecks / totalChecks) * 100) : 0;

  // Countdown days to GATE exam
  const targetMs = new Date(examDate).getTime();
  const nowMs = Date.now();
  const daysLeft = Math.max(0, Math.ceil((targetMs - nowMs) / (1000 * 60 * 60 * 24)));

  const lastScore = scoresHistory?.[0];

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Overall GATE Readiness
            </span>
            <Target className="w-4 h-4 text-sky-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">{overallPct}%</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              ({completedChecks}/{totalChecks} milestones)
            </span>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-sky-500 transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Countdown to GATE Exam
            </span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">{daysLeft}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400">days remaining</span>
          </div>
          <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Target Date:</span>
            <input
              type="date"
              value={examDate}
              onChange={(e) => onChangeExamDate(e.target.value)}
              className="rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-0.5 text-xs text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Latest Mock Performance
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          {lastScore ? (
            <>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                  {lastScore.netScore.toFixed(2)}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  / {lastScore.maxMarks} marks ({lastScore.accuracy}% acc)
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Mode: {lastScore.modeLabel} · {new Date(lastScore.date).toLocaleDateString()}
              </p>
            </>
          ) : (
            <div className="mt-2">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                No tests taken yet
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Launch a Topic-Wise Practice or 180-min Full Mock to track your score.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Subject-wise Syllabus Tracker */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 dark:border-slate-800 px-5 py-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Official GATE CSE 11-Subject Syllabus Tracker
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Check off Concept Learned, Notes Revised, and PYQs Solved for each sub-topic. Progress saves automatically.
            </p>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            11 Subjects · {GATE_SUBJECTS.reduce((s, x) => s + x.subtopics.length, 0)} Sub-Topics
          </span>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {subjectStats.map((sub) => {
            const isOpen = Boolean(expanded[sub.id]);
            return (
              <div key={sub.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => ({ ...prev, [sub.id]: !prev[sub.id] }))}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className="px-2 py-0.5 text-xs font-mono font-semibold rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0">
                      {sub.code}
                    </span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                      {sub.name}
                    </span>
                    <span className="hidden sm:inline-block text-xs text-slate-500 dark:text-slate-400">
                      ({sub.marks})
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-28 sm:w-36 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${sub.pct}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold w-10 text-right text-slate-700 dark:text-slate-300">
                      {sub.pct}%
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="bg-slate-50/70 dark:bg-slate-950/50 px-5 py-3 space-y-2.5 border-t border-slate-100 dark:border-slate-800/70">
                    {sub.subtopics.map((st) => {
                      const state = syllabusState[st.id] || {};
                      return (
                        <div
                          key={st.id}
                          className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                        >
                          <div>
                            <div className="text-sm font-medium text-slate-800 dark:text-slate-100">
                              {st.title}
                            </div>
                            <div className="mt-2 flex flex-wrap gap-3">
                              {CHECK_FIELDS.map((cf) => (
                                <label
                                  key={cf.key}
                                  className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer select-none"
                                >
                                  <input
                                    type="checkbox"
                                    checked={Boolean(state[cf.key])}
                                    onChange={() => onToggleCheck(st.id, cf.key)}
                                    className="rounded border-slate-300 dark:border-slate-600 text-sky-600 focus:ring-sky-500"
                                  />
                                  <span>{cf.label}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onOpenStudy(sub.id, st.id)}
                              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-sky-500" />
                              Study &amp; Notes
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenTopicPractice(sub.id)}
                              className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 hover:bg-sky-500 px-2.5 py-1.5 text-xs font-medium text-white"
                            >
                              <PlayCircle className="w-3.5 h-3.5" />
                              Practice PYQs
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

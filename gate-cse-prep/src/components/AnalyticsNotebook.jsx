import React, { useState } from 'react';
import {
  BarChart3,
  Bookmark,
  AlertTriangle,
  Trash2,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { GATE_SUBJECTS } from '../data/syllabus';
import { SAMPLE_QUESTIONS } from '../data/questions';
import { gradeGateQuestion } from './MockEngine';

function getSubjectName(id) {
  return GATE_SUBJECTS.find((s) => s.id === id)?.name || id.toUpperCase();
}

export default function AnalyticsNotebook({
  latestReport,
  scoresHistory,
  mistakes,
  bookmarks,
  onRemoveMistake,
  onToggleBookmark,
}) {
  const [tab, setTab] = useState(latestReport ? 'scorecard' : 'mistakes');
  const [reattemptAns, setReattemptAns] = useState({});
  const [reattemptChecked, setReattemptChecked] = useState({});

  const bookmarkedQuestions = SAMPLE_QUESTIONS.filter((q) => bookmarks.includes(q.id));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('scorecard')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition ${
            tab === 'scorecard'
              ? 'bg-sky-600 text-white border-sky-600'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Post-Test Scorecard &amp; History ({scoresHistory.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('mistakes')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition ${
            tab === 'mistakes'
              ? 'bg-amber-600 text-white border-amber-600'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          Mistake Notebook ({mistakes.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('bookmarks')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition ${
            tab === 'bookmarks'
              ? 'bg-purple-600 text-white border-purple-600'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          Bookmarked Questions ({bookmarkedQuestions.length})
        </button>
      </div>

      {tab === 'scorecard' && (
        <div className="space-y-5">
          {!latestReport ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Complete a Topic-Wise Practice or Full-Length Mock Test to view your detailed scorecard.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Net Score</div>
                  <div className="text-2xl font-bold text-sky-600 dark:text-sky-400 mt-1">
                    {latestReport.netScore.toFixed(2)} / {latestReport.maxMarks}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Accuracy</div>
                  <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                    {latestReport.accuracy}%
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {latestReport.correct} Correct · {latestReport.unattempted} Skipped
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Negative Marks Lost</div>
                  <div className="text-2xl font-bold text-red-500 mt-1">
                    -{latestReport.negativeMarks.toFixed(2)}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {latestReport.wrong} Incorrect MCQ/MSQ/NAT
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Weak Sub-Topics</div>
                  {latestReport.weakSubjects.length === 0 ? (
                    <div className="text-sm font-semibold text-emerald-500 mt-2">
                      None — 100% clean!
                    </div>
                  ) : (
                    <ul className="mt-1 space-y-0.5 text-xs text-amber-500 font-medium">
                      {latestReport.weakSubjects.map((w) => (
                        <li key={w.subjectId}>
                          {getSubjectName(w.subjectId)} ({w.count} wrong)
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Per-Question Time & Status Table */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 font-semibold text-sm">
                  Time Spent &amp; Question Breakdown
                </div>
                <div className="overflow-x-auto max-h-80">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5">#</th>
                        <th className="px-4 py-2.5">Subject</th>
                        <th className="px-4 py-2.5">Type</th>
                        <th className="px-4 py-2.5">Time Spent</th>
                        <th className="px-4 py-2.5">Result</th>
                        <th className="px-4 py-2.5">Marks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {latestReport.breakdown.map((b, i) => (
                        <tr key={i}>
                          <td className="px-4 py-2.5 font-semibold">Q.{i + 1}</td>
                          <td className="px-4 py-2.5">{getSubjectName(b.question.subjectId)}</td>
                          <td className="px-4 py-2.5">{b.question.type}</td>
                          <td className="px-4 py-2.5 font-mono">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" /> {b.timeSec}s
                            </span>
                          </td>
                          <td className="px-4 py-2.5 uppercase font-semibold">
                            <span
                              className={
                                b.grade.status === 'correct'
                                  ? 'text-emerald-500'
                                  : b.grade.status === 'wrong'
                                  ? 'text-red-500'
                                  : 'text-slate-400'
                              }
                            >
                              {b.grade.status}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 font-mono">
                            {b.grade.delta >= 0 ? `+${b.grade.delta.toFixed(2)}` : b.grade.delta.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {tab === 'mistakes' && (
        <div className="space-y-4">
          {mistakes.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
              Your Mistake Notebook is empty! Incorrect answers from mock tests are automatically saved here for targeted re-attempts.
            </div>
          ) : (
            mistakes.map((q) => {
              const checked = reattemptChecked[q.id];
              const val = reattemptAns[q.id];
              const isOk = checked ? gradeGateQuestion(q, val).status === 'correct' : false;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 font-semibold">
                        {getSubjectName(q.subjectId)}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold">
                        {q.type} ({q.marks}M)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveMistake(q.id)}
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Mark Resolved
                    </button>
                  </div>

                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{q.prompt}</p>

                  {q.type === 'NAT' ? (
                    <input
                      type="text"
                      value={val ?? ''}
                      onChange={(e) => setReattemptAns((p) => ({ ...p, [q.id]: e.target.value }))}
                      placeholder="Re-attempt numerical answer"
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-sm font-mono"
                    />
                  ) : (
                    <div className="space-y-1.5">
                      {q.options.map((opt, idx) => {
                        const selected =
                          q.type === 'MSQ'
                            ? Array.isArray(val) && val.includes(idx)
                            : val === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              if (q.type === 'MSQ') {
                                const cur = Array.isArray(val) ? val : [];
                                const next = cur.includes(idx)
                                  ? cur.filter((x) => x !== idx)
                                  : [...cur, idx];
                                setReattemptAns((p) => ({ ...p, [q.id]: next }));
                              } else {
                                setReattemptAns((p) => ({ ...p, [q.id]: idx }));
                              }
                            }}
                            className={`w-full text-left rounded-lg border px-3 py-2 text-xs ${
                              selected
                                ? 'border-sky-500 bg-sky-500/10 font-semibold'
                                : 'border-slate-200 dark:border-slate-800'
                            }`}
                          >
                            ({String.fromCharCode(65 + idx)}) {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setReattemptChecked((p) => ({ ...p, [q.id]: true }))}
                      className="rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Verify Re-attempt
                    </button>
                    {checked && (
                      <span
                        className={`text-xs font-semibold inline-flex items-center gap-1 ${
                          isOk ? 'text-emerald-500' : 'text-red-500'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isOk ? 'Solved! You can mark this resolved.' : 'Still incorrect — review below.'}
                      </span>
                    )}
                  </div>

                  {checked && (
                    <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-3 text-xs text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {tab === 'bookmarks' && (
        <div className="space-y-4">
          {bookmarkedQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
              No bookmarked questions yet. Click Bookmark during any practice or mock session to save key problems here.
            </div>
          ) : (
            bookmarkedQuestions.map((q) => (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-purple-500">
                    {getSubjectName(q.subjectId)} · {q.type} ({q.marks}M)
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    className="text-xs text-amber-500 hover:underline"
                  >
                    Remove Bookmark
                  </button>
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{q.prompt}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                  <strong>Explanation:</strong> {q.explanation}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

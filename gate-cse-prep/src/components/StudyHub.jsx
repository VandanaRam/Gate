import React, { useState } from 'react';
import {
  Youtube,
  FileText,
  BookMarked,
  Download,
  ExternalLink,
  PenLine,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { GATE_SUBJECTS } from '../data/syllabus';

export default function StudyHub({
  selectedSubjectId,
  selectedSubtopicId,
  onSelectTopic,
  notesMap,
  onSaveNote,
}) {
  const [focusMode, setFocusMode] = useState(false);

  const activeSubject =
    GATE_SUBJECTS.find((s) => s.id === selectedSubjectId) || GATE_SUBJECTS[0];
  const activeSubtopic =
    activeSubject.subtopics.find((st) => st.id === selectedSubtopicId) ||
    activeSubject.subtopics[0];

  const userNote = notesMap[activeSubtopic.id] ?? '';

  const downloadShortNotes = () => {
    const content = `${activeSubject.name} — ${activeSubtopic.title}\n\n${activeSubtopic.builtInNotes}\n\n---\nMy Personal Notes:\n${userNote}`;
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeSubtopic.resources.pdfNotes || `${activeSubtopic.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Subject Selector Bar */}
      {!focusMode && (
        <div className="flex flex-wrap gap-2">
          {GATE_SUBJECTS.map((sub) => {
            const active = sub.id === activeSubject.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => onSelectTopic(sub.id, sub.subtopics[0].id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                  active
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {sub.code} · {sub.name}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Subtopic Sidebar (hidden in distraction-free focus mode) */}
        {!focusMode && (
          <aside className="lg:col-span-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 h-fit">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              {activeSubject.name} Topics
            </h3>
            <div className="space-y-1.5">
              {activeSubject.subtopics.map((st) => {
                const isCur = st.id === activeSubtopic.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => onSelectTopic(activeSubject.id, st.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition ${
                      isCur
                        ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/30'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {st.title}
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Main Viewer + Side-by-Side Scratchpad */}
        <div className={`${focusMode ? 'lg:col-span-12' : 'lg:col-span-9'} space-y-4`}>
          {/* Resource Links Card */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                  {activeSubject.name} ({activeSubject.marks})
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  {activeSubtopic.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={downloadShortNotes}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-500" />
                  Download Short Notes
                </button>
                <button
                  type="button"
                  onClick={() => setFocusMode(!focusMode)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white px-3 py-1.5 text-xs font-medium hover:bg-slate-700"
                >
                  {focusMode ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" /> Exit Focus Mode
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" /> Distraction-Free Mode
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              <a
                href={activeSubtopic.resources.youtube.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 rounded-lg border border-slate-200 dark:border-slate-800 p-3 hover:border-red-500/40 hover:bg-red-500/5 transition"
              >
                <Youtube className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1">
                    YouTube Lectures <ExternalLink className="w-3 h-3 opacity-60" />
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {activeSubtopic.resources.youtube.label}
                  </div>
                </div>
              </a>

              <a
                href={activeSubtopic.resources.article.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 rounded-lg border border-slate-200 dark:border-slate-800 p-3 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition"
              >
                <FileText className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1">
                    Concise Web Article <ExternalLink className="w-3 h-3 opacity-60" />
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {activeSubtopic.resources.article.label}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 dark:border-slate-800 p-3 bg-slate-50/50 dark:bg-slate-950/40">
                <BookMarked className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Standard Textbook
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {activeSubtopic.resources.textbook}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side-by-Side Short-Note Viewer + Personal Markdown Scratchpad */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                Built-in Short Notes &amp; Formulas
              </h3>
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 rounded-lg p-4 border border-slate-200 dark:border-slate-800 min-h-[260px]">
                {activeSubtopic.builtInNotes}
              </pre>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <PenLine className="w-4 h-4 text-sky-500" />
                  Personal Markdown Scratchpad
                </h3>
                <span className="text-[11px] text-emerald-500 font-medium">
                  Auto-saved locally
                </span>
              </div>
              <textarea
                value={userNote}
                onChange={(e) => onSaveNote(activeSubtopic.id, e.target.value)}
                placeholder={`Write your own revision notes, tricks, or formulas for "${activeSubtopic.title}"...`}
                className="flex-1 w-full min-h-[260px] rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 text-sm font-mono text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500 resize-y"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

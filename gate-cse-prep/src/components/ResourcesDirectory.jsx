import React, { useState } from 'react';
import {
  Youtube,
  BookOpen,
  FileCode2,
  ExternalLink,
  Award,
  Search,
  FolderOpen,
  X,
  FileText,
} from 'lucide-react';
import {
  RESOURCE_CREDITS,
  SUBJECT_RESOURCES,
  FREE_MOCK_PAPERS,
  NOTES_REPOS,
  OFFICIAL_PYQ_PAPERS,
} from '../data/freeResources';
import { CLONED_REPO_CATEGORIES } from '../data/clonedRepoResources';
import { VANDANA_REPO_CATEGORIES } from '../data/vandanaRepoResources';

export default function ResourcesDirectory() {
  const [query, setQuery] = useState('');
  const [activeRepoTab, setActiveRepoTab] = useState(CLONED_REPO_CATEGORIES[0]?.id || 'AnkurGuptaNotes');
  const [selectedPdf, setSelectedPdf] = useState(null);

  const getRawUrl = (item) => {
    const base =
      item.rawBase ||
      'https://raw.githubusercontent.com/baquer/GATE-and-CSE-Resources-for-Students/master/';
    return `${base}${encodeURI(item.path)}`;
  };

  const filtered = SUBJECT_RESOURCES.filter((item) =>
    item.subject.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header & Credits */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-500">
            <Award className="w-4 h-4" />
            Curated by {RESOURCE_CREDITS.curator} · Textbook Chapters by {RESOURCE_CREDITS.chaptersCredit}
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            GATE CSE Free Resources Directory
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Complete subject-wise YouTube playlists, NPTEL lectures, exact textbook chapters, GATEOverflow PYQ PDFs, and free mock tests.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={RESOURCE_CREDITS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1"
          >
            LinkedIn <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={RESOURCE_CREDITS.youtube}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-red-600 hover:bg-red-500 text-white px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1"
          >
            YouTube <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by subject (e.g. OS, COA, CN, TOC, DBMS)..."
          className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-sky-500"
        />
      </div>

      {/* Subject Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((s) => (
          <div
            key={s.subject}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">{s.subject}</h3>
              <a
                href={s.pyqs}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                Topicwise PYQs <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Video Playlists */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
                <Youtube className="w-3.5 h-3.5 text-red-500" /> Video Lectures &amp; NPTEL
              </div>
              <div className="flex flex-wrap gap-1.5">
                {s.youtube.map((y, idx) => (
                  <a
                    key={idx}
                    href={y.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-red-500/40"
                  >
                    {y.label} <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                ))}
              </div>
            </div>

            {/* Textbooks */}
            {s.textbooks.length > 0 && (
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-amber-500" /> Standard Textbooks &amp; Chapters
                </div>
                <ul className="space-y-1.5 text-xs">
                  {s.textbooks.map((tb, idx) => (
                    <li
                      key={idx}
                      className="rounded-md bg-slate-50 dark:bg-slate-950 p-2.5 border border-slate-100 dark:border-slate-800"
                    >
                      <div className="font-semibold text-slate-800 dark:text-slate-100">{tb.book}</div>
                      <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                        <strong>Chapters:</strong> {tb.chapters}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Free GateOverflow Tests */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
                <FileCode2 className="w-3.5 h-3.5 text-emerald-500" /> Free Subject Tests (GATEOverflow)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {s.freeTests.map((t, idx) => (
                  <a
                    key={idx}
                    href={t.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
                  >
                    {t.label} <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Official GATE PYQ Papers (2023–2024) */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-500" /> Official GATE CS Question Papers, Answer Keys &amp; Solutions (2023–2024)
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
          Verified official papers, final answer keys, and step-by-step solutions for GATE 2023 and GATE 2024 (CS1 &amp; CS2).
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {OFFICIAL_PYQ_PAPERS.map((paper) => (
            <div
              key={paper.id}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 flex flex-col justify-between gap-2.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{paper.title}</span>
                  <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-600 dark:text-indigo-300">
                    {paper.institute}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{paper.stats}</div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {paper.included.map((item, idx) => (
                    <span
                      key={idx}
                      className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={paper.portalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:border-indigo-500/40"
              >
                Official Portal <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Cloned GitHub Repository Archive (80 PDFs) */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-indigo-500" /> GitHub GATE &amp; CSE Resources Archive (80 PDFs)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Complete indexed collection from{' '}
              <a
                href="https://github.com/baquer/GATE-and-CSE-Resources-for-Students"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                baquer/GATE-and-CSE-Resources-for-Students
              </a>
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {CLONED_REPO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveRepoTab(cat.id)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                activeRepoTab === cat.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.title} ({cat.items.length})
            </button>
          ))}
        </div>

        {/* Active Category PDFs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-96 overflow-y-auto pr-1">
          {(CLONED_REPO_CATEGORIES.find((c) => c.id === activeRepoTab)?.items || []).map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedPdf(item)}
              className="text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5 flex items-center justify-between gap-2 hover:border-indigo-500/40 cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate" title={item.name}>
                  {item.name}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">{item.sizeMB} MB • Read in app</div>
              </div>
              <FileText className="w-3.5 h-3.5 shrink-0 text-indigo-500" />
            </button>
          ))}
        </div>
      </div>

      {/* VandanaRam GATE Repository */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
        <div className="mb-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-emerald-500" /> VandanaRam GATE Notes &amp; Files
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Cloned from{' '}
            <a
              href="https://github.com/VandanaRam/Gate"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              VandanaRam/Gate
            </a>{' '}
            — click any PDF to read in-app.
          </p>
        </div>
        <div className="space-y-3">
          {VANDANA_REPO_CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                {cat.title} ({cat.items.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {cat.items.map((item, idx) =>
                  item.ext === 'PDF' ? (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setSelectedPdf({
                          ...item,
                          rawBase: 'https://raw.githubusercontent.com/VandanaRam/Gate/main/',
                        })
                      }
                      className="text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5 flex items-center justify-between gap-2 hover:border-emerald-500/40 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate" title={item.name}>
                          {item.name}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">{item.sizeMB} MB • Read in app</div>
                      </div>
                      <FileText className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                    </button>
                  ) : (
                    <a
                      key={idx}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5 flex items-center justify-between gap-2 hover:border-emerald-500/40"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate" title={item.name}>
                          {item.name}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">{item.sizeMB} MB • {item.ext}</div>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                    </a>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* In-App PDF Reader Modal */}
      {selectedPdf && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 md:p-6">
          <div className="w-full max-w-6xl h-[90vh] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{selectedPdf.name}</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{selectedPdf.sizeMB} MB • {selectedPdf.path}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={getRawUrl(selectedPdf)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Download PDF <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedPdf(null)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                  aria-label="Close PDF reader"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              title={selectedPdf.name}
              src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(getRawUrl(selectedPdf))}`}
              className="w-full flex-1 bg-slate-100 dark:bg-slate-950"
            />
          </div>
        </div>
      )}

      {/* Free Full-Length Mocks + Notes Repositories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <h3 className="font-bold text-base text-slate-900 dark:text-white mb-3">
            Free Full-Length Mocks &amp; Previous GATE Papers (2019–2024)
          </h3>
          <div className="flex flex-wrap gap-2">
            {FREE_MOCK_PAPERS.map((m, i) => (
              <a
                key={i}
                href={m.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {m.label} <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <h3 className="font-bold text-base text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-sky-500" /> Handwritten &amp; Standard Book Notes
          </h3>
          <div className="space-y-2">
            {NOTES_REPOS.map((n, i) => (
              <a
                key={i}
                href={n.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 p-3 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <span>{n.label}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

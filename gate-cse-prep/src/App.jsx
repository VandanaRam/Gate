import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  BarChart3,
  Sun,
  Moon,
  Calculator,
  GraduationCap,
  Library,
} from 'lucide-react';
import DashboardSyllabus from './components/DashboardSyllabus';
import StudyHub from './components/StudyHub';
import MockEngine from './components/MockEngine';
import AnalyticsNotebook from './components/AnalyticsNotebook';
import ResourcesDirectory from './components/ResourcesDirectory';
import CalculatorModal from './components/CalculatorModal';
import { KEYS, readJson, writeJson } from './utils/storage';

const TABS = [
  { id: 'dashboard', label: 'Dashboard & Syllabus', icon: LayoutDashboard },
  { id: 'study', label: 'Study Material Hub', icon: BookOpen },
  { id: 'resources', label: 'Free Resources', icon: Library },
  { id: 'mock', label: 'Mock Test & PYQs', icon: ClipboardCheck },
  { id: 'analytics', label: 'Analytics & Mistakes', icon: BarChart3 },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState(() => readJson(KEYS.THEME, 'dark'));
  const [syllabusState, setSyllabusState] = useState(() => readJson(KEYS.SYLLABUS, {}));
  const [notesMap, setNotesMap] = useState(() => readJson(KEYS.NOTES, {}));
  const [mistakes, setMistakes] = useState(() => readJson(KEYS.MISTAKES, []));
  const [bookmarks, setBookmarks] = useState(() => readJson(KEYS.BOOKMARKS, []));
  const [scoresHistory, setScoresHistory] = useState(() => readJson(KEYS.SCORES, []));
  const [examDate, setExamDate] = useState(() => readJson(KEYS.EXAM_DATE, '2027-02-07'));
  const [latestReport, setLatestReport] = useState(null);

  const [studySubjectId, setStudySubjectId] = useState('os');
  const [studySubtopicId, setStudySubtopicId] = useState('os-proc-sync');
  const [mockSubjectFilter, setMockSubjectFilter] = useState('ALL');
  const [calcOpen, setCalcOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    writeJson(KEYS.THEME, theme);
  }, [theme]);

  const handleToggleCheck = (subtopicId, field) => {
    setSyllabusState((prev) => {
      const cur = prev[subtopicId] || {};
      const next = {
        ...prev,
        [subtopicId]: { ...cur, [field]: !cur[field] },
      };
      writeJson(KEYS.SYLLABUS, next);
      return next;
    });
  };

  const handleSaveNote = (subtopicId, text) => {
    setNotesMap((prev) => {
      const next = { ...prev, [subtopicId]: text };
      writeJson(KEYS.NOTES, next);
      return next;
    });
  };

  const handleChangeExamDate = (val) => {
    setExamDate(val);
    writeJson(KEYS.EXAM_DATE, val);
  };

  const handleToggleBookmark = (qId) => {
    setBookmarks((prev) => {
      const next = prev.includes(qId)
        ? prev.filter((x) => x !== qId)
        : [...prev, qId];
      writeJson(KEYS.BOOKMARKS, next);
      return next;
    });
  };

  const handleRemoveMistake = (qId) => {
    setMistakes((prev) => {
      const next = prev.filter((q) => q.id !== qId);
      writeJson(KEYS.MISTAKES, next);
      return next;
    });
  };

  const handleFinishTest = (report, wrongItems) => {
    setLatestReport(report);
    setScoresHistory((prev) => {
      const next = [report, ...prev].slice(0, 20);
      writeJson(KEYS.SCORES, next);
      return next;
    });

    if (wrongItems.length > 0) {
      setMistakes((prev) => {
        const existingIds = new Set(prev.map((m) => m.id));
        const added = wrongItems.filter((w) => !existingIds.has(w.id));
        const next = [...added, ...prev];
        writeJson(KEYS.MISTAKES, next);
        return next;
      });
    }
    setActiveTab('analytics');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-950/85 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white">
                GATE CSE Studio
              </span>
              <span className="hidden md:inline-block ml-2 text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                100% Free &amp; Open
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    active
                      ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCalcOpen((o) => !o)}
              title="Open GATE Scientific Calculator"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              <Calculator className="w-4 h-4 text-sky-500" />
              <span className="hidden sm:inline">Calc</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle Dark Mode"
              className="rounded-lg border border-slate-200 dark:border-slate-800 p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Tab Strip */}
        <div className="md:hidden flex overflow-x-auto border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 gap-1">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                  active
                    ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'dashboard' && (
          <DashboardSyllabus
            syllabusState={syllabusState}
            onToggleCheck={handleToggleCheck}
            examDate={examDate}
            onChangeExamDate={handleChangeExamDate}
            scoresHistory={scoresHistory}
            onOpenStudy={(subId, stId) => {
              setStudySubjectId(subId);
              setStudySubtopicId(stId);
              setActiveTab('study');
            }}
            onOpenTopicPractice={(subId) => {
              setMockSubjectFilter(subId);
              setActiveTab('mock');
            }}
          />
        )}

        {activeTab === 'study' && (
          <StudyHub
            selectedSubjectId={studySubjectId}
            selectedSubtopicId={studySubtopicId}
            onSelectTopic={(subId, stId) => {
              setStudySubjectId(subId);
              setStudySubtopicId(stId);
            }}
            notesMap={notesMap}
            onSaveNote={handleSaveNote}
          />
        )}

        {activeTab === 'resources' && <ResourcesDirectory />}

        {activeTab === 'mock' && (
          <MockEngine
            initialSubjectFilter={mockSubjectFilter}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onOpenCalculator={() => setCalcOpen(true)}
            onFinishTest={handleFinishTest}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsNotebook
            latestReport={latestReport}
            scoresHistory={scoresHistory}
            mistakes={mistakes}
            bookmarks={bookmarks}
            onRemoveMistake={handleRemoveMistake}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
      </main>

      <CalculatorModal open={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
}

/**
 * LocalStorage persistence utilities for GATE CSE Prep Studio
 */

const KEYS = {
  SYLLABUS: 'gate_cse_syllabus_v1',
  NOTES: 'gate_cse_notes_v1',
  MISTAKES: 'gate_cse_mistakes_v1',
  BOOKMARKS: 'gate_cse_bookmarks_v1',
  SCORES: 'gate_cse_scores_v1',
  EXAM_DATE: 'gate_cse_exam_date_v1',
  THEME: 'gate_cse_theme_v1',
};

export function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export { KEYS };

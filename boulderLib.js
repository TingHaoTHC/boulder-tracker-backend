const GRADE_MAP = {
  V0: '4', V1: '5', V2: '5+', V3: '6A', V4: '6B+',
  V5: '6C', V6: '7A', V7: '7A+', V8: '7B+', V9: '7C',
  V10: '7C+', V11: '8A', V12: '8A+', V13: '8B', V14: '8B+',
  V15: '8C', V16: '8C+', V17: '9A'
};

function isValidGrade(grade) {
  if (typeof grade !== 'string') return false;
  const normalized = grade.trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(GRADE_MAP, normalized);
}

function convertVToFont(grade) {
  if (!isValidGrade(grade)) return null;
  return GRADE_MAP[grade.trim().toUpperCase()];
}

function calculateStats(boulders) {
  if (!Array.isArray(boulders) || boulders.length === 0) {
    return { total: 0, sent: 0, projects: 0, sendRate: 0 };
  }
  const total = boulders.length;
  const sent = boulders.filter(b => b.status === 'Sent').length;
  const projects = total - sent;
  const sendRate = Math.round((sent / total) * 100);
  return { total, sent, projects, sendRate };
}

module.exports = { isValidGrade, convertVToFont, calculateStats };

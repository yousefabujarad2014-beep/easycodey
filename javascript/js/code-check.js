/* Voorzichtige, offline code-controle voor JavaScript. */
const PLACEHOLDER = /(todo|fixme|jouw code|your code|hier komt|code hier|vervang dit|placeholder)/i;

export function checkJavaScriptCode(code) {
  const source = String(code || '');
  const findings = [];
  const add = (level, title, detail, line = 0, extra = '') => findings.push({ level, title, detail, line, extra });

  if (PLACEHOLDER.test(source)) add('tip', 'Vervang de voorbeeldtekst', 'Er staat nog een placeholder in je code.', 0);
  const braces = (source.match(/{/g) || []).length - (source.match(/}/g) || []).length;
  if (braces > 0) add('error', 'Accolade ontbreekt', 'Je hebt meer { dan }. Sluit je blok af met }.', 0);
  if (braces < 0) add('error', 'Accolade te veel', 'Je hebt meer } dan {. Controleer je blokken.', 0);
  const parens = (source.match(/\(/g) || []).length - (source.match(/\)/g) || []).length;
  if (parens !== 0) add('warning', 'Haakjes controleren', 'Het aantal ( en ) komt niet overeen.', 0);
  if (/\bprint\s*\(/.test(source)) add('warning', 'Gebruik console.log', 'In JavaScript gebruik je console.log() in plaats van print().', 0);
  if (/^\s*(const|let|var)\s+\w+\s*=\s*[^=]*=\s*[^=]/m.test(source) && !/==/.test(source)) add('tip', 'Vergelijk met ===', 'Gebruik === om twee waarden te vergelijken.', 0);
  if (/\binput\s*\(/.test(source)) add('tip', 'Invoer', 'Gebruik prompt() om invoer te vragen in de browser.', 0);

  const counts = {
    error: findings.filter(f => f.level === 'error').length,
    warning: findings.filter(f => f.level === 'warning').length,
    tip: findings.filter(f => f.level === 'tip').length
  };
  return { findings, counts };
}

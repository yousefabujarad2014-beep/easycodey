/* Controle van Scratch-blokken. */
export function checkScratchCode(code) {
  const source = String(code || '');
  const findings = [];
  const blocks = source.split('\n').map(l => l.trim().replace(/^#\s*/, '')).filter(Boolean);
  if (!blocks.length) findings.push({ level: 'tip', title: 'Nog geen blokken', detail: 'Voeg eerst een blok toe aan je stap.', line: 0, extra: '' });
  if (/herhaal|repeat/i.test(source) && !/stop|einde/i.test(source)) findings.push({ level: 'tip', title: 'Lus controleren', detail: 'Controleer of je herhaal-lus een einde heeft.', line: 0, extra: '' });
  const counts = {
    error: findings.filter(f => f.level === 'error').length,
    warning: findings.filter(f => f.level === 'warning').length,
    tip: findings.filter(f => f.level === 'tip').length
  };
  return { findings, counts };
}

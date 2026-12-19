/* In Scratch werken we met blokken; fouten zijn vooral hintteksten. */
export function explainScratchError(error, code) {
  const text = String(error?.message || error || '');
  const m = text.match(/\bregel\s+(\d+)\b|\bline\s+(\d+)\b/i);
  return { line: m ? Number(m[1] || m[2]) : 0, message: text, type: 'Blok', detail: text };
}
export function formatScratchError(error, code) {
  return 'Dit blok kan nog niet worden uitgevoerd.\n\n' + String(error?.message || error || '') +
    '\n\nOpen de Scratch-editor om je blokken te testen.';
}

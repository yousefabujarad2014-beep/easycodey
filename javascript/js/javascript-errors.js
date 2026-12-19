/* Zet JavaScript-foutmeldingen om in eenvoudige uitleg. */
function str(v) { return String(v ?? ''); }

function lineFromError(error) {
  const text = str(error && (error.stack || error.message) || error);
  let m = text.match(/<anonymous>:(\d+):(\d+)/) || text.match(/eval at [^,]+, <anonymous>:(\d+):(\d+)/);
  if (m) return Number(m[1]);
  m = text.match(/\bline\s+(\d+)\b/);
  return m ? Number(m[1]) : 0;
}

export function explainJavaScriptError(error, code) {
  const line = lineFromError(error);
  const message = str(error && error.message || error);
  return { line, message, type: str(error && error.name || 'Error'), detail: message };
}

export function formatJavaScriptError(error, code) {
  const name = str(error && error.name || 'Error');
  const message = str(error && error.message || error);
  const info = {
    SyntaxError: 'Er staat iets verkeerds in de code. Kijk naar haakjes, aanhalingstekens of een missend teken.',
    ReferenceError: 'Je gebruikt een naam die niet bestaat. Controleer of je de variabele eerst hebt gemaakt.',
    TypeError: 'Je probeert iets te doen met een waarde van het verkeerde type.',
    RangeError: ' Een getal of bereik valt buiten de toegestane grenzen.'
  }[name] || 'Er ging iets mis bij het uitvoeren van je code.';
  const line = lineFromError(error);
  return name + ': ' + message + '\n\n' + info + (line ? '\n\nKijk naar regel ' + line + '.' : '');
}

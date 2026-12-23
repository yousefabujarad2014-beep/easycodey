export function checkJavaScriptSyntax(code) {
  try {
    // eslint-disable-next-line no-new-func
    new Function(String(code ?? ""));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err };
  }
}

function formatArgs(args) {
  return Array.from(args || []).map((value) => {
    if (typeof value === "string") return value;
    if (typeof value === "number" || typeof value === "boolean" || value === null || value === undefined) {
      return String(value);
    }
    if (typeof value === "function") return `[Function ${value.name || "anonymous"}]`;
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }).join(" ");
}

let FN_LINE_OFFSET = 2;
try {
  // eslint-disable-next-line no-new-func
  new Function("throw new Error('__line_probe__');")();
} catch (e) {
  const m = String((e && e.stack) || "").match(/<anonymous>:(\d+):/);
  if (m) FN_LINE_OFFSET = Math.max(0, Number(m[1]) - 1);
}

function withLineInfo(err) {
  const error = err instanceof Error ? err : new Error(String(err));
  const message = String(error.message || error || "Fout");
  const stack = String(error.stack || "");
  const anonymousMatch = stack.match(/<anonymous>:(\d+):(\d+)/) || stack.match(/Function:(\d+):(\d+)/);
  const evalMatch = stack.match(/eval:(\d+):(\d+)/);
  const genericMatch = stack.match(/:(\d+):(\d+)\)?\s*$/m);
  const lineMatch = anonymousMatch || evalMatch || genericMatch;
  if (lineMatch && !/\bline\s+\d+/i.test(message)) {
    const rawLine = Number(lineMatch[1]);
    const line = anonymousMatch ? Math.max(1, rawLine - FN_LINE_OFFSET) : rawLine;
    // Keep original message but add a normalized line marker for parsers.
    if (!/<anonymous>:\d+/i.test(message)) {
      error.message = `${message} (line ${line})`;
    }
  }
  if (!error.stack) error.stack = `${error.name || "Error"}: ${error.message}`;
  return error;
}

async function runWithFunction(code, emit) {
  const consoleShim = {};
  for (const level of ["log", "info", "warn", "error", "debug"]) {
    consoleShim[level] = (...args) => emit(formatArgs(args));
  }
  const print = (...args) => consoleShim.log(...args);
  const input = () => "";
  const prompt = () => "";

  try {
    const fn = new Function("console", "print", "input", "prompt", code);
    const result = fn(consoleShim, print, input, prompt);
    if (result && typeof result.then === "function") await result;
  } catch (err) {
    throw withLineInfo(err);
  }
}

function runWithWorker(code, emit, timeoutMs) {
  const workerSource = `
    const __format = (args) => Array.from(args || []).map((value) => {
      if (typeof value === "string") return value;
      if (typeof value === "number" || typeof value === "boolean" || value === null || value === undefined) return String(value);
      if (typeof value === "function") return "[Function " + (value.name || "anonymous") + "]";
      try { return JSON.stringify(value); } catch { return String(value); }
    }).join(" ");

    const __sendLog = (level, args) => {
      self.postMessage({ type: "log", level, text: __format(args) });
    };

    ["log", "info", "warn", "error", "debug"].forEach((level) => {
      console[level] = (...args) => __sendLog(level, args);
    });

    self.print = (...args) => console.log(...args);
    self.input = () => "";
    self.prompt = () => "";
    const print = self.print;
    const input = self.input;
    const prompt = self.prompt;

    self.onmessage = async (e) => {
      const data = e && e.data ? e.data : {};
      if (data.type !== "run") return;
      try {
        const fn = new Function(String(data.code ?? ""));
        const result = fn();
        if (result && typeof result.then === "function") await result;
        self.postMessage({ type: "done" });
      } catch (err) {
        const stack = err && err.stack ? String(err.stack) : "";
        self.postMessage({
          type: "error",
          name: err && err.name ? String(err.name) : "Error",
          message: err && err.message ? String(err.message) : String(err),
          stack
        });
      }
    };
  `;

  return new Promise((resolve, reject) => {
    let settled = false;
    let worker = null;
    let url = "";
    let timer = null;

    const cleanup = () => {
      if (timer) clearTimeout(timer);
      if (worker) {
        try { worker.terminate(); } catch {}
      }
      if (url) {
        try { URL.revokeObjectURL(url); } catch {}
      }
    };

    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      cleanup();
      fn(value);
    };

    try {
      const blob = new Blob([workerSource], { type: "text/javascript" });
      url = URL.createObjectURL(blob);
      worker = new Worker(url);
    } catch (err) {
      cleanup();
      // Fallback to direct execution when Worker construction fails.
      runWithFunction(code, emit).then(resolve, reject);
      return;
    }

    timer = setTimeout(() => {
      finish(reject, new Error("Je script duurde te lang (mogelijk een oneindige lus)."));
    }, timeoutMs);

    worker.onmessage = (e) => {
      const data = e && e.data ? e.data : {};
      if (data.type === "log") {
        emit(data.text ?? "");
        return;
      }
      if (data.type === "done") {
        finish(resolve, undefined);
        return;
      }
      if (data.type === "error") {
        const err = new Error(data.message || "Fout");
        err.name = data.name || "Error";
        if (data.stack) err.stack = data.stack;
        finish(reject, withLineInfo(err));
      }
    };

    worker.onerror = (e) => {
      const message = e && e.message ? e.message : "Scriptfout";
      const err = new Error(message);
      err.name = "Error";
      if (e && e.lineno) err.stack = `${err.name}: ${message}\n    at <anonymous>:${e.lineno}:${e.colno || 1}`;
      finish(reject, withLineInfo(err));
    };

    worker.postMessage({ type: "run", code: String(code ?? "") });
  });
}

export async function runJavaScript(code, append) {
  const source = String(code ?? "");
  const emit = typeof append === "function" ? (text) => append(String(text ?? "")) : () => {};

  const canUseWorker = typeof window !== "undefined"
    && typeof Worker !== "undefined"
    && typeof Blob !== "undefined"
    && typeof URL !== "undefined";

  if (!canUseWorker) {
    return runWithFunction(source, emit);
  }

  return runWithWorker(source, emit, 5000);
}

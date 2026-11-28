import { loadPyodide } from './pyodide/pyodide.mjs';

const pyodideUrl = new URL('./pyodide/', self.location.href).href;
let pyodidePromise;

async function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      return loadPyodide({ indexURL: pyodideUrl });
    })();
  }
  return pyodidePromise;
}

self.onmessage = async ({ data }) => {
  const { id, code, checks } = data;
  try {
    if (!pyodidePromise) self.postMessage({ id, type: 'loading' });
    const pyodide = await getPyodide();
    self.postMessage({ id, type: 'running' });
    pyodide.globals.set('_lab_payload', JSON.stringify({ code, checks }));
    const result = pyodide.runPython(`
import contextlib
import io
import json

data = json.loads(_lab_payload)
scope = {}
output = io.StringIO()
results = []
error = False
try:
    with contextlib.redirect_stdout(output), contextlib.redirect_stderr(output):
        exec(compile(data['code'], '<solution>', 'exec'), scope)
        for check in data['checks']:
            try:
                exec(compile(check, '<check>', 'exec'), scope)
                results.append({'passed': True})
            except AssertionError:
                results.append({'passed': False, 'error': '결과 불일치'})
            except Exception as exc:
                results.append({'passed': False, 'error': type(exc).__name__})
except Exception as exc:
    error = True
    output.write(f'{type(exc).__name__}: {exc}')

json.dumps({'output': output.getvalue()[-12000:], 'checks': results, 'error': error}, ensure_ascii=False)
`);
    pyodide.globals.delete('_lab_payload');
    self.postMessage({ id, type: 'result', ...JSON.parse(result) });
  } catch (error) {
    self.postMessage({ id, type: 'error', message: `실행 환경 오류: ${error.message}` });
  }
};

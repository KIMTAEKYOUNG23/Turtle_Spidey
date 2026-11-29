import path from 'node:path';
import { loadPyodide } from './dist/pyodide/pyodide.mjs';
import { lessons } from './dist/lessons.js';

const required = ['conceptDetails', 'conceptExample', 'solution', 'walkthrough'];
for (const lesson of lessons) {
  for (const field of required) {
    if (!lesson[field]?.length) throw new Error(`${lesson.id}: missing ${field}`);
  }
}

const pyodide = await loadPyodide({ indexURL: path.resolve('dist/pyodide') + path.sep });
pyodide.globals.set('_lesson_data', JSON.stringify(lessons));
const result = pyodide.runPython(`
import json

lessons = json.loads(_lesson_data)
failures = []
for lesson in lessons:
    scope = {}
    try:
        exec(compile(lesson['solution'], lesson['id'], 'exec'), scope)
        for label, check in lesson['checks']:
            exec(compile(check, label, 'exec'), scope)
    except Exception as exc:
        failures.append(f"{lesson['id']}: {type(exc).__name__}: {exc}")
if failures:
    raise AssertionError('\\n'.join(failures))
f"{len(lessons)} lessons, {sum(len(item['checks']) for item in lessons)} checks passed"
`);
console.log(result);

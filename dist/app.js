import { lessons } from './lessons.js';

const $ = (id) => document.getElementById(id);
const storageKey = 'python-practice-lab-v1';
const state = loadState();
let currentIndex = Math.max(0, lessons.findIndex((lesson) => lesson.id === (new URLSearchParams(location.search).get('lesson') || state.current)));
let visibleHints = 0;
let worker = null;
let runTimer = null;
let runId = 0;

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || { drafts: {}, completed: [], current: lessons[0].id };
  } catch {
    return { drafts: {}, completed: [], current: lessons[0].id };
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    $('save-status').textContent = '자동 저장됨';
  } catch {
    $('save-status').textContent = '이 브라우저에서 저장할 수 없음';
  }
}

function updateProgress() {
  const count = state.completed.length;
  $('progress-count').textContent = `${count} / ${lessons.length}`;
  $('progress-fill').style.width = `${count / lessons.length * 100}%`;
  document.querySelectorAll('.lesson-link').forEach((button) => {
    const done = button.querySelector('.done');
    const completed = state.completed.includes(button.dataset.id);
    done.textContent = completed ? '✓' : '';
    if (completed) done.setAttribute('aria-label', '완료');
    else done.removeAttribute('aria-label');
  });
}

function buildNavigation() {
  const nav = $('lesson-nav');
  const groups = [...new Set(lessons.map((lesson) => lesson.group))];
  groups.forEach((group) => {
    const section = document.createElement('div');
    section.className = 'nav-group';
    const title = document.createElement('div');
    title.className = 'nav-group-title';
    title.textContent = group;
    const items = document.createElement('div');
    items.className = 'nav-group-items';
    lessons.forEach((lesson, index) => {
      if (lesson.group !== group) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'lesson-link';
      button.dataset.id = lesson.id;
      const num = document.createElement('span');
      num.className = 'num';
      num.textContent = String(index + 1).padStart(2, '0');
      const name = document.createElement('span');
      name.textContent = lesson.title;
      const done = document.createElement('span');
      done.className = 'done';
      button.append(num, name, done);
      button.addEventListener('click', () => showLesson(index));
      items.append(button);
    });
    section.append(title, items);
    nav.append(section);
  });
}

function updateLines() {
  const lines = Math.max(8, $('code-editor').value.split('\n').length);
  $('line-numbers').textContent = Array.from({ length: lines }, (_, index) => index + 1).join('\n');
}

function renderList(id, items) {
  const list = $(id);
  list.replaceChildren();
  items.forEach((text) => {
    const item = document.createElement('li');
    item.textContent = text;
    list.append(item);
  });
}

function renderChecks(results = []) {
  const list = $('test-results');
  list.replaceChildren();
  const checks = lessons[currentIndex].checks;
  checks.forEach(([label], index) => {
    const row = document.createElement('div');
    const result = results[index];
    row.className = `test-row ${result ? (result.passed ? 'pass' : 'fail') : ''}`;
    const icon = document.createElement('span');
    icon.className = 'test-icon';
    icon.textContent = result ? (result.passed ? '✓' : '×') : '·';
    const name = document.createElement('span');
    name.textContent = label;
    row.append(icon, name);
    if (result?.error) {
      const detail = document.createElement('span');
      detail.className = 'detail';
      detail.textContent = result.error;
      row.append(detail);
    }
    list.append(row);
  });
  $('test-summary').textContent = `${results.filter((result) => result.passed).length} / ${checks.length}`;
}

function showLesson(index) {
  if ($('run-button').disabled) {
    worker?.terminate();
    worker = null;
    clearTimeout(runTimer);
    runTimer = null;
    runId += 1;
    $('run-button').disabled = false;
  }
  currentIndex = index;
  visibleHints = 0;
  const lesson = lessons[index];
  state.current = lesson.id;
  saveState();
  history.replaceState(null, '', `?lesson=${encodeURIComponent(lesson.id)}`);
  $('lesson-number').textContent = `${String(index + 1).padStart(2, '0')} / ${lessons.length}`;
  $('lesson-group').textContent = lesson.group;
  $('lesson-title').textContent = lesson.title;
  $('lesson-topic').textContent = lesson.topic;
  $('lesson-time').textContent = `약 ${lesson.time}분`;
  $('lesson-pages').textContent = lesson.pages;
  $('lesson-concept').textContent = lesson.concept;
  renderList('concept-details', lesson.conceptDetails);
  $('concept-example').textContent = lesson.conceptExample;
  $('lesson-task').textContent = lesson.task;
  $('lesson-example').textContent = lesson.example;
  $('solution-details').open = false;
  $('solution-code').textContent = lesson.solution;
  renderList('solution-walkthrough', lesson.walkthrough);
  $('code-editor').value = state.drafts[lesson.id] ?? lesson.starter;
  $('hint-list').replaceChildren();
  $('hint-count').textContent = `0 / ${lesson.hints.length}`;
  $('hint-button').disabled = false;
  $('output').innerHTML = '<span class="output-placeholder">코드를 작성한 다음 <strong>코드 실행</strong>을 눌러 보세요.<br>출력과 테스트 결과가 여기에 표시됩니다.</span>';
  setStatus('대기 중');
  renderChecks();
  updateLines();
  $('prev-button').disabled = index === 0;
  $('next-button').disabled = index === lessons.length - 1;
  $('footer-position').textContent = `${index + 1} / ${lessons.length}`;
  document.querySelectorAll('.lesson-link').forEach((button) => {
    const active = button.dataset.id === lesson.id;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
}

function setStatus(label, kind = '') {
  $('run-status').textContent = label;
  $('run-status').className = `status-pill ${kind}`;
}

function ensureWorker() {
  if (worker) return worker;
  worker = new Worker('./runner-worker.js', { type: 'module' });
  worker.onmessage = ({ data }) => {
    if (data.id !== runId) return;
    if (data.type === 'loading') {
      setStatus('Python 불러오는 중', 'running');
      $('output').textContent = '첫 실행을 준비하고 있습니다. 잠시만 기다려 주세요…';
    } else if (data.type === 'running') {
      setStatus('실행 중', 'running');
      $('output').textContent = '코드를 실행하고 있습니다…';
      runTimer = setTimeout(() => {
        worker.terminate();
        worker = null;
        finishRun({ output: '실행 시간이 8초를 넘었습니다. 반복문이 끝나는지 확인해 주세요.', checks: [], error: true });
      }, 8000);
    } else if (data.type === 'result') {
      finishRun(data);
    } else if (data.type === 'error') {
      finishRun({ output: data.message || 'Python 실행 환경을 불러오지 못했습니다.', checks: [], error: true });
      worker?.terminate();
      worker = null;
    }
  };
  worker.onerror = () => {
    finishRun({ output: 'Python 실행 환경에 오류가 생겼습니다. 네트워크 연결을 확인하고 다시 실행해 주세요.', checks: [], error: true });
    worker?.terminate();
    worker = null;
  };
  return worker;
}

function finishRun(data) {
  clearTimeout(runTimer);
  runTimer = null;
  $('run-button').disabled = false;
  $('output').textContent = data.output || (data.error ? '실행에 실패했습니다.' : '출력 없음');
  renderChecks(data.checks || []);
  const passed = data.checks?.length === lessons[currentIndex].checks.length && data.checks.every((check) => check.passed);
  setStatus(passed ? '모두 통과' : (data.error ? '실행 오류' : '다시 도전'), passed ? 'success' : 'error');
  if (passed && !state.completed.includes(lessons[currentIndex].id)) {
    state.completed.push(lessons[currentIndex].id);
    saveState();
    updateProgress();
  }
}

function runCode() {
  if ($('run-button').disabled) return;
  const lesson = lessons[currentIndex];
  $('run-button').disabled = true;
  runId += 1;
  setStatus('준비 중', 'running');
  $('output').textContent = 'Python 실행 환경을 준비하고 있습니다…';
  renderChecks();
  ensureWorker().postMessage({ id: runId, code: $('code-editor').value, checks: lesson.checks.map(([, code]) => code) });
}

$('code-editor').addEventListener('input', () => {
  state.drafts[lessons[currentIndex].id] = $('code-editor').value;
  saveState();
  updateLines();
});
$('code-editor').addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    event.preventDefault();
    const editor = event.currentTarget;
    const start = editor.selectionStart;
    editor.setRangeText('    ', start, editor.selectionEnd, 'end');
    editor.dispatchEvent(new Event('input'));
  } else if (event.key === 'Enter' && event.ctrlKey) {
    event.preventDefault();
    runCode();
  }
});
$('code-editor').addEventListener('scroll', () => { $('line-numbers').scrollTop = $('code-editor').scrollTop; });
$('run-button').addEventListener('click', runCode);
$('reset-button').addEventListener('click', () => {
  if (!confirm('이 실습의 작성 중인 코드를 처음 상태로 되돌릴까요?')) return;
  delete state.drafts[lessons[currentIndex].id];
  saveState();
  showLesson(currentIndex);
});
$('hint-button').addEventListener('click', () => {
  const lesson = lessons[currentIndex];
  if (visibleHints >= lesson.hints.length) return;
  const item = document.createElement('li');
  item.textContent = lesson.hints[visibleHints];
  $('hint-list').append(item);
  visibleHints += 1;
  $('hint-count').textContent = `${visibleHints} / ${lesson.hints.length}`;
  $('hint-button').disabled = visibleHints === lesson.hints.length;
});
$('prev-button').addEventListener('click', () => showLesson(currentIndex - 1));
$('next-button').addEventListener('click', () => showLesson(currentIndex + 1));

buildNavigation();
updateProgress();
showLesson(currentIndex);

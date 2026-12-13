// ADAM TOOLBOX v0.2 - ツール版
// 純粋関数は test.js からも使えるように、ブラウザ以外では module.exports する。
function countText(text){
  const t = text || '';
  const chars = t.length;
  const charsNoSpace = t.replace(/\s/g, '').length;
  const words = t.trim() === '' ? 0 : t.trim().split(/\s+/).length;
  const lines = t === '' ? 0 : t.split('\n').length;
  return { chars, charsNoSpace, words, lines };
}
function toUpper(text){ return (text || '').toUpperCase(); }
function toLower(text){ return (text || '').toLowerCase(); }
function removeSpaces(text){ return (text || '').replace(/\s/g, ''); }
function formatTimer(totalSeconds){
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
}
function makeTodo(id, text){ return { id: id, text: text, done: false }; }
function addTodo(list, text){
  const t = (text || '').trim();
  if (!t) return list.slice();
  const nextId = list.length ? Math.max.apply(null, list.map(function(x){ return x.id; })) + 1 : 1;
  return list.concat([makeTodo(nextId, t)]);
}
function toggleTodo(list, id){
  return list.map(function(x){
    return x.id === id ? { id: x.id, text: x.text, done: !x.done } : x;
  });
}
function removeTodo(list, id){
  return list.filter(function(x){ return x.id !== id; });
}
function countRemaining(list){
  return list.filter(function(x){ return !x.done; }).length;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { countText, toUpper, toLower, removeSpaces, formatTimer, addTodo, toggleTodo, removeTodo, countRemaining };
}

if (typeof document !== 'undefined') {
  const input = document.getElementById('input-text');
  const msg = document.getElementById('copy-msg');
  function refresh(){
    const c = countText(input.value);
    document.getElementById('c-chars').textContent = c.chars;
    document.getElementById('c-nosp').textContent = c.charsNoSpace;
    document.getElementById('c-words').textContent = c.words;
    document.getElementById('c-lines').textContent = c.lines;
  }
  input.addEventListener('input', refresh);
  document.querySelectorAll('[data-act]').forEach(function(btn){
    btn.addEventListener('click', function(){
      const act = btn.getAttribute('data-act');
      if (act === 'upper') input.value = toUpper(input.value);
      if (act === 'lower') input.value = toLower(input.value);
      if (act === 'nosp') input.value = removeSpaces(input.value);
      if (act === 'clear') input.value = '';
      if (act === 'copy') {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(input.value).then(function(){ msg.textContent = 'コピーしたよ'; });
        } else { msg.textContent = 'このブラウザはコピーに対応してないよ'; }
      }
      refresh();
    });
  });

  let remaining = 25 * 60;
  let timerId = null;
  const timerEl = document.getElementById('timer');
  function drawTimer(){ timerEl.textContent = formatTimer(remaining); }
  document.getElementById('timer-start').addEventListener('click', function(){
    if (timerId) { clearInterval(timerId); timerId = null; this.textContent = 'スタート'; return; }
    this.textContent = 'ストップ';
    timerId = setInterval(function(){
      remaining--;
      if (remaining <= 0) { clearInterval(timerId); timerId = null; remaining = 0; document.getElementById('timer-start').textContent = 'スタート'; }
      drawTimer();
    }, 1000);
  });
  document.getElementById('timer-reset').addEventListener('click', function(){
    if (timerId) clearInterval(timerId);
    timerId = null; remaining = 25 * 60;
    document.getElementById('timer-start').textContent = 'スタート';
    drawTimer();
  });
  // TODOリスト (localStorage に保存)
  const TODO_KEY = 'adam-toolbox-todos';
  let todos = [];
  try { todos = JSON.parse(localStorage.getItem(TODO_KEY) || '[]'); } catch (e) { todos = []; }
  if (!Array.isArray(todos)) todos = [];
  const todoInput = document.getElementById('todo-input');
  const todoListEl = document.getElementById('todo-list');
  const todoRemainingEl = document.getElementById('todo-remaining');
  function saveTodos(){ try { localStorage.setItem(TODO_KEY, JSON.stringify(todos)); } catch (e) {} }
  function drawTodos(){
    todoListEl.innerHTML = '';
    todos.forEach(function(t){
      const li = document.createElement('li');
      if (t.done) li.className = 'done';
      const cb = document.createElement('input');
      cb.type = 'checkbox'; cb.checked = !!t.done;
      cb.addEventListener('change', function(){ todos = toggleTodo(todos, t.id); saveTodos(); drawTodos(); });
      const span = document.createElement('span');
      span.textContent = t.text;
      const del = document.createElement('button');
      del.className = 'del'; del.textContent = '×';
      del.addEventListener('click', function(){ todos = removeTodo(todos, t.id); saveTodos(); drawTodos(); });
      li.appendChild(cb); li.appendChild(span); li.appendChild(del);
      todoListEl.appendChild(li);
    });
    todoRemainingEl.textContent = countRemaining(todos);
  }
  function addTodoFromInput(){
    const next = addTodo(todos, todoInput.value);
    if (next.length === todos.length) return;
    todos = next; todoInput.value = '';
    saveTodos(); drawTodos(); todoInput.focus();
  }
  document.getElementById('todo-add').addEventListener('click', addTodoFromInput);
  todoInput.addEventListener('keydown', function(e){ if (e.key === 'Enter') addTodoFromInput(); });
  drawTodos();

  refresh();
  drawTimer();
}

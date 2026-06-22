/* ============================================================
   Todo App — script.js
   Week 1 concepts applied:

   Day 1: Template literals, CSS variable manipulation, ::placeholder
   Day 2: String methods (trim, includes, toLowerCase) for search,
           for...of in loops, conditions with switch/ternary
   Day 3: Array of objects data model, spread for immutable updates,
           object destructuring, map/filter/find/findIndex/some/every/reduce,
           arrow functions, IIFE module pattern
   Day 4: IIFE + closures for private state, custom ValidationError,
           try/catch around storage, Map for filter predicates,
           Set for unique tag tracking, optional chaining + nullish coalescing
============================================================ */

const TodoApp = (() => {

    // ---- Custom error class (Day 4 — extending Error) ----
    class ValidationError extends Error {
        constructor(message, field) {
            super(message);
            this.name = 'ValidationError';
            this.field = field;
        }
    }

    // ---- Private state via closure (Day 4 — closures) ----
    let todos = [];
    let currentFilter = 'all';
    let searchQuery = '';

    // ---- DOM references (Day 3 — object literal) ----
    const dom = {
        form:             document.getElementById('todo-form'),
        input:            document.getElementById('todo-input'),
        prioritySelect:   document.getElementById('priority-select'),
        list:             document.getElementById('todo-list'),
        emptyState:       document.getElementById('empty-state'),
        emptyText:        document.getElementById('empty-text'),
        emptyHint:        document.getElementById('empty-hint'),
        itemsLeft:        document.getElementById('items-left'),
        filterBtns:       document.querySelectorAll('.filter-btn'),
        clearCompletedBtn:document.getElementById('clear-completed'),
        dateDisplay:      document.getElementById('current-date'),
        toggleAllBtn:     document.getElementById('toggle-all'),
        headerStats:      document.getElementById('header-stats'),
        searchInput:      document.getElementById('search-input'),
    };

    // ---- Filter predicates using Map (Day 4 — Map) ----
    const filterMap = new Map([
        ['all',       () => true],
        ['active',    t => !t.completed],
        ['completed', t => t.completed],
        ['high',      t => t.priority === 'high'],
    ]);

    // ---- Validation (Day 4 — custom error, try/catch) ----
    function validateTodo(text) {
        const trimmed = text?.trim() ?? '';
        if (!trimmed) throw new ValidationError('Task cannot be empty', 'text');
        if (trimmed.length > 200) throw new ValidationError('Task too long (max 200 chars)', 'text');
        return trimmed;
    }

    // ---- Storage helpers (Day 4 — try/catch) ----
    function loadTodos() {
        try {
            const stored = localStorage.getItem('todos');
            return stored ? JSON.parse(stored) : [];
        } catch (err) {
            console.error('Failed to load todos:', err.message);
            return [];
        }
    }

    function saveTodos() {
        try {
            localStorage.setItem('todos', JSON.stringify(todos));
        } catch (err) {
            console.error('Failed to save todos:', err.message);
        }
        render();
    }

    // ---- CRUD (Day 3 — spread, array methods; Day 2 — string trim) ----
    function addTodo(text, priority = 'normal') {
        try {
            const trimmed = validateTodo(text);
            const todo = {
                id: Date.now(),
                text: trimmed,
                completed: false,
                priority,
                createdAt: new Date().toISOString(),
            };
            todos = [todo, ...todos];
            saveTodos();
        } catch (err) {
            if (err instanceof ValidationError) {
                dom.input.focus();
            } else {
                throw err;
            }
        }
    }

    function toggleTodo(id) {
        // Day 3 — some() as guard, map() for immutable update, spread
        const exists = todos.some(t => t.id === id);
        if (!exists) return;
        todos = todos.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        saveTodos();
    }

    function deleteTodo(id) {
        // Day 3 — filter() for immutable removal
        todos = todos.filter(t => t.id !== id);
        saveTodos();
    }

    function editTodo(id, newText) {
        try {
            const trimmed = validateTodo(newText);
            // Day 3 — findIndex() to confirm item exists
            const idx = todos.findIndex(t => t.id === id);
            if (idx === -1) return;
            todos = todos.map(t =>
                t.id === id ? { ...t, text: trimmed } : t
            );
            saveTodos();
        } catch (err) {
            if (err instanceof ValidationError) {
                render(); // revert
            } else {
                throw err;
            }
        }
    }

    function clearCompleted() {
        // Day 3 — some() guard, filter() removal
        if (!todos.some(t => t.completed)) return;
        todos = todos.filter(t => !t.completed);
        saveTodos();
    }

    function toggleAll() {
        // Day 3 — every() to check state, map() + spread
        const allDone = todos.every(t => t.completed);
        todos = todos.map(t => ({ ...t, completed: !allDone }));
        saveTodos();
    }

    // ---- Derived data (Day 3 — reduce, filter, every) ----
    function getStats() {
        return todos.reduce(
            (acc, t) => {
                t.completed ? acc.completed++ : acc.active++;
                if (t.priority === 'high' && !t.completed) acc.high++;
                return acc;
            },
            { active: 0, completed: 0, high: 0 }
        );
    }

    function getFilteredTodos() {
        // Day 4 — Map lookup instead of if/else chain
        const predicate = filterMap.get(currentFilter) ?? filterMap.get('all');

        // Day 2 — string methods: toLowerCase, includes for search
        return todos.filter(t => {
            const matchesFilter = predicate(t);
            const matchesSearch = searchQuery
                ? t.text.toLowerCase().includes(searchQuery.toLowerCase())
                : true;
            return matchesFilter && matchesSearch;
        });
    }

    // ---- Unique priority tags using Set (Day 4 — Set) ----
    function getUniquePriorities() {
        return [...new Set(todos.map(t => t.priority))];
    }

    // ---- Rendering (Day 2 — template literals; Day 3 — map + join) ----
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function renderTodoItem(todo) {
        // Day 1 — template literals; Day 3 — destructuring
        const { id, text, completed, priority } = todo;
        const priorityTag = priority === 'high'
            ? '<span class="priority-tag">High</span>'
            : '';

        return `
            <li class="todo-item${completed ? ' completed' : ''}${priority === 'high' ? ' high-priority' : ''}" data-id="${id}">
                <label class="checkbox-label">
                    <input type="checkbox" class="todo-checkbox" ${completed ? 'checked' : ''}>
                </label>
                <div class="todo-content">
                    <span class="todo-text">${escapeHtml(text)}</span>
                    ${priorityTag}
                </div>
                <div class="item-actions">
                    <button class="edit-btn" aria-label="Edit task" title="Edit">✎</button>
                    <button class="delete-btn" aria-label="Delete task" title="Delete">&times;</button>
                </div>
            </li>
        `;
    }

    function renderHeaderStats(stats) {
        // Day 2 — template literals + ternary
        const { active, completed, high } = stats;
        dom.headerStats.innerHTML = `
            <span class="stat-pill"><span>${active}</span> active</span>
            <span class="stat-pill"><span>${completed}</span> done</span>
            ${high > 0 ? `<span class="stat-pill"><span>${high}</span> high priority</span>` : ''}
        `;
    }

    function render() {
        const filtered = getFilteredTodos();
        const stats = getStats();

        // Day 3 — map() + join() for rendering list
        dom.list.innerHTML = filtered.length
            ? filtered.map(renderTodoItem).join('')
            : '';

        // Empty state messaging (Day 2 — conditions)
        const isEmpty = filtered.length === 0;
        dom.emptyState.classList.toggle('hidden', !isEmpty);
        if (isEmpty) {
            if (searchQuery) {
                dom.emptyText.textContent = 'No tasks match your search';
                dom.emptyHint.textContent = 'Try a different keyword';
            } else if (currentFilter !== 'all') {
                dom.emptyText.textContent = 'No tasks here';
                dom.emptyHint.textContent = 'Switch filter or add a new task';
            } else {
                dom.emptyText.textContent = 'No tasks yet';
                dom.emptyHint.textContent = 'Add one above to get started';
            }
        }

        // Day 3 — reduce stats, ternary for singular/plural
        const { active } = stats;
        dom.itemsLeft.textContent = `${active} ${active === 1 ? 'item' : 'items'} left`;

        // Day 3 — every() for toggle-all button state
        const allDone = todos.length > 0 && todos.every(t => t.completed);
        dom.toggleAllBtn.classList.toggle('all-done', allDone);
        dom.toggleAllBtn.title = allDone ? 'Mark all active' : 'Mark all complete';

        renderHeaderStats(stats);
    }

    function setDate() {
        // Day 2 — toLocaleDateString (string formatting)
        dom.dateDisplay.textContent = new Date().toLocaleDateString(undefined, {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        });
    }

    // ---- Edit mode ----
    function activateEditMode(li) {
        const textEl = li.querySelector('.todo-text');
        const currentText = textEl.textContent;
        const id = Number(li.dataset.id);

        // Replace span with input
        const input = document.createElement('input');
        input.className = 'edit-input';
        input.value = currentText;
        textEl.replaceWith(input);
        input.focus();
        // Day 2 — select all text
        input.select();

        function commitEdit() {
            const newText = input.value.trim();
            editTodo(id, newText || currentText);
        }

        input.addEventListener('blur', commitEdit);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') input.blur();
            if (e.key === 'Escape') {
                input.value = currentText;
                input.blur();
            }
        });
    }

    // ---- Event binding (Day 3 — event delegation) ----
    function bindEvents() {
        dom.form.addEventListener('submit', (e) => {
            e.preventDefault();
            const priority = dom.prioritySelect.value;
            addTodo(dom.input.value, priority);
            dom.input.value = '';
            dom.prioritySelect.value = 'normal';
            dom.input.focus();
        });

        // Delegation — one listener handles all checkboxes (Day 3)
        dom.list.addEventListener('change', (e) => {
            if (!e.target.classList.contains('todo-checkbox')) return;
            const id = Number(e.target.closest('.todo-item')?.dataset.id);
            toggleTodo(id);
        });

        // Delegation — one listener handles edit and delete (Day 3)
        dom.list.addEventListener('click', (e) => {
            const li = e.target.closest('.todo-item');
            if (!li) return;
            const id = Number(li.dataset.id);

            if (e.target.closest('.delete-btn')) {
                deleteTodo(id);
            } else if (e.target.closest('.edit-btn')) {
                activateEditMode(li);
            }
        });

        // Double-click to edit (Day 2 — event handling)
        dom.list.addEventListener('dblclick', (e) => {
            const li = e.target.closest('.todo-item');
            if (li && e.target.classList.contains('todo-text')) {
                activateEditMode(li);
            }
        });

        // Filter buttons
        dom.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                dom.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.dataset.filter;
                render();
            });
        });

        dom.clearCompletedBtn.addEventListener('click', clearCompleted);
        dom.toggleAllBtn.addEventListener('click', toggleAll);

        // Search — Day 2 — string includes()
        dom.searchInput.addEventListener('input', (e) => {
            // Day 2 — string trim()
            searchQuery = e.target.value.trim();
            render();
        });
    }

    // ---- Public API ----
    function init() {
        todos = loadTodos();
        setDate();
        bindEvents();
        render();
    }

    return { init };
})();

document.addEventListener('DOMContentLoaded', TodoApp.init);

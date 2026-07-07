import { useState } from 'react';

export default function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleDoubleClick() {
    setEditText(todo.text);
    setEditing(true);
  }

  function handleSave() {
    if (editText.trim() && editText.trim() !== todo.text) {
      editTodo(todo._id, editText.trim());
    }
    setEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') setEditing(false);
  }

  const isHigh = todo.priority === 'high';

  return (
    <div
      className={`group flex items-center gap-3 px-4 py-3 rounded-lg border shadow-sm transition-colors ${
        isHigh
          ? 'bg-red-50 border-red-200'
          : 'bg-white border-gray-200 hover:border-gray-300'
      }`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo._id)}
        className="w-5 h-5 accent-black cursor-pointer"
      />

      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
            autoFocus
          />
        ) : (
          <span
            onDoubleClick={handleDoubleClick}
            className={`block cursor-default ${
              todo.completed ? 'line-through text-gray-400' : ''
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>

      {isHigh && (
        <span className="text-xs font-medium text-red-600 bg-red-100 px-2 py-0.5 rounded">
          High
        </span>
      )}

      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => { setEditText(todo.text); setEditing(true); }}
          className="p-1.5 text-gray-400 hover:text-black transition-colors"
          title="Edit"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 11l-2 2V9l8-8 2 2-8 8H9zm10 10H5v-6l2-2v6h10v-6l2 2v6z" />
          </svg>
        </button>
        <button
          onClick={() => deleteTodo(todo._id)}
          className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
          title="Delete"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

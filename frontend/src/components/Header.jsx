import { useState } from 'react';

export default function Header({ stats, todos, toggleAll }) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const allCompleted = todos.length > 0 && todos.every((t) => t.completed);

  return (
    <header className="bg-[#1a1a1a] text-white px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl sm:text-3xl font-bold">Todo App</h1>
          <button
            onClick={toggleAll}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              allCompleted ? 'bg-white text-[#1a1a1a]' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
            }`}
            title="Toggle all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </div>
        <p className="text-gray-400 text-sm mb-4">{today}</p>
        <div className="flex gap-3 text-sm">
          <span className="px-3 py-1 rounded-full bg-gray-700">
            Active: <strong>{stats.active}</strong>
          </span>
          <span className="px-3 py-1 rounded-full bg-gray-700">
            Done: <strong>{stats.completed}</strong>
          </span>
          <span className="px-3 py-1 rounded-full bg-gray-700">
            High: <strong>{stats.high}</strong>
          </span>
        </div>
      </div>
    </header>
  );
}

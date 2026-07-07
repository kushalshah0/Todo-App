import { useState } from 'react';

export default function TodoForm({ addTodo }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('normal');

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text.trim(), priority);
    setText('');
    setPriority('normal');
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
      >
        <option value="normal">Normal</option>
        <option value="high">High</option>
      </select>
      <button
        type="submit"
        className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-black"
      >
        Add
      </button>
    </form>
  );
}

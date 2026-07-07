const FILTERS = ['all', 'active', 'done', 'high'];

export default function FilterBar({ filter, setFilter, clearCompleted }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-md text-sm capitalize transition-all ${
              filter === f
                ? 'bg-white shadow-sm text-black font-medium'
                : 'text-gray-600 hover:text-black'
            }`}
          >
            {f === 'all' ? 'All' : f === 'done' ? 'Done' : f === 'high' ? 'High' : f}
          </button>
        ))}
      </div>
      <button
        onClick={clearCompleted}
        className="text-sm text-gray-500 hover:text-red-600 transition-colors"
      >
        Clear Done
      </button>
    </div>
  );
}

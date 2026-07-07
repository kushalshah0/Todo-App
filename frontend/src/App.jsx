import useTodos from './hooks/useTodos.js';
import Header from './components/Header.jsx';
import TodoForm from './components/TodoForm.jsx';
import SearchBar from './components/SearchBar.jsx';
import FilterBar from './components/FilterBar.jsx';
import TodoList from './components/TodoList.jsx';

export default function App() {
  const {
    todos,
    allTodos,
    stats,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    loading,
    error,
  } = useTodos();

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header stats={stats} todos={allTodos} toggleAll={toggleAll} />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {error && (
          <div className="mb-4 px-4 py-3 bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <TodoForm addTodo={addTodo} />
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <FilterBar filter={filter} setFilter={setFilter} clearCompleted={clearCompleted} />

        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading...</div>
        ) : (
          <TodoList
            todos={todos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
            filter={filter}
            searchQuery={searchQuery}
          />
        )}
      </main>
    </div>
  );
}

import TodoItem from './TodoItem.jsx';
import EmptyState from './EmptyState.jsx';

export default function TodoList({ todos, toggleTodo, deleteTodo, editTodo, filter, searchQuery }) {
  if (todos.length === 0) {
    return <EmptyState filter={filter} searchQuery={searchQuery} />;
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </div>
  );
}

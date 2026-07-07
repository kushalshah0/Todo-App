import { useState, useEffect, useMemo, useCallback, useRef } from 'react';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function useTodos() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const todosRef = useRef(todos);
  todosRef.current = todos;
  const mountedRef = useRef(false);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/todos`);
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to fetch todos');
      }
      const { todos } = await res.json();
      setTodos(todos);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      fetchTodos();
    }
  }, [fetchTodos]);

  const displayTodos = useMemo(() => {
    let result = todos;
    if (filter === 'active') result = result.filter((t) => !t.completed);
    else if (filter === 'done') result = result.filter((t) => t.completed);
    else if (filter === 'high') result = result.filter((t) => t.priority === 'high');
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((t) => t.text.toLowerCase().includes(q));
    }
    return result;
  }, [todos, filter, searchQuery]);

  const stats = useMemo(() => ({
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
    high: todos.filter((t) => t.priority === 'high').length,
  }), [todos]);

  const addTodo = useCallback(async (text, priority) => {
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, priority }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to add todo');
      }
      const { todo } = await res.json();
      setTodos((prev) => [todo, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const toggleTodo = useCallback(async (id) => {
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/todos/${id}/toggle`, { method: 'PATCH' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to toggle todo');
      }
      const { todo: updated } = await res.json();
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const deleteTodo = useCallback(async (id) => {
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/todos/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to delete todo');
      }
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const editTodo = useCallback(async (id, text) => {
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to update todo');
      }
      const { todo: updated } = await res.json();
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const clearCompleted = useCallback(async () => {
    if (todosRef.current.filter((t) => t.completed).length === 0) return;
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/todos/clear-completed`, { method: 'PATCH' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to clear completed');
      }
      setTodos((prev) => prev.filter((t) => !t.completed));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const toggleAll = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/todos/toggle-all`, { method: 'PATCH' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to toggle all');
      }
      const allCompleted = todosRef.current.every((t) => t.completed);
      const target = !allCompleted;
      setTodos((prev) => prev.map((t) => ({ ...t, completed: target })));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  return {
    todos: displayTodos,
    allTodos: todos,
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
  };
}

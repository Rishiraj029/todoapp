'use client';

import { useState, useEffect } from 'react';
import { fetchTodos, addTodo, updateTodo, deleteTodo } from '@/lib/api';

export default function TodoApp() {
  const [todos, setTodos] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState('');

  useEffect(() => {
    fetchTodos().then((data) => {
      setTodos(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTitle = inputValue.trim();
    setInputValue('');
    try {
      const created = await addTodo(newTitle);
      setTodos((prev) => [created, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggle = async (id: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    try {
      await updateTodo(id, { completed: newStatus });
      setTodos((prev) => prev.map((t) => (t._id === id ? { ...t, completed: newStatus } : t)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (id: string, currentText: string) => {
    setEditingId(id);
    setEditingValue(currentText);
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditingValue(e.target.value);
  };

  const handleEditSave = async (id: string) => {
    try {
      await updateTodo(id, { text: editingValue });
      setTodos((prev) => prev.map((t) => (t._id === id ? { ...t, text: editingValue } : t)));
      setEditingId(null);
      setEditingValue('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditingValue('');
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="w-full max-w-xl mx-auto mt-12 px-4 sm:px-6">
      <div className="bg-white dark:bg-neutral-900 shadow-sm border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-neutral-100 dark:border-neutral-800">
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 mb-1">
            Tasks
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {activeCount} {activeCount === 1 ? 'task' : 'tasks'} remaining
          </p>

          <form onSubmit={handleAdd} className="mt-6 flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-neutral-100 transition-shadow"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-900 disabled:opacity-50 disabled:cursor-not-allowed px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              Add
            </button>
          </form>
        </div>

        <ul className="divide-y divide-neutral-100 dark:divide-neutral-800/50 max-h-[60vh] overflow-y-auto">
          {loading ? (
            <li className="p-8 text-center text-sm text-neutral-500 dark:text-neutral-400">Loading...</li>
          ) : todos.length === 0 ? (
            <li className="p-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
              No tasks yet. Add one above!
            </li>
          ) : (
            todos.map((todo) => (
              <li
                key={todo._id}
                className="group flex items-center justify-between p-4 hover:bg-neutral-50 dark:hover:bg-neutral-950/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleToggle(todo._id, todo.completed)}
                    className={`shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                      todo.completed
                        ? 'bg-neutral-900 border-neutral-900 dark:bg-neutral-100 dark:border-neutral-100 text-white dark:text-neutral-900'
                        : 'border-neutral-300 dark:border-neutral-700 text-transparent hover:border-neutral-400 dark:hover:border-neutral-500'
                    }`}
                  >
                    <svg
                      className="w-3 h-3 fill-current"
                      viewBox="0 0 12 10"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M4.286 9.429L0 5.143l1.143-1.143L4.286 7.143 10.857.571 12 1.714z" />
                    </svg>
                  </button>
                  {editingId === todo._id ? (
                    <>
                      <input
                        type="text"
                        value={editingValue}
                        onChange={handleEditChange}
                        className="text-sm px-2 py-1 border rounded mr-2"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleEditSave(todo._id);
                          if (e.key === 'Escape') handleEditCancel();
                        }}
                      />
                      <button onClick={() => handleEditSave(todo._id)} className="text-xs px-2 py-1 bg-green-500 text-white rounded mr-1">Save</button>
                      <button onClick={handleEditCancel} className="text-xs px-2 py-1 bg-gray-300 text-black rounded">Cancel</button>
                    </>
                  ) : (
                    <span
                      className={`text-sm transition-all duration-200 ${
                        todo.completed
                          ? 'text-neutral-400 dark:text-neutral-500 line-through'
                          : 'text-neutral-700 dark:text-neutral-200'
                      }`}
                      onDoubleClick={() => handleEdit(todo._id, todo.text)}
                      style={{ cursor: 'pointer' }}
                      title="Double click to edit"
                    >
                      {todo.text}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(todo._id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-neutral-400 hover:text-red-500 dark:hover:text-red-400 transition-all rounded-md hover:bg-red-50 dark:hover:bg-red-950/30"
                  aria-label="Delete task"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

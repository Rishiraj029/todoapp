// This file contains API functions to interact with the backend

export async function fetchTodos() {
  const res = await fetch('/api/todos');
  return res.json();
}

export async function addTodo(text) {
  const res = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  return res.json();
}

export async function updateTodo(id, updates) {
  // Try new update endpoint
  const res = await fetch('/api/todos/update', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...updates }),
  });
  if (res.ok) return res.json();
  // fallback to PATCH for backward compatibility
  const fallback = await fetch(`/api/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return fallback.json();
}

export async function deleteTodo(id) {
  const res = await fetch(`/api/todos/${id}`, {
    method: 'DELETE' });
  return res.json();
}




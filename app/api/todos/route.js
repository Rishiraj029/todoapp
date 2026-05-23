
import { connectToDatabase } from '@/lib/mongodb';
import Todo from '@/model/Todo';

export async function GET(request) {
  await connectToDatabase();
  const todos = await Todo.find({}).sort({ createdAt: -1 });
  return new Response(JSON.stringify(todos), {
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST(request) {
  await connectToDatabase();
  const body = await request.json();
  const todo = await Todo.create({ text: body.text });
  return new Response(JSON.stringify(todo), {
    headers: { 'Content-Type': 'application/json' },
  });
}

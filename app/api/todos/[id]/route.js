import { connectToDatabase } from '@/lib/mongodb';
import Todo from '@/model/Todo';

export async function PATCH(request, { params }) {
  await connectToDatabase();
  const { id } = await params;
  const body = await request.json();
  await Todo.findByIdAndUpdate(id, { $set: { ...body } });
  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function DELETE(request, { params }) {
  await connectToDatabase();
  const { id } = await params;
  await Todo.findByIdAndDelete(id);
  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
}

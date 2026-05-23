import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Todo from "@/model/Todo";

export async function PUT(req) {
  const { id, text, completed } = await req.json();
  await dbConnect();
  const todo = await Todo.findById(id);
  if (!todo) {
    return NextResponse.json({ message: "Todo not found" }, { status: 404 });
  }
  if (text !== undefined) todo.text = text;
  if (completed !== undefined) todo.completed = completed;
  await todo.save();
  return NextResponse.json({ message: "Todo updated", todo });
}

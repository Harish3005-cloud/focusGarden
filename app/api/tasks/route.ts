import { NextResponse, NextRequest } from 'next/server';
import { connectToDB } from '@/lib/db';
import Task from '@/models/Task.model';
import jwt from 'jsonwebtoken';

function getUserIdFromRequest(request: NextRequest): string | null {
  const cookieToken = request.cookies.get('token')?.value;
  const header = request.headers.get('authorization');
  const bearer = header?.startsWith('Bearer ') ? header.slice(7) : undefined;
  const token = cookieToken || bearer;
  if (!token || !process.env.JWT_SECRET) return null;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET) as { userId: string };
    return payload.userId;
  } catch {
    return null;
  }
}

const isMock = () => process.env.NEXT_PUBLIC_MOCK === '1';
let mockTasks: Array<{ _id: string; userId: string; title: string; isCompleted: boolean; createdAt: Date }> = [
  { _id: '1', userId: 'mock_user', title: 'Chapter 4 Reading', isCompleted: false, createdAt: new Date() },
  { _id: '2', userId: 'mock_user', title: 'Calculus Problem Set', isCompleted: false, createdAt: new Date() },
  { _id: '3', userId: 'mock_user', title: 'History Essay Outline', isCompleted: true, createdAt: new Date() },
];

export async function GET(request: NextRequest) {
  try {
    if (isMock()) {
      const tasks = mockTasks.filter((t) => t.userId === 'mock_user');
      return NextResponse.json(tasks);
    }

    const userId = getUserIdFromRequest(request);
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await connectToDB();
    const tasks = await Task.find({ userId }).sort({ createdAt: -1 });
    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title } = body || {};
    if (!title) return NextResponse.json({ error: 'Title is required' }, { status: 400 });

    if (isMock()) {
      const newTask = {
        _id: Math.random().toString(36).slice(2),
        userId: 'mock_user',
        title,
        isCompleted: false,
        createdAt: new Date(),
      };
      mockTasks.unshift(newTask);
      return NextResponse.json(newTask, { status: 201 });
    }

    const userId = getUserIdFromRequest(request);
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await connectToDB();
    const newTask = await Task.create({ title, userId, isCompleted: false });
    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
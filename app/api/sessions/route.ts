import { NextRequest, NextResponse } from 'next/server';
import { connectToDB } from '@/lib/db';
import StudySession from '@/models/StudySession.model';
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
let mockSessions: Array<{ _id: string; userId: string; duration: number; stressAlerts: number; focusAlerts: number; createdAt: Date }>= [
  { _id: 's1', userId: 'mock_user', duration: 1500, stressAlerts: 1, focusAlerts: 0, createdAt: new Date(Date.now() - 86400000 * 2) },
  { _id: 's2', userId: 'mock_user', duration: 2400, stressAlerts: 0, focusAlerts: 2, createdAt: new Date(Date.now() - 86400000) },
];

export async function GET(request: NextRequest) {
  try {
    if (isMock()) {
      const sessions = mockSessions.filter((s) => s.userId === 'mock_user').sort((a,b)=> b.createdAt.getTime()-a.createdAt.getTime());
      return NextResponse.json(sessions);
    }

    const userId = getUserIdFromRequest(request);
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await connectToDB();
    const sessions = await StudySession.find({ userId }).sort({ createdAt: -1 });
    return NextResponse.json(sessions);
  } catch (err) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { duration, stressAlerts, focusAlerts } = body || {};
    if (typeof duration !== 'number') return NextResponse.json({ error: 'duration is required' }, { status: 400 });

    if (isMock()) {
      const session = {
        _id: Math.random().toString(36).slice(2),
        userId: 'mock_user',
        duration,
        stressAlerts: Number(stressAlerts) || 0,
        focusAlerts: Number(focusAlerts) || 0,
        createdAt: new Date(),
      };
      mockSessions.unshift(session);
      return NextResponse.json(session, { status: 201 });
    }

    const userId = getUserIdFromRequest(request);
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await connectToDB();
    const session = await StudySession.create({ duration, stressAlerts: Number(stressAlerts) || 0, focusAlerts: Number(focusAlerts) || 0, userId });
    return NextResponse.json(session, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

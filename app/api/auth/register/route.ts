import { NextRequest, NextResponse } from 'next/server';
import { connectToDB } from '@/lib/db';
import User from '@/models/User.model';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body || {};
    if (!email || !password) return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });

    await connectToDB();

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return NextResponse.json({ error: 'User already exists' }, { status: 409 });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email: email.toLowerCase(), password: hash });

    const token = jwt.sign({ userId: user._id.toString(), email: user.email }, process.env.JWT_SECRET as string, { expiresIn: '7d' });

    const res = NextResponse.json({ user: { id: user._id, email: user.email } }, { status: 201 });
    res.cookies.set('token', token, { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 7 });
    return res;
  } catch (err) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

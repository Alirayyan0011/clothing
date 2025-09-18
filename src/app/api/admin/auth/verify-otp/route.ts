import { NextRequest, NextResponse } from 'next/server';
import { generateToken } from '@/src/lib/auth';

const otpStore = new Map<string, { otp: string; expiresAt: Date }>();

export async function POST(request: NextRequest) {
  try {
    const { email, otp } = await request.json();

    if (email !== process.env.ADMIN_OTP_EMAIL) {
      return NextResponse.json(
        { error: 'Unauthorized email' },
        { status: 401 }
      );
    }

    const storedOTP = otpStore.get(email);

    if (!storedOTP) {
      return NextResponse.json(
        { error: 'OTP not found or expired' },
        { status: 400 }
      );
    }

    if (storedOTP.expiresAt < new Date()) {
      otpStore.delete(email);
      return NextResponse.json(
        { error: 'OTP expired' },
        { status: 400 }
      );
    }

    if (storedOTP.otp !== otp) {
      return NextResponse.json(
        { error: 'Invalid OTP' },
        { status: 400 }
      );
    }

    otpStore.delete(email);

    const token = generateToken({
      email,
      role: 'admin',
      id: 'admin'
    });

    const response = NextResponse.json({
      message: 'Admin login successful',
      user: { email, role: 'admin' },
    });

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error('Verify OTP error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
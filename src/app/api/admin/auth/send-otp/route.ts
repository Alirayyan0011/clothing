import { NextRequest, NextResponse } from 'next/server';
import { generateOTP } from '@/src/lib/utils';
import { sendAdminOTP } from '@/src/lib/email';

const otpStore = new Map<string, { otp: string; expiresAt: Date }>();

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (email !== process.env.ADMIN_OTP_EMAIL) {
      return NextResponse.json(
        { error: 'Unauthorized email' },
        { status: 401 }
      );
    }

    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    otpStore.set(email, { otp, expiresAt });

    await sendAdminOTP(otp);

    return NextResponse.json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Send OTP error:', error);
    return NextResponse.json(
      { error: 'Failed to send OTP' },
      { status: 500 }
    );
  }
}
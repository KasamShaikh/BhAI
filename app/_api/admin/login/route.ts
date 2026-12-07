import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { generateToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const ADMIN_USER = process.env.ADMIN_USER;
    const ADMIN_PASS = process.env.ADMIN_PASS;
    if (!ADMIN_USER || !ADMIN_PASS) {
      return NextResponse.json(
        { error: "Admin login is not configured." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    // Constant-time comparison
    const userMatch =
      username.length === ADMIN_USER.length &&
      crypto.timingSafeEqual(Buffer.from(username), Buffer.from(ADMIN_USER));
    const passMatch =
      password.length === ADMIN_PASS.length &&
      crypto.timingSafeEqual(Buffer.from(password), Buffer.from(ADMIN_PASS));

    if (!userMatch || !passMatch) {
      return NextResponse.json(
        { error: "Invalid credentials." },
        { status: 401 }
      );
    }

    const token = generateToken(username);

    return NextResponse.json({ token }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}

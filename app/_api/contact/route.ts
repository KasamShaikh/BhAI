import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, linkedin, query } = body;

    // Validate required fields
    if (!name || !email || !query) {
      return NextResponse.json(
        { error: "Name, email, and your query are required." },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // LinkedIn URL validation (optional field)
    if (linkedin && linkedin.trim() !== "") {
      try {
        const url = new URL(linkedin);
        if (!url.hostname.includes("linkedin.com")) {
          return NextResponse.json(
            { error: "Please provide a valid LinkedIn URL." },
            { status: 400 }
          );
        }
      } catch {
        return NextResponse.json(
          { error: "Please provide a valid LinkedIn URL." },
          { status: 400 }
        );
      }
    }

    // Save to database
    const db = getDb();
    const stmt = db.prepare(
      "INSERT INTO inquiries (name, email, linkedin, query) VALUES (?, ?, ?, ?)"
    );
    stmt.run(name.trim(), email.trim(), linkedin?.trim() || null, query.trim());

    // Send email notification
    try {
      const transporter = nodemailer.createTransport({
        host: "smtp-mail.outlook.com",
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS || "",
        },
      });

      await transporter.sendMail({
        from: `"Bhai Website" <${process.env.EMAIL_USER}>`,
        to: "bhai.community@outlook.com",
        replyTo: email.trim(),
        subject: `New Inquiry from ${name.trim()} | #AskBhai`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #1a1128; color: #f4f4f5; border-radius: 16px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #7c3aed, #f97316); padding: 24px; text-align: center;">
              <h1 style="margin: 0; font-size: 24px; color: white;">New Inquiry — #AskBhai 💜</h1>
            </div>
            <div style="padding: 32px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 0; color: #a78bfa; font-weight: bold; width: 140px;">Name</td>
                  <td style="padding: 12px 0; color: #f4f4f5;">${name.trim()}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; color: #a78bfa; font-weight: bold;">Email</td>
                  <td style="padding: 12px 0; color: #f4f4f5;">${email.trim()}</td>
                </tr>
                ${linkedin ? `<tr>
                  <td style="padding: 12px 0; color: #a78bfa; font-weight: bold;">LinkedIn</td>
                  <td style="padding: 12px 0;"><a href="${linkedin.trim()}" style="color: #f97316;">${linkedin.trim()}</a></td>
                </tr>` : ""}
                <tr>
                  <td style="padding: 12px 0; color: #a78bfa; font-weight: bold; vertical-align: top;">Query</td>
                  <td style="padding: 12px 0; color: #f4f4f5; line-height: 1.6;">${query.trim()}</td>
                </tr>
              </table>
            </div>
            <div style="padding: 16px 32px; background: #0f0a1a; text-align: center; color: #71717a; font-size: 12px;">
              Sent from bhai.ai contact form
            </div>
          </div>
        `,
      });
    } catch (emailError) {
      // Log email error but don't fail the request — data is saved to DB
      console.error("Email sending failed:", emailError);
    }

    return NextResponse.json(
      { message: "Your message has been received! Bhai will get back to you soon. 💜" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}

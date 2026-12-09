import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

type ContactBody = {
  name: string;
  email: string;
  message: string;
};

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const contactTo = process.env.CONTACT_TO_EMAIL;
const contactFrom =
  process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  let body: ContactBody;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const { name, email, message } = body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { error: "Name, email and message are required." },
      { status: 422 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 422 }
    );
  }

  if (message.trim().length < 10) {
    return NextResponse.json(
      { error: "Message must be at least 10 characters." },
      { status: 422 }
    );
  }

  const submission = {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
  };

  // Email delivery is configured with BOTH env vars. If only one is present
  // the deployment is misconfigured — fail loudly instead of losing messages.
  if (resend && contactTo) {
    try {
      const { error } = await resend.emails.send({
        from: contactFrom,
        to: [contactTo],
        replyTo: submission.email,
        subject: `New portfolio message from ${submission.name}`,
        text: `From: ${submission.name} <${submission.email}>\n\n${submission.message}`,
      });

      if (error) {
        console.error("[contact] Resend rejected the message:", error);
        return NextResponse.json(
          { error: "Message could not be sent. Please email directly." },
          { status: 502 }
        );
      }
    } catch (err) {
      console.error("[contact] Resend request failed:", err);
      return NextResponse.json(
        { error: "Message could not be sent. Please email directly." },
        { status: 502 }
      );
    }
  } else if (resend || contactTo) {
    console.error(
      "[contact] Incomplete email config: RESEND_API_KEY and CONTACT_TO_EMAIL must both be set."
    );
    return NextResponse.json(
      { error: "Contact form is not configured correctly." },
      { status: 500 }
    );
  } else {
    // Local/dev fallback: no Resend credentials — log the submission instead.
    console.log("[contact] No email provider configured; logging submission.", {
      ...submission,
      timestamp: new Date().toISOString(),
    });
  }

  return NextResponse.json(
    { success: true, message: "Message received." },
    { status: 200 }
  );
}

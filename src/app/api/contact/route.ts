import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

type Payload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

function validate(body: Payload): { name: string; email: string; message: string } | string {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || name.length > 100) return 'Invalid name';
  if (!email || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Invalid email';
  }
  if (!message || message.length > 5000) return 'Invalid message';

  return { name, email, message };
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = validate(body);
  if (typeof parsed === 'string') {
    return Response.json({ error: parsed }, { status: 400 });
  }

  const { name, email, message } = parsed;

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD, MAIL_FROM, MAIL_TO } =
    process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !MAIL_FROM || !MAIL_TO) {
    console.error('[contact] Missing SMTP env vars');
    return Response.json({ error: 'Mail service not configured' }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: SMTP_SECURE === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });

  try {
    await transporter.sendMail({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: email,
      subject: `[Portfolio] ${name}`,
      text: `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`,
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error('[contact] Mail send failed', e);
    return Response.json({ error: 'Mail send failed' }, { status: 500 });
  }
}

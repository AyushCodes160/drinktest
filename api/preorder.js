// POST /api/preorder — reserves a pack for an email address (no payment).
// Runs as a Vercel Function in production and through a Vite middleware in `npm run dev`.
//
// Env:
//   DATABASE_URL          Postgres connection string (Neon via the Vercel Marketplace sets this).
//                         Without it, local dev saves to .preorders.local.json instead.
//   RESEND_API_KEY        Optional. Sends a confirmation email on the first reservation per address.
//   PREORDER_FROM_EMAIL   Required with RESEND_API_KEY, e.g. "ALXR <hello@yourdomain.com>".
import { BRAND, PREORDER } from '../src/config.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY = 2_000;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export async function POST(request) {
  let input;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return json({ error: 'Request too large.' }, 413);
    input = JSON.parse(text);
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  // Honeypot: real visitors never see or fill this field.
  if (input.company) return json({ ok: true, status: 'created' });

  const email = String(input.email ?? '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }
  const pack = PREORDER.packs.find((p) => p.id === String(input.pack ?? ''));
  if (!pack) return json({ error: 'Please choose a pack.' }, 400);

  const priceCents = Math.round(pack.price * (1 - PREORDER.discount) * 100);

  let created;
  try {
    const store = await getStore();
    created = await store.save({ email, pack: pack.id, priceCents });
  } catch (err) {
    console.error('preorder: save failed', err);
    return json({ error: 'We could not save your reservation. Please try again.' }, 500);
  }

  // One confirmation per address, so the form cannot be used to spam someone's inbox.
  if (created) {
    try {
      await sendConfirmation(email, pack, priceCents);
    } catch (err) {
      console.error('preorder: confirmation email failed', err);
    }
  }

  return json({ ok: true, status: created ? 'created' : 'updated' });
}

let storePromise;
function getStore() {
  storePromise ??= (process.env.DATABASE_URL ? postgresStore() : localStore()).catch((err) => {
    storePromise = undefined;
    throw err;
  });
  return storePromise;
}

async function postgresStore() {
  const { neon } = await import('@neondatabase/serverless');
  const sql = neon(process.env.DATABASE_URL);
  await sql`
    CREATE TABLE IF NOT EXISTS preorders (
      email       text PRIMARY KEY,
      pack        text NOT NULL,
      price_cents integer NOT NULL,
      currency    text NOT NULL,
      created_at  timestamptz NOT NULL DEFAULT now(),
      updated_at  timestamptz NOT NULL DEFAULT now()
    )`;
  return {
    async save({ email, pack, priceCents }) {
      const [row] = await sql`
        INSERT INTO preorders (email, pack, price_cents, currency)
        VALUES (${email}, ${pack}, ${priceCents}, ${PREORDER.currency})
        ON CONFLICT (email) DO UPDATE
          SET pack = EXCLUDED.pack, price_cents = EXCLUDED.price_cents, updated_at = now()
        RETURNING (xmax = 0) AS created`;
      return row.created;
    },
  };
}

// Dev-only fallback so the form works before a database is connected.
async function localStore() {
  if (process.env.VERCEL) throw new Error('DATABASE_URL is not set');
  const { readFile, writeFile } = await import('node:fs/promises');
  const file = new URL('../.preorders.local.json', import.meta.url);
  return {
    async save({ email, pack, priceCents }) {
      const rows = JSON.parse(await readFile(file, 'utf8').catch(() => '{}'));
      const now = new Date().toISOString();
      const created = !rows[email];
      rows[email] = { pack, priceCents, currency: PREORDER.currency, createdAt: rows[email]?.createdAt ?? now, updatedAt: now };
      await writeFile(file, JSON.stringify(rows, null, 2));
      return created;
    },
  };
}

async function sendConfirmation(email, pack, priceCents) {
  const { RESEND_API_KEY, PREORDER_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !PREORDER_FROM_EMAIL) return;

  const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: PREORDER.currency }).format(priceCents / 100);
  const off = Math.round(PREORDER.discount * 100);
  const text = [
    `Thanks for pre-ordering ${BRAND}.`,
    '',
    `We've reserved a ${pack.label} (${pack.detail}) for you at the early-bird price of ${price} (${off}% off).`,
    `Nothing has been charged. Before the first batch ships we'll email you your ${off}% code and a link to complete your order.`,
    '',
    'Changed your mind? Just reply to this email and we will cancel your reservation.',
  ].join('\n');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: PREORDER_FROM_EMAIL, to: email, subject: `Your ${BRAND} pre-order is reserved`, text }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

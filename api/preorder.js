// POST /api/preorder — reserves a pack for an email address (no payment).
// Runs as a Vercel Function in production and through a Vite middleware in `npm run dev`.
//
// Env:
//   DATABASE_URL           Postgres connection string (Neon via the Vercel Marketplace sets this).
//                          Without it, local dev saves to .preorders.local.json instead.
//   RESEND_API_KEY         Sends email through Resend (resend.com). Needed for both emails below.
//   PREORDER_NOTIFY_EMAIL  Inbox that gets an email for every pre-order (new or changed).
//                          Until a domain is verified in Resend, this must be the Resend account's own email.
//   PREORDER_FROM_EMAIL    Sender, e.g. "Simplynogh <hello@simplynogh.com>" on a verified domain.
//                          Without it, only the owner notification is sent (from onboarding@resend.dev);
//                          customer confirmations need a verified domain.
//
// On Vercel, at least one of DATABASE_URL or PREORDER_NOTIFY_EMAIL must be set. With no database,
// the notification email is the only record, so a failed send is reported to the visitor as an error.
import { checkBotId } from 'botid/server';
import { BRAND, PREORDER } from '../src/config.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY = 2_000;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export async function POST(request) {
  // Vercel BotID: the page (src/main.jsx) attaches a challenge to this request. Bots are
  // stopped before anything is saved or emailed. If the check itself errors, let the
  // request through rather than lose a real customer; the honeypot still applies.
  try {
    const { isBot } = await checkBotId({ advancedOptions: { headers: Object.fromEntries(request.headers) } });
    if (isBot) return json({ error: 'Please try again from your browser.' }, 403);
  } catch (err) {
    console.error('preorder: bot check failed', err);
  }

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

  // Prices can be unset before launch; 0 is stored then and the emails say it's to be announced.
  const priceCents = pack.price == null ? 0 : Math.round(pack.price * (1 - PREORDER.discount) * 100);

  const saveFailed = () => json({ error: 'We could not save your reservation. Please try again.' }, 500);

  let store;
  let created = true; // without a database every sign-up counts as new
  try {
    store = await getStore();
    if (store) created = await store.save({ email, pack: pack.id, priceCents });
    else if (!ownerInbox()) throw new Error('Set DATABASE_URL or PREORDER_NOTIFY_EMAIL (with RESEND_API_KEY)');
  } catch (err) {
    console.error('preorder: save failed', err);
    return saveFailed();
  }

  try {
    await notifyOwner(email, pack, priceCents, created);
  } catch (err) {
    console.error('preorder: owner notification failed', err);
    if (!store) return saveFailed(); // the email was the only record
  }

  // One confirmation per address, so the form cannot be used to spam someone's inbox.
  if (store && created) {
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
  // On Vercel without a database there is no store; the owner notification is the record.
  if (!process.env.DATABASE_URL && process.env.VERCEL) return Promise.resolve(null);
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

const formatPrice = (cents) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: PREORDER.currency }).format(cents / 100);

function ownerInbox() {
  const { RESEND_API_KEY, PREORDER_NOTIFY_EMAIL } = process.env;
  return RESEND_API_KEY && PREORDER_NOTIFY_EMAIL ? PREORDER_NOTIFY_EMAIL : null;
}

async function sendEmail(message) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify(message),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

// Emails the brand's inbox about every pre-order. Reply-To is the customer, so hitting
// Reply in Gmail writes straight back to them.
async function notifyOwner(email, pack, priceCents, created) {
  const to = ownerInbox();
  if (!to) return;
  const when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
  const text = [
    created ? `New ${BRAND} pre-order.` : `A customer changed their ${BRAND} pre-order.`,
    '',
    `Email:  ${email}`,
    `Pack:   ${pack.label} (${pack.detail})`,
    priceCents
      ? `Price:  ${formatPrice(priceCents)} after ${Math.round(PREORDER.discount * 100)}% early-bird discount`
      : `Price:  not set yet (${Math.round(PREORDER.discount * 100)}% early-bird discount promised)`,
    `Time:   ${when} IST`,
    '',
    'No payment was taken. Reply to this email to write to the customer.',
  ].join('\n');
  await sendEmail({
    from: process.env.PREORDER_FROM_EMAIL || `${BRAND} Pre-orders <onboarding@resend.dev>`,
    to,
    reply_to: email,
    subject: `${created ? 'New' : 'Updated'} pre-order: ${pack.label}, ${email}`,
    text,
  });
}

async function sendConfirmation(email, pack, priceCents) {
  const { RESEND_API_KEY, PREORDER_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !PREORDER_FROM_EMAIL) return;

  const off = Math.round(PREORDER.discount * 100);
  const priceLine = priceCents
    ? `at the early-bird price of ${formatPrice(priceCents)} (${off}% off)`
    : `with ${off}% off your first order (we'll announce the price before launch)`;
  const text = [
    `Thanks for pre-ordering ${BRAND}.`,
    '',
    `We've reserved a ${pack.label} (${pack.detail}) for you ${priceLine}.`,
    `Nothing has been charged. Before the first batch ships we'll email you your ${off}% code and a link to complete your order.`,
    '',
    'Changed your mind? Just reply to this email and we will cancel your reservation.',
  ].join('\n');

  await sendEmail({ from: PREORDER_FROM_EMAIL, to: email, subject: `Your ${BRAND} pre-order is reserved`, text });
}

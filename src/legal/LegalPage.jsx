import { Logo } from '../components/Navbar';
import { BRAND, LEGAL, PREORDER } from '../config';

const PLACEHOLDERS = {
  companyName: 'company legal name',
  address: 'registered office address',
  city: 'city',
  contactEmail: 'contact email',
  grievanceOfficer: 'grievance officer name',
  fssaiLicence: 'FSSAI licence number',
  deliveryArea: 'delivery area',
};

const missing = Object.keys(PLACEHOLDERS).filter((k) => !LEGAL[k]);

// A company detail from LEGAL, or a highlighted blank while it is still missing.
function F({ k }) {
  if (LEGAL[k]) {
    return k === 'contactEmail' ? <a href={`mailto:${LEGAL[k]}`}>{LEGAL[k]}</a> : LEGAL[k];
  }
  return <mark className="rounded bg-[#fbe7a1] px-1 text-ink">[{PLACEHOLDERS[k]}]</mark>;
}

const company = <F k="companyName" />;
const email = <F k="contactEmail" />;
const off = `${Math.round(PREORDER.discount * 100)}%`;

function Privacy() {
  return (
    <>
      <h1>Privacy policy</h1>
      <p className="lede">
        This policy explains what we collect when you pre-order {BRAND}, why, and what you can ask us to do with it.
        It is written to meet India's Digital Personal Data Protection Act, 2023.
      </p>

      <h2>Who we are</h2>
      <p>
        {BRAND} is a brand of {company}, <F k="address" /> ("we", "us"). We decide how your personal data is used,
        which makes us the Data Fiduciary under the Act.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>When you pre-order:</strong> your email address, the pack you chose and the time you reserved it.</li>
        <li><strong>When you visit:</strong> anonymous page-view statistics (pages viewed, country, device type) through Vercel Web Analytics. It does not use cookies and does not identify you.</li>
        <li><strong>For security:</strong> our hosting provider processes your IP address and browser details to deliver the site and to block automated spam on the pre-order form.</li>
      </ul>
      <p>We do not collect payment details. No payment is taken for a pre-order.</p>

      <h2>Why we use it</h2>
      <ul>
        <li>To hold your reservation and email you about it.</li>
        <li>To send your {off} early-bird code and a link to complete your order before the first batch ships.</li>
        <li>To tell you when {BRAND} launches.</li>
        <li>To keep the form free of spam and abuse.</li>
      </ul>
      <p>
        We use your data on the basis of the consent you give by submitting the pre-order form. We do not sell it, and
        we do not use it for advertising by anyone else.
      </p>

      <h2>Who we share it with</h2>
      <p>Only with the services that run the pre-order system for us, and only for that purpose:</p>
      <ul>
        <li><strong>Vercel</strong>: website hosting, visit statistics and spam protection.</li>
        <li><strong>Neon</strong>: the database that stores pre-orders.</li>
        <li><strong>Resend</strong>: sending pre-order emails.</li>
      </ul>
      <p>
        These providers may store or process data on servers outside India. We may also disclose data where the law
        requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your pre-order until the first batch has shipped and for up to 12 months afterwards, unless you ask us to
        delete it sooner. If you become a customer, your order is then covered by this policy and the records the law
        requires us to keep.
      </p>

      <h2>Your rights</h2>
      <p>You can, at any time:</p>
      <ul>
        <li>ask for a summary of the personal data we hold about you;</li>
        <li>ask us to correct or update it;</li>
        <li>withdraw your consent and ask us to delete it, which also cancels your reservation;</li>
        <li>nominate someone to exercise these rights for you;</li>
        <li>raise a grievance with us.</li>
      </ul>
      <p>
        Email {email} and we will respond within 30 days. If you are not satisfied with our response, you can complain to
        the Data Protection Board of India.
      </p>

      <h2>Grievance officer</h2>
      <p>
        <F k="grievanceOfficer" />, {company}, <F k="address" />. Email: {email}.
      </p>

      <h2>Children</h2>
      <p>Pre-orders are for adults aged 18 and over. We do not knowingly collect data from children.</p>

      <h2>Changes</h2>
      <p>If we change this policy we will update this page and the date below, and email you if the change is significant.</p>
    </>
  );
}

function Terms() {
  return (
    <>
      <h1>Terms of pre-order</h1>
      <p className="lede">
        These terms apply when you reserve {BRAND} on this website. They are short because a pre-order is simple: you
        reserve, nothing is charged, and you decide later whether to buy.
      </p>

      <h2>Who you are dealing with</h2>
      <p>{BRAND} is sold by {company}, <F k="address" />. FSSAI licence: <F k="fssaiLicence" />.</p>

      <h2>What a pre-order is</h2>
      <ul>
        <li>A pre-order reserves a pack from our first batch for your email address. It is not a purchase.</li>
        <li>No payment is taken. You are not obliged to buy, and we are not obliged to sell until you complete an order and we confirm it.</li>
        <li>One reservation per email address. Submitting the form again with the same email changes your pack.</li>
      </ul>

      <h2>Price and discount</h2>
      <ul>
        <li>Your reservation gets {off} off your first order. Where a price is shown when you reserve, it already includes that discount; where it is not shown yet, we will announce it before launch.</li>
        <li>Before the first batch ships, we will email you a link to complete your order, with the final price including GST and any delivery charges. You can decide then.</li>
        <li>The discount applies to one order per email address and cannot be exchanged for cash.</li>
      </ul>

      <h2>Availability and delivery</h2>
      <ul>
        <li>The first batch is limited. Reservations are offered in the order they were made.</li>
        <li>We will deliver to <F k="deliveryArea" />. If we cannot deliver to you, we will tell you and cancel your reservation.</li>
        <li>Launch dates are our best estimate and may change. We will email you if they do.</li>
      </ul>

      <h2>Cancelling</h2>
      <p>
        You can cancel at any time before you complete your order. Reply to any of our emails or write to {email}.
        Since nothing has been charged, there is nothing to refund.
      </p>

      <h2>About the product</h2>
      <p>
        {BRAND} is a food product, not a medicine, and is not intended to diagnose, treat or prevent any disease. Check
        the ingredients if you have allergies, and ask a doctor before use if you are pregnant, breastfeeding or have a
        medical condition. It is meant as a convenient meal, not as your only source of food. The ingredients and nutrition
        shown on this site describe the launch formula; the label on the pouch, including its allergen information, is the
        final reference.
      </p>

      <h2>Liability</h2>
      <p>
        If we cannot fulfil a reservation, our only obligation is to tell you and cancel it. Nothing in these terms limits
        rights you have under Indian consumer protection law.
      </p>

      <h2>Law and disputes</h2>
      <p>These terms are governed by the laws of India. Disputes are subject to the courts of <F k="city" />.</p>

      <h2>Contact</h2>
      <p>Questions about your pre-order: {email}.</p>
    </>
  );
}

export default function LegalPage({ doc }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 md:px-8">
          <Logo href="/" />
          <a href="/" className="text-sm text-muted transition-colors hover:text-ink">Back to {BRAND}</a>
        </div>
      </header>

      {missing.length > 0 && (
        <div className="border-b border-line bg-[#fdf6dc]">
          <p className="mx-auto max-w-3xl px-5 py-3 text-sm md:px-8">
            <strong>Draft.</strong> Highlighted company details still need to be filled in (in <code>LEGAL</code>,{' '}
            <code>src/config.js</code>) and the text reviewed before launch.
          </p>
        </div>
      )}

      <main className="legal mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
        {doc === 'terms' ? <Terms /> : <Privacy />}
        <p className="mt-12 border-t border-line pt-6 text-sm text-muted">Last updated {LEGAL.updated}.</p>
      </main>

      <footer className="border-t border-line">
        <nav aria-label="Legal" className="mx-auto flex max-w-3xl flex-wrap gap-x-8 gap-y-2 px-5 py-8 text-sm text-muted md:px-8">
          <a href="/" className="hover:text-ink">Home</a>
          <a href="/privacy" className="hover:text-ink">Privacy</a>
          <a href="/terms" className="hover:text-ink">Terms</a>
        </nav>
      </footer>
    </div>
  );
}

// Central place for brand copy and imagery — swap these to rebrand the page.

export const BRAND = 'Simply Nogh';
export const TAGLINE = ['Total sustenance.', 'Pure velocity.'];
export const DESCRIPTOR = 'All-in-one liquid nutrition';

// Reviews stay hidden until there are real, attributable ones (the current set is placeholder).
export const SHOW_REVIEWS = false;

export const NAV_LINKS = [
  { label: 'Nutrition', href: '#nutrition' },
  { label: 'Ingredients', href: '#ingredients' },
  ...(SHOW_REVIEWS ? [{ label: 'Reviews', href: '#reviews' }] : []),
];

export const INGREDIENTS = [
  { name: 'Microfiltered milk protein isolate', amount: '35 g', note: 'Cold-filtered whey and micellar casein: fast and slow amino acids in one pour.' },
  { name: 'Gluten-free oats & isomaltulose', amount: '34 g', note: 'Low-glycemic carbohydrates that release slowly. Zero refined sugar.' },
  { name: 'MCT & high-oleic sunflower oil', amount: '16 g', note: 'Clean fats for steady energy and fat-soluble vitamin uptake.' },
  { name: 'Digestive enzyme blend', amount: '250 mg', note: 'Protease, lactase and amylase so every gram is easy to digest.' },
  { name: 'Prebiotic fibre (acacia & inulin)', amount: '9 g', note: 'Feeds the gut microbiome and keeps you full for hours.' },
  { name: '26 bioavailable micronutrients', amount: '100%', note: 'Methylated B12 and folate, magnesium bisglycinate, D3 + K2 and more.' },
];

// Placeholder testimonials for the template — replace with real, attributable reviews before launch.
export const REVIEWS = [
  { name: 'Maya R.', role: 'Product designer', text: 'Tastes like a proper vanilla milkshake, and I am not hungry until dinner. It replaced my desk lunch.' },
  { name: 'Daniel K.', role: 'Marathon runner', text: 'Thirty-five grams of protein that actually sits well. No bloating on long-run days.' },
  { name: 'Priya S.', role: 'ER nurse', text: 'Twelve-hour shifts with no time to sit. One bottle carries me four hours, easily.' },
  { name: 'Tom W.', role: 'Founder', text: 'Breakfast went from twenty minutes to twenty seconds, and my macros are finally consistent.' },
  { name: 'Aisha B.', role: 'PhD student', text: 'Creamy, not chalky. No sugar crash at 3pm. I keep a few in the lab fridge.' },
  { name: 'Leo M.', role: 'Software engineer', text: 'I stopped thinking about lunch. Focus in the afternoon is noticeably better.' },
  { name: 'Hannah J.', role: 'Parent of three', text: 'The only breakfast I can finish before school drop-off. Clean label, too.' },
  { name: 'Carlos V.', role: 'Powerlifter', text: 'Microfiltered protein plus real carbs. It lives in my gym bag now.' },
];

export const PREORDER = {
  discount: 0.2,
  currency: 'USD',
  packs: [
    { id: '12', label: '12-pack', detail: '12 × 500 mL', price: 59 },
    { id: '24', label: '24-pack', detail: '24 × 500 mL', price: 108, tag: 'Best value' },
  ],
};

// Company details for the privacy policy, terms and footer. Fill these in before launch:
// while any are empty, the legal pages show a "Draft" banner and the blanks are highlighted.
export const LEGAL = {
  companyName: '', // registered legal name, e.g. "Example Foods Private Limited"
  address: '', // registered office address
  city: '', // city whose courts handle disputes, e.g. "Bengaluru"
  contactEmail: '', // public support/privacy inbox
  grievanceOfficer: '', // name of the person handling privacy requests (DPDP Act)
  fssaiLicence: '', // FSSAI licence or registration number
  deliveryArea: '', // e.g. "Delhi NCR" or "across India"
  updated: '19 December 2026',
};

// Central place for brand copy and product facts. Everything shown on the page, the pouch
// artwork and the pre-order emails reads from here, so the founder's final details only need
// to be changed in this file.

export const BRAND = 'Simplynogh';
export const PRODUCT = 'The complete meal'; // the line printed under the wordmark on the pouch
export const BATCH = '001'; // printed in red on the pouch sticker and around the site

// Source of truth: the Simplynogh packaging and the founder's nutrition table (December 2026).
// Only what is legible on the pack or given in that table appears here. Still unconfirmed, so
// deliberately left off the site: serving size and net quantity, how much water to add, the
// flavour, the full ingredient list in label order, allergens, and the other 22 of the
// "27 vitamins & minerals".
export const SERVING = {
  kcal: '400 kcal',
  protein: '30 g',
  fibre: '8 g',
  sugar: '< 1 g',
  micros: 27, // "27 vitamins & minerals", printed on the front sticker
  shake: '30 seconds', // "Shake for 30 seconds and enjoy", from the instructions for use
};

export const NAV_LINKS = [
  { label: 'Why it works', href: '#enough' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'Nutrition', href: '#nutrition' },
  { label: 'Our bear', href: '#bear' },
];

// What goes in, grouped by what it does. The pack's ingredient print is only partly legible,
// so this is not presented as the label order: confirmed names from the pack, plus the
// fibre and omega-3 sources named in the nutrition table. Notes say what each thing is, and
// tie it to a number from the table where one applies; no health claims.
export const INGREDIENTS = [
  { name: 'Fermented yeast protein', role: 'Protein', note: "The protein. It's made by fermenting yeast, and it's listed first on the pack, so there is more of it than of anything else." },
  { name: 'Oats', role: 'Grain', note: 'Plain oats, part of the 38 g of carbohydrate in a serving.' },
  { name: 'PHGG', role: 'Fibre', note: 'Partially hydrolysed guar gum: a soluble fibre made from the guar bean. One of the fibres behind the 8 g per serving.' },
  { name: 'Inulin', role: 'Fibre', note: 'A soluble fibre found in many plants. Also part of the 8 g of fibre per serving.' },
  { name: 'Rice fibre', role: 'Fibre', note: 'Fibre from rice. It is the last ingredient on the pack.' },
  { name: 'MCT powder', role: 'Fat', note: 'Medium-chain triglycerides, a kind of fat, dried to a powder so it mixes into water. The 4 g of saturated fat in a serving is mainly MCT.' },
  { name: 'Omega-3', role: 'Fat', note: '1.2 g per serving, as ALA, DHA and EPA: three kinds of omega-3 fat.' },
  { name: 'Stevia', role: 'Sweetener', note: "A sweetener from the leaf of the stevia plant. It's why a serving tastes sweet with no added sugar." },
  { name: 'Monk fruit', role: 'Sweetener', note: 'A sweetener from a small gourd also called luo han guo. With stevia, it keeps sugar under 1 g a serving.' },
  { name: 'Pink Himalayan salt', role: 'Salt', note: 'Rock salt, for flavour.' },
  {
    name: '27 vitamins & minerals',
    role: 'Micronutrients',
    note: 'Five are confirmed so far, in these forms: vitamin B12 as methylcobalamin, vitamin D3 from lichen, magnesium bisglycinate, zinc gluconate and iron as ferrous bisglycinate. The amounts are in the nutrition table.',
  },
];

// Nutrition per serving, exactly as in the founder's table. `sub` rows are indented under the
// row above. `form` is the table's "Source / Details" column. The table's "Note" column
// (e.g. "Immune support", "Non-constipating") is left out: those are health claims that need
// checking against FSSAI's claims rules before they go on a website.
export const NUTRITION = [
  { name: 'Energy', amount: '400 kcal', dv: '20%' },
  { name: 'Total fat', amount: '13 g', dv: '17%' },
  { name: 'Saturated fat', amount: '4 g', dv: '20%', form: 'Mainly MCT', sub: true },
  { name: 'Omega-3', amount: '1.2 g', dv: '100%', form: 'ALA, DHA, EPA', sub: true, basis: 'AI' },
  { name: 'Total carbohydrate', amount: '38 g', dv: '14%' },
  { name: 'Dietary fibre', amount: '8 g', dv: '28%', form: 'PHGG, inulin', sub: true },
  { name: 'Total sugars', amount: '< 1 g', dv: '0%', form: 'No added sugar', sub: true },
  { name: 'Protein', amount: '30 g', dv: '55%' },
  { name: 'Vitamin B12', amount: '0.8 mcg', dv: '33%', form: 'Methylcobalamin', micro: true },
  { name: 'Vitamin D3', amount: '200 IU', dv: '33%', form: 'Lichen-derived', micro: true },
  { name: 'Magnesium', amount: '112 mg', dv: '33%', form: 'Magnesium bisglycinate', micro: true },
  { name: 'Zinc', amount: '4 mg', dv: '33%', form: 'Zinc gluconate', micro: true },
  { name: 'Iron', amount: '6 mg', dv: '33%', form: 'Ferrous bisglycinate', micro: true },
];

// Reviews stay hidden until there are real, attributable ones. Add them here and the section
// appears on its own: { name, role, text }.
export const REVIEWS = [];
export const SHOW_REVIEWS = REVIEWS.length > 0;

// Pre-order packs. PLACEHOLDERS until the founder confirms pack sizes; prices stay null
// (shown as "announced before launch") until real prices are set. Prices are in rupees.
export const PREORDER = {
  discount: 0.2,
  currency: 'INR',
  packs: [
    { id: 'box-6', label: 'Box of 6', detail: '6 pouches', price: null },
    { id: 'box-12', label: 'Box of 12', detail: '12 pouches', price: null, tag: 'Stock up' },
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
  updated: '22 December 2026',
};

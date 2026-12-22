// Central place for brand copy and product facts. Everything shown on the page, the pouch
// artwork and the pre-order emails reads from here, so the founder's final details only need
// to be changed in this file.

export const BRAND = 'Simplynogh';
export const PRODUCT = 'Premium ice cream';
export const BATCH = '001'; // printed in red on the pouch sticker and around the site

// Facts printed on the pouch itself. Nothing here is a nutrition or health claim.
export const POUCH = {
  flavour: 'Chocolate',
  size: '80 ml',
  storage: '−15 °C',
  blurb: 'Crafted with the finest ingredients for a rich and indulgent experience.',
};

export const NAV_LINKS = [
  { label: 'The pouch', href: '#enough' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'Our bear', href: '#bear' },
];

// The ingredient list from the back of the pouch, in label order, each with a plain explanation.
export const INGREDIENTS = [
  { name: 'Milk', note: 'The base. Fresh milk gives the body and the clean dairy taste.' },
  { name: 'Cream', note: 'Where the richness comes from. More cream, slower melt, rounder flavour.' },
  { name: 'Sugar', note: "Yes, sugar. It keeps ice cream soft enough to eat instead of freezing into a brick. We won't pretend otherwise." },
  { name: 'Cocoa', note: 'For depth: the dark, slightly bitter edge underneath the sweetness.' },
  { name: 'Chocolate', note: 'Real chocolate on top of the cocoa, for the round, melting chocolate flavour.' },
  { name: 'Skimmed milk powder', note: 'Milk with the water and fat taken out. It adds milk solids so the texture stays dense, not icy.' },
  { name: 'Emulsifier (E471)', code: 'E471', note: 'Mono- and diglycerides of fatty acids. It helps the fat and water stay mixed, which keeps every spoon smooth.' },
  { name: 'Stabiliser (E412)', code: 'E412', note: 'Guar gum, from the guar bean. It slows ice crystals from forming in the freezer.' },
  { name: 'Vanilla extract', note: 'A little vanilla rounds out the chocolate. It is extract, not flavouring.' },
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
    { id: 'box-6', label: 'Box of 6', detail: `6 × ${POUCH.size} pouches`, price: null },
    { id: 'box-12', label: 'Box of 12', detail: `12 × ${POUCH.size} pouches`, price: null, tag: 'For sharing' },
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

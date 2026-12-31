import { blogItems } from './articles';
export { blogItems } from './articles';
export const brand = { name: 'Sell Gold Near Me', domain: import.meta.env.VITE_SITE_URL || 'https://sellgoldnearme.lk' };

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Sell Gold', to: '/our-services/' },
  { label: 'Gold Price Today', to: '/gold-price-today/' },
  { label: 'Locations', to: '/our-locations/' },
  { label: 'About Us', to: '/about-us/' },
  { label: 'Blog', to: '/blog/' },
  { label: 'Contact', to: '/contact/' },
];

export const serviceItems = [
  ['Selling old gold', 'Learn how purity, weight and the rate used can affect an old-gold valuation.'],
  ['Pre-owned jewellery', 'Prepare questions about gold content, stones, settings and item eligibility.'],
  ['Diamond jewellery', 'Ask whether stones and settings are valued separately from any gold content.'],
  ['Gold testing and valuation', 'Understand common purity checks and how an estimate may be calculated.'],
  ['Gold jewellery', 'Review the details to request when a buyer assesses jewellery for its gold content.'],
  ['Cash for gold', 'Compare payment terms and the final amount before agreeing to a transaction.'],
  ['Gold coins and bars', 'Confirm item eligibility, purity checks, weighing and the rate unit.'],
  ['Gold purity checking', 'Learn what a purity result means and which questions to ask about testing.'],
];

export const seoPages = [
  { path: '/gold-buyer-near-me/', title: 'Gold Buyer Near Me', imageKey: 'nearMe' },
  { path: '/gold-buyer-colombo/', title: 'Gold Buyer Colombo', imageKey: 'colombo' },
  { path: '/gold-buyer-sri-lanka/', title: 'Gold Buyer Sri Lanka', imageKey: 'sriLanka' },
  { path: '/sell-gold-in-colombo/', title: 'Sell Gold in Colombo', imageKey: 'sellColombo' },
  { path: '/cash-for-gold/', title: 'Cash for Gold', imageKey: 'cash' },
  { path: '/old-gold-buyer/', title: 'Old Gold Buyer', imageKey: 'oldGold' },
  { path: '/jewellery-buyer/', title: 'Gold Jewellery Buyer', imageKey: 'jewellery' },
] as const;

export const landingContent: Record<string, { intro: string; sections: { heading: string; body: string; points?: string[] }[] }> = {
  '/gold-buyer-near-me/': {
    intro: 'Searching for a gold buyer near you? Use this checklist to compare nearby options before travelling. Main contact details for Sell Gold Near Me are listed on the Contact page; third-party directory listings are not confirmed as company branches.',
    sections: [
      { heading: 'Check the details before you visit', body: 'Confirm the buyer’s current address, opening hours and whether an appointment is needed directly with that business. Search listings can be outdated, so check the location before setting out.', points: ['Ask which gold items can be assessed.', 'Confirm the rate and unit used for the calculation.', 'Ask how purity and weight are checked.', 'Request a clear explanation of any adjustments.'] },
      { heading: 'Compare a valuation carefully', body: 'A quoted amount depends on the item and the buyer’s terms. Compare the purity result, net gold weight, rate applied and any deductions instead of comparing only a headline rate.' },
      { heading: 'Gold buyer near me in Sri Lanka', body: 'If you are comparing Gold Buyers Near Me, use the same questions with each business and keep the details together. The locations page lists no branches until their information has been verified.' },
    ],
  },
  '/gold-buyer-colombo/': {
    intro: 'Looking for a Gold Buyer Colombo search result you can assess? Compare the stated process, rate unit and location details before carrying jewellery across the city. No Colombo branch is currently verified on this website.',
    sections: [
      { heading: 'Questions for Colombo gold buyers', body: 'Ask each Colombo gold buyer how the item is tested, weighed and priced. A useful comparison includes the calculation details and the conditions attached to an offer.', points: ['Which rate and unit are being used?', 'How is the item’s purity determined?', 'Are stones or non-gold parts excluded from the weight?', 'Are any service or handling deductions applied?'] },
      { heading: 'Verify a branch before travelling', body: 'Check the complete address and opening hours with the business itself. Do not rely on an old map pin or an unconfirmed listing when planning a visit.' },
      { heading: 'Sell gold in Colombo with clear information', body: 'Take time to understand the estimate and compare another offer if you need to. The decision to sell and the terms of any transaction are between you and the buyer.' },
    ],
  },
  '/gold-buyer-sri-lanka/': {
    intro: 'Gold Buyer Sri Lanka searches can include jewellers, pawnbrokers and specialist buyers with different processes. This guide explains what to compare nationally without endorsing an unverified business.',
    sections: [
      { heading: 'What to compare across Sri Lanka', body: 'Use consistent questions when reviewing Gold Buyers Sri Lanka listings. Ask for the rate basis, unit, purity method, weighing process and a breakdown of the estimate.', points: ['Check how the buyer handles mixed-metal or stone-set jewellery.', 'Ask whether the displayed rate is a buying or selling rate.', 'Confirm the location and opening hours directly.', 'Read transaction terms before accepting an offer.'] },
      { heading: 'Understand the rate and the item', body: 'A market reference alone does not determine an item’s offer. Purity, gold weight, the rate used and buyer-specific terms all matter.' },
      { heading: 'Find local guidance', body: 'For Colombo-specific questions, see the Gold Buyer Colombo guide. Use the Gold Price Today page to review available source rates and their timestamps.' },
    ],
  },
  '/sell-gold-in-colombo/': {
    intro: 'Before you sell gold in Colombo, understand what information is needed to estimate the gold content and how the buyer calculates an offer. Confirm that a business and its address are current before visiting.',
    sections: [
      { heading: 'Prepare jewellery for an assessment', body: 'Keep pieces together and note which items include stones, clasps or other materials. Avoid cleaning or altering an item just to prepare it; ask the buyer how non-gold components are treated.', points: ['List the items you want assessed.', 'Ask whether pieces are checked individually.', 'Request the weight and purity result for each item.', 'Ask for the rate, unit and any adjustment in writing or on a receipt.'] },
      { heading: 'How a gold estimate is considered', body: 'An estimate generally uses the item’s gold content, assessed weight and an applicable rate. The process and deductions vary by buyer, so ask for each part of the calculation.' },
      { heading: 'Check location details', body: 'Colombo covers many neighbourhoods. Confirm the exact address, hours and visit requirements directly rather than assuming a search result is current.' },
    ],
  },
  '/cash-for-gold/': {
    intro: 'Cash for Gold describes a transaction where a buyer may purchase eligible gold items. Payment options and timing vary by business; confirm them before agreeing to sell.',
    sections: [
      { heading: 'Understand the amount before accepting', body: 'Ask the buyer to show how the estimate was reached. The figure should be considered alongside the purity result, gold weight, rate and any stated deductions.', points: ['Ask whether the rate is current and what unit it uses.', 'Clarify how stones and non-gold parts affect weight.', 'Ask which payment methods are available.', 'Keep a record of the final amount and transaction terms.'] },
      { heading: 'Selling broken or unwanted jewellery', body: 'Damage or an outdated design does not by itself explain the gold content. Ask whether the item can be assessed and how any attached non-gold parts are handled.' },
      { heading: 'Take time to compare', body: 'You can compare the method and terms offered by different businesses. Do not rely on a promised payout until the item has been assessed and the final terms are clear.' },
    ],
  },
  '/old-gold-buyer/': {
    intro: 'When looking for an Old Gold Buyer, focus on how the buyer assesses the metal rather than the age or appearance of a piece. Eligibility and process vary between businesses.',
    sections: [
      { heading: 'Old jewellery and broken pieces', body: 'Chains, bangles, rings and single earrings may have different constructions. Ask how clasps, stones, solder and other materials are treated during testing and weighing.', points: ['Confirm the item can be assessed before visiting.', 'Ask whether the purity test is explained to you.', 'Observe or confirm the weight used in the calculation.', 'Request the rate and deductions behind the estimate.'] },
      { heading: 'What affects a valuation?', body: 'The gold’s purity and weight are important inputs, alongside the rate and terms used by the buyer. A damaged item should still be assessed on its measured gold content, not on an unsupported promise.' },
      { heading: 'Compare before you decide', body: 'If you are unsure about an offer, ask for the calculation and take time to compare. Confirm whether any assessment has a fee or creates an obligation before proceeding.' },
    ],
  },
  '/jewellery-buyer/': {
    intro: 'A Gold Jewellery Buyer may assess the gold content of a piece separately from stones, workmanship or design. Ask what the buyer considers and how the estimate is calculated.',
    sections: [
      { heading: 'Gold jewellery with stones or mixed materials', body: 'A jewellery item can include gold, gemstones, springs, clasps and other materials. Ask whether these are weighed or assessed separately and how that affects the amount.', points: ['Ask whether stones are included in the weight.', 'Confirm how the purity result is obtained.', 'Ask for the net gold weight used.', 'Clarify the rate and any deductions.'] },
      { heading: 'Gold jewellery and jewelry', body: 'Jewellery and jewelry are common spelling variants. In either case, compare the assessment method, the information provided and the transaction terms rather than relying on a label alone.' },
      { heading: 'Questions before a visit', body: 'Confirm the business address, opening hours, item eligibility and any appointment requirements directly. No Sell Gold Near Me jewellery buying location is currently verified on this site.' },
    ],
  },
};

export const faqItems = [
  ['How do I find a gold buyer near me?', 'Check current addresses and opening hours directly with each business. Ask about item eligibility, purity checks, weighing, rate units and any deductions before travelling.'],
  ['Can I sell old or broken gold jewellery?', 'Eligibility varies by buyer. Ask whether the item can be assessed and how stones, clasps or other non-gold parts are handled.'],
  ['How is gold purity checked?', 'Methods vary. Ask which test is used, whether the result is explained, and how the result affects the estimate.'],
  ['What affects the value of gold?', 'Purity, net gold weight, the rate and unit used, and any stated adjustments may affect an estimate. Ask the buyer to explain each part.'],
  ['How is a gold buying price calculated?', 'There is no single method for every buyer. Ask what rate is applied, how purity and weight are measured, and whether deductions affect the final figure.'],
  ['What should I bring when asking for a valuation?', 'Confirm requirements with the buyer before visiting. Ask whether identification or any other information is required; requirements differ by business.'],
  ['Can I request a valuation before selling?', 'Ask the buyer whether an assessment is available and whether it has a fee or any obligation. Terms differ and should be confirmed before proceeding.'],
  ['How can I contact Sell Gold Near Me?', 'Call or WhatsApp 071 271 4714, or visit 123 Bauddhaloka Mawatha, Colombo 00400, Sri Lanka. Third-party directory listings are not confirmed as Sell Gold Near Me branches.'],
];

export const siteMetadata: Record<string, { title: string; description: string }> = {
  '/': { title: 'Sell Gold Near Me | Gold Buyer Guidance in Sri Lanka', description: 'Compare Gold Buyers Near Me in Sri Lanka with practical questions about purity, weight, rates and terms before discussing a possible sale.' },
  '/about-us/': { title: 'About Sell Gold Near Me | Gold Valuation Information', description: 'Learn what this website covers and find its main telephone number and office address. Third-party branch affiliations are not verified.' },
  '/our-services/': { title: 'Gold Buying Services | Sell Gold Guidance', description: 'Review guides to old gold, jewellery, purity testing, valuation and cash for gold. Confirm service availability and terms with each buyer.' },
  '/gold-price-today/': { title: 'Gold Price Today Sri Lanka | Buying and Selling Rates', description: 'Check the latest available gold buying and selling rates in Sri Lanka, including the displayed update time and purity estimates.' },
  '/our-locations/': { title: 'Gold Buyer Locations in Sri Lanka | Sell Gold Near Me', description: 'Search directory location listings by name, city or address. Verify business affiliation, phone and address before travelling.' },
  '/contact/': { title: 'Contact Sell Gold Near Me | Call, WhatsApp and Office Address', description: 'Call or WhatsApp Sell Gold Near Me at 071 271 4714 or find the office at 123 Bauddhaloka Mawatha, Colombo 00400, Sri Lanka.' },
  '/blog/': { title: 'Gold Selling Guides and Valuation Articles | Sell Gold Near Me', description: 'Read practical guides about gold weight, purity testing, rate units, cash for gold and comparing a valuation.' },
  '/faqs/': { title: 'Gold Selling and Valuation FAQs | Sell Gold Near Me', description: 'Answers to common questions about finding a gold buyer, checking purity, understanding weight and comparing an offer.' },
  '/gold-buyer-near-me/': { title: 'Gold Buyer Near Me | How to Compare Buyers', description: 'A practical checklist for comparing a gold buyer near you, verifying a location and understanding purity, weight and rate details.' },
  '/gold-buyer-colombo/': { title: 'Gold Buyer Colombo | Compare Buyers and Valuations', description: 'Compare gold buyers in Colombo with questions about rate units, purity checks, weighing, deductions and current branch details.' },
  '/gold-buyer-sri-lanka/': { title: 'Gold Buyer Sri Lanka | Gold Selling Guidance', description: 'Learn what to compare when looking for gold buyers in Sri Lanka, from purity checks and rate units to location verification.' },
  '/sell-gold-in-colombo/': { title: 'Sell Gold in Colombo | Valuation Questions to Ask', description: 'Prepare to sell gold in Colombo with guidance on jewellery, weight, purity, rate units and checking buyer details before a visit.' },
  '/cash-for-gold/': { title: 'Cash for Gold | Understand the Selling Terms', description: 'Learn how to review a cash for gold offer, including the rate, purity result, item weight, payment terms and deductions.' },
  '/old-gold-buyer/': { title: 'Old Gold Buyer | Guide to Selling Old Jewellery', description: 'Questions to ask an old gold buyer about broken jewellery, purity testing, net weight, rates and valuation terms.' },
  '/jewellery-buyer/': { title: 'Gold Jewellery Buyer | Purity and Valuation Guide', description: 'Understand how gold jewellery may be assessed and what to ask about stones, settings, purity, weight and buyer terms.' },
};

for (const article of blogItems) {
  siteMetadata[`/blog/${article.slug}/`] = { title: article.seoTitle, description: article.metaDescription };
}

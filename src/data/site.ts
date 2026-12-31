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
    intro: 'Searching for a gold buyer near you? Use this checklist to compare nearby options before travelling. This website does not publish verified Sell Gold Near Me branch addresses or contact details.',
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

export const blogItems = [
  { title: 'Gold Weight and Value: Why Accurate Weighing Matters', category: 'Gold education', slug: 'gold-weight-and-value-why-accurate-weighing-matters-when-selling-gold-in-sri-lanka', excerpt: 'Learn how item weight, non-gold parts and the unit used can affect a gold valuation.' },
  { title: 'Gold Purity Testing: What to Ask Before Selling', category: 'Gold education', slug: 'gold-purity-testing-in-sri-lanka-why-it-matters-before-selling-your-gold', excerpt: 'Understand karat markings, purity checks and the questions to ask about a test result.' },
  { title: 'Cash for Gold: Understand the Transaction Terms', category: 'Selling guide', slug: 'cash-for-gold-in-sri-lanka-how-to-turn-your-gold-into-instant-money-safely', excerpt: 'Review the rate, calculation and payment terms before agreeing to sell eligible gold.' },
  { title: 'How to Compare Gold Buyers Before You Sell', category: 'Selling guide', slug: 'how-to-compare-gold-buyers-in-sri-lanka-before-you-sell', excerpt: 'Compare purity checks, weighing, rate units and deductions with the same questions.' },
  { title: 'Checking Today’s Gold Rate Before Selling', category: 'Gold rates', slug: 'why-checking-todays-gold-rate-before-selling-is-so-important-in-sri-lanka-2', excerpt: 'Learn how to read a rate, identify its unit and compare it with an item valuation.' },
  { title: 'Why Clear Gold Valuation Information Matters', category: 'Selling guide', slug: 'why-transparency-matters-when-selling-gold-in-sri-lanka', excerpt: 'A clear explanation helps you understand the method and terms behind an offer.' },
  { title: 'Gold Coins and Bars: Questions to Ask Before a Sale', category: 'Gold education', slug: 'sell-gold-coins-and-bars-in-sri-lanka-a-complete-guide-to-getting-the-best-value', excerpt: 'Check product eligibility, purity, weight and rate basis before comparing an offer.' },
  { title: 'What Happens During a Gold Valuation?', category: 'Gold education', slug: 'what-happens-during-a-gold-valuation-a-complete-guide-for-sellers-in-sri-lanka', excerpt: 'A practical overview of the information commonly involved in assessing gold.' },
];

export const faqItems = [
  ['How do I find a gold buyer near me?', 'Check current addresses and opening hours directly with each business. Ask about item eligibility, purity checks, weighing, rate units and any deductions before travelling.'],
  ['Can I sell old or broken gold jewellery?', 'Eligibility varies by buyer. Ask whether the item can be assessed and how stones, clasps or other non-gold parts are handled.'],
  ['How is gold purity checked?', 'Methods vary. Ask which test is used, whether the result is explained, and how the result affects the estimate.'],
  ['What affects the value of gold?', 'Purity, net gold weight, the rate and unit used, and any stated adjustments may affect an estimate. Ask the buyer to explain each part.'],
  ['How is a gold buying price calculated?', 'There is no single method for every buyer. Ask what rate is applied, how purity and weight are measured, and whether deductions affect the final figure.'],
  ['What should I bring when asking for a valuation?', 'Confirm requirements with the buyer before visiting. Ask whether identification or any other information is required; requirements differ by business.'],
  ['Can I request a valuation before selling?', 'Ask the buyer whether an assessment is available and whether it has a fee or any obligation. Terms differ and should be confirmed before proceeding.'],
  ['How can I contact a gold buyer in Colombo?', 'Contact the business using details from its current official listing and verify the address and opening hours. Sell Gold Near Me does not currently publish verified contact or branch details.'],
];

export const articleBodies: Record<string, { heading: string; paragraphs: string[]; items?: string[] }[]> = {
  'gold-weight-and-value-why-accurate-weighing-matters-when-selling-gold-in-sri-lanka': [
    { heading: 'Why weight matters', paragraphs: ['Gold weight is one input in an estimate, but the displayed weight of a complete jewellery item may include stones, springs or other materials. Ask which weight is used in the calculation and how it was measured.'] },
    { heading: 'Ask to understand the scale and unit', paragraphs: ['A rate and a weight must use compatible units. Confirm whether the figure is per gram, per troy ounce, per pawn or another unit before comparing amounts. Do not convert a rate until its source unit is clear.'], items: ['Ask to see the item weight.', 'Confirm the unit shown by the scale.', 'Ask how non-gold parts are treated.', 'Check that the rate uses the same unit.'] },
    { heading: 'Compare the calculation, not only the total', paragraphs: ['Request the purity, net gold weight, rate and any adjustments behind the estimate. This makes it easier to compare another offer on the same basis. The final terms depend on the buyer.'] },
  ],
  'gold-purity-testing-in-sri-lanka-why-it-matters-before-selling-your-gold': [
    { heading: 'What a karat marking tells you', paragraphs: ['Karat describes the proportion of gold in an alloy. As a reference, 24KT is commonly treated as nearly pure gold, 22KT is about 91.6% gold, 21KT about 87.5%, and 18KT about 75%. Actual item assessment can differ from a stamp or hallmark.'] },
    { heading: 'Ask how the item is tested', paragraphs: ['Testing methods and their limits vary by item and business. Ask what method is used, whether the test is suitable for the item, and how the result is communicated. Do not assume a particular method is used unless the buyer confirms it.'], items: ['Is the item tested in front of me?', 'What does the result mean?', 'Could stones or plating affect the reading?', 'Will the result be used for the full item or a specific area?'] },
    { heading: 'Purity is only one valuation factor', paragraphs: ['An estimate also depends on net gold weight, the rate and unit applied, and any stated adjustments. Review each part before deciding whether an offer works for you.'] },
  ],
  'cash-for-gold-in-sri-lanka-how-to-turn-your-gold-into-instant-money-safely': [
    { heading: 'Understand what cash for gold means', paragraphs: ['Cash for gold generally refers to a buyer purchasing eligible gold items. Payment method, timing and eligibility vary, so confirm the terms directly rather than relying on a general advertisement.'] },
    { heading: 'Review the offer step by step', paragraphs: ['Ask for the calculation before accepting. It should be possible to understand the purity result, net gold weight, rate and any adjustment that leads to the amount offered.'], items: ['Ask which rate and unit are used.', 'Clarify how stones and non-gold parts are handled.', 'Confirm any fee or deduction.', 'Ask which payment methods are available and when payment is made.'] },
    { heading: 'Keep a record and take your time', paragraphs: ['Read any transaction record and make sure it reflects the terms you accepted. If anything is unclear, ask before proceeding. You can compare information from more than one buyer.'] },
  ],
  'how-to-compare-gold-buyers-in-sri-lanka-before-you-sell': [
    { heading: 'Use the same questions with each buyer', paragraphs: ['Comparisons are more useful when each business is asked about the same details. Check the rate unit, purity method, weighing process and any adjustments rather than comparing only a single headline figure.'], items: ['Which rate and unit are used?', 'How will purity be assessed?', 'What net weight is used?', 'Are there fees, deductions or conditions?'] },
    { heading: 'Check the business information', paragraphs: ['Verify a current business address and opening hours from the business itself before travelling. Confirm item eligibility and whether an appointment or documents are required.'] },
    { heading: 'Make a decision without pressure', paragraphs: ['Ask for time to review the calculation and terms. If the method or final amount is not clear, request an explanation before agreeing to a transaction.'] },
  ],
  'why-checking-todays-gold-rate-before-selling-is-so-important-in-sri-lanka-2': [
    { heading: 'Read the rate’s timestamp and unit', paragraphs: ['A rate is only useful when its timestamp and unit are clear. Gold Price Today pages can show different buying and selling figures, so check which figure applies and whether it is quoted per gram, pawn or another unit.'] },
    { heading: 'A market rate is not an item offer', paragraphs: ['The amount offered for jewellery can depend on purity, net gold weight and buyer-specific terms. Lower-karat estimates derived from a 24KT figure should be labelled as estimates, not presented as a confirmed offer.'], items: ['Confirm the source’s unit.', 'Check when the data was updated.', 'Ask which buying rate is applied.', 'Request an explanation of deductions.'] },
    { heading: 'Compare current information carefully', paragraphs: ['Rates move over time. Compare figures with matching units and timestamps, then ask the buyer how the rate is applied to your item. A website rate does not guarantee a transaction price.'] },
  ],
  'why-transparency-matters-when-selling-gold-in-sri-lanka': [
    { heading: 'What a clear explanation includes', paragraphs: ['A useful valuation explanation identifies the purity result, weight used, rate unit and adjustments. These details help you understand how an estimate was reached.'] },
    { heading: 'Ask for each part of the calculation', paragraphs: ['If an amount is given without context, ask how it was calculated. The buyer should be able to explain its own process and terms; practices can differ between businesses.'], items: ['How was purity checked?', 'What weight is being priced?', 'Which buying rate applies?', 'What deductions or conditions apply?'] },
    { heading: 'Take time to review', paragraphs: ['You can ask for the calculation and review it before deciding. Avoid relying on vague claims about the highest price or guaranteed payment without clear terms.'] },
  ],
  'sell-gold-coins-and-bars-in-sri-lanka-a-complete-guide-to-getting-the-best-value': [
    { heading: 'Confirm the item can be assessed', paragraphs: ['Coin and bar eligibility varies. Ask the buyer whether it will assess the specific item and whether packaging, certificates or other accompanying materials affect its process.'] },
    { heading: 'Check weight, purity and rate basis', paragraphs: ['Ask how the item’s weight and purity are established and which rate unit is applied. If an item is marked with a weight or fineness, ask how those details are verified.'], items: ['Confirm the weight unit.', 'Ask how purity is checked.', 'Clarify whether the rate is a buying rate.', 'Ask whether any adjustment applies to the item.'] },
    { heading: 'Keep records and compare terms', paragraphs: ['Keep relevant purchase records or certificates if you have them, but confirm directly whether they are needed. Compare the explanation and transaction terms before deciding to sell.'] },
  ],
  'what-happens-during-a-gold-valuation-a-complete-guide-for-sellers-in-sri-lanka': [
    { heading: 'A typical valuation discussion', paragraphs: ['Processes differ, but a buyer may discuss the item, identify its apparent materials, assess purity, determine a relevant weight and explain a rate. Confirm the actual steps with the business before visiting.'] },
    { heading: 'Understand the estimate', paragraphs: ['Ask how each check affects the amount. A clear explanation should distinguish the source rate from the buyer’s offer and identify the unit and any adjustment.'], items: ['What purity result was recorded?', 'Which weight is used?', 'What is the rate and timestamp?', 'What conditions or deductions apply?'] },
    { heading: 'Decide after reviewing the terms', paragraphs: ['Ask whether an assessment has a fee and whether you are free to decline an offer. Those terms vary. Take time to understand the details before handing over an item or agreeing to a sale.'] },
  ],
};

export const siteMetadata: Record<string, { title: string; description: string }> = {
  '/': { title: 'Sell Gold Near Me | Gold Buyer Guidance in Sri Lanka', description: 'Compare Gold Buyers Near Me in Sri Lanka with practical questions about purity, weight, rates and terms before discussing a possible sale.' },
  '/about-us/': { title: 'About Sell Gold Near Me | Gold Valuation Information', description: 'Learn what the Sell Gold Near Me website covers and which business, contact and location details are not currently verified for publication.' },
  '/our-services/': { title: 'Gold Buying Services | Sell Gold Guidance', description: 'Review guides to old gold, jewellery, purity testing, valuation and cash for gold. Confirm service availability and terms with each buyer.' },
  '/gold-price-today/': { title: 'Gold Price Today Sri Lanka | Buying and Selling Rates', description: 'Check the latest available gold buying and selling rates in Sri Lanka, including the displayed update time and purity estimates.' },
  '/our-locations/': { title: 'Gold Buyer Locations | Sell Gold Near Me', description: 'Review location guidance and check what to confirm before visiting a gold buyer. No Sell Gold Near Me branches are currently verified here.' },
  '/contact/': { title: 'Contact Sell Gold Near Me | Verified Details', description: 'Check the contact information page for Sell Gold Near Me. Contact details are not currently verified for publication.' },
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
  siteMetadata[`/blog/${article.slug}/`] = { title: `${article.title} | Sell Gold Near Me`, description: article.excerpt };
}

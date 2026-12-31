export type GoldArticle = {
  title: string;
  slug: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  category: string;
  excerpt: string;
  imageKey: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
};

export const blogItems: GoldArticle[] = [
  {
    title: 'How to Find a Gold Buyer Near Me in Sri Lanka',
    slug: 'how-to-find-a-gold-buyer-near-me',
    seoTitle: 'Gold Buyer Near Me in Sri Lanka | How to Compare',
    metaDescription: 'Compare nearby gold buyers in Sri Lanka. Check addresses, valuation methods, rate units, deductions and questions to ask before visiting.',
    primaryKeyword: 'Gold Buyer Near Me',
    secondaryKeywords: ['Gold Buyers Near Me', 'Sell Gold Near Me', 'Gold Buyer Sri Lanka'],
    category: 'Gold selling guide',
    excerpt: 'A nearby search is a useful starting point, but the closest listing is not automatically the right buyer. Use a repeatable checklist to verify details and compare how each valuation is explained.',
    imageKey: 'how-to-find-a-gold-buyer-near-me',
    imageAlt: 'Gold jewellery being discussed at a bright valuation counter',
    sections: [
      {
        heading: 'What a “near me” search can and cannot tell you',
        paragraphs: [
          'A Gold Buyer Near Me search can help you discover businesses that appear to serve your area. Search results may show map pins, opening hours, contact details, photographs and reviews. Those details are useful leads, but they are not proof that a listing is current, that a shop buys the particular item you have, or that its quoted rate will suit your circumstances. Treat the result as the beginning of a check, not a recommendation.',
          'Results can differ by device, location settings and the directory being used. A business may have moved, changed its hours or stopped accepting some items while an older listing remains visible. A map distance also does not account for traffic, access, parking, public transport or whether a visit needs to be arranged. Before travelling with valuable jewellery, confirm the essential facts directly with the business through its current official channel.',
          'This guide is general customer guidance. Sell Gold Near Me does not publish verified branch addresses or phone details here, so it cannot identify a specific nearby branch. When you compare Gold Buyers Near Me, verify each business independently and make your choice using the information you can confirm, rather than relying on a badge, ranking or promotional phrase alone.'
        ]
      },
      {
        heading: 'Build a useful shortlist',
        paragraphs: [
          'Start by writing down the areas that are practical for you to visit and the kinds of items you want assessed. A single chain, a stone-set ring, a group of bangles and a gold bar can raise different questions. When you contact a business, describe the items in simple terms and ask whether it considers that type. Do not assume that a general “gold buyer” label means every branch accepts every form of jewellery or bullion.',
          'Compare more than proximity. Look for a business identity that is consistent across its own website, current map listing and other official contact points. Check whether the physical location is clear, whether opening hours are stated, and whether the business explains its assessment process. If a listing has no recent or reliable information, seek confirmation before planning a visit. A polished page or large number of search results does not by itself verify a business.',
          'Keep a short comparison note for each option. Record who confirmed the address, when you checked its hours, what items it said it could assess, and which valuation questions it answered. This simple record prevents confusion when several listings have similar names. It also helps you compare offers on the same basis instead of remembering only the largest number you were told.'
        ],
        bullets: ['Business name as shown on its own current channel', 'Confirmed address and hours', 'Item types the business said it may assess', 'Rate and measurement units it uses', 'How purity, weight and deductions are explained']
      },
      {
        heading: 'Verify the business information before travelling',
        paragraphs: [
          'Use a current official business channel to confirm an address. A directory listing can be helpful, but if its address differs from the business website or another official source, pause and ask which location is operating. Confirm opening hours on the day you plan to go, especially around public holidays or other schedule changes. If appointments are mentioned, ask whether one is required and whether the person assessing gold is available at that time.',
          'Ask whether identification, a receipt, a certificate or any other document is requested. Requirements vary by buyer and item, and a general online article cannot set a universal rule for every transaction. If the business gives a requirement, make sure you understand what is being requested and why. Do not send sensitive identity documents through an unverified contact channel simply because a listing asks for them.',
          'Check whether the contact details you use belong to the business you intend to visit. Search advertisements, copied listings and unofficial social accounts can resemble a business’s real page. If you are uncertain, use a second official source to confirm the number or address. This is particularly useful when a search result leads to a messaging account or a map pin with little other information.'
        ]
      },
      {
        heading: 'Understand how a gold valuation is described',
        paragraphs: [
          'A useful valuation conversation separates the information about the item from the rate and the buyer’s offer. Ask how the item’s purity is assessed, what weight is used, which rate applies and whether any adjustment is made. The answer may differ between businesses; your goal is not to assume one standard method, but to understand the method used in the offer in front of you.',
          'A displayed rate is not necessarily the amount that will be offered for a complete piece of jewellery. The displayed figure may have a particular unit or may refer to a buying or selling side of a market quote. Stones, springs, clasps or other non-gold materials may be handled separately. Ask for the calculation in compatible units and request clarification if a final amount is given without showing the inputs.',
          'If the business uses terms you do not recognize, ask for them to be explained in plain language. It is reasonable to ask what “net weight” means for your item, how a purity result relates to karat, or whether an estimate can change after another check. A clear answer helps you compare the process. It does not guarantee a specific payout, and no online guide can verify a buyer’s offer for an item it has not assessed.'
        ]
      },
      {
        heading: 'Prepare jewellery for an appraisal',
        paragraphs: [
          'Before a visit, group the pieces you want to discuss and make a simple list. Note whether an item is broken, has stones, contains mixed materials or is part of a set. This helps you explain what you have without making assumptions about purity or gold content. Do not remove stones, cut chains or alter a piece simply to make it easier to assess unless a qualified professional has explained why that is appropriate.',
          'If you have a hallmark, purchase receipt, product card or certificate, you can bring it and ask whether it is useful. A stamp may be a clue, but it does not replace an assessment of the item itself; marks can be worn, incomplete or unrelated to the part being evaluated. Keep documents and jewellery secure during travel, and avoid leaving items unattended in a vehicle or public place.',
          'You do not need to clean an item aggressively before asking about an appraisal. Gentle handling is enough to keep the piece together and make it easier to inspect. If a clasp is loose or a stone is unstable, mention that before testing begins. Ask how the business records the item and whether it will explain what is checked before proceeding.'
        ],
        bullets: ['List each item and note visible stones or non-gold parts', 'Bring relevant paperwork if you already have it', 'Ask whether an appointment or identification is required', 'Keep jewellery secure while travelling', 'Do not make an irreversible change to the item for an estimate']
      },
      {
        heading: 'Questions to ask before you visit or accept an offer',
        paragraphs: [
          'A short phone or written conversation can clarify whether a visit is practical. Ask about the location, hours, item eligibility and whether the business can explain its testing and weighing steps. If the business cannot provide a precise quote without seeing the item, that can be reasonable; an accurate valuation may require inspection. The useful point is whether it can explain what will happen and what information it will use.',
          'At the appointment, listen for a breakdown rather than relying on a headline amount. Ask to see the weight and unit, hear how the purity result was determined, and understand whether any stones or non-gold pieces affect the calculation. If the estimate changes after a test or a closer inspection, ask which new information changed it. You can request time to consider the terms before agreeing to sell.',
          'Before handing over an item, clarify what the next step is and whether any fee or obligation applies. Before completing a transaction, read any record and check that it matches the item and amount you agreed to. These are practical questions, not an accusation. A business should be able to state its own process and terms; if an answer remains unclear, you can pause and compare another option.'
        ],
        bullets: ['Does the business assess this kind of item?', 'What test and weighing method will be used?', 'Which rate and unit will be applied?', 'How are stones and non-gold parts treated?', 'Are there fees, deductions or conditions?', 'Can I review the calculation before deciding?']
      },
      {
        heading: 'Avoid misleading offers and rushed decisions',
        paragraphs: [
          'Be cautious with claims that promise a guaranteed highest price, a fixed payout for every item or a special rate without explaining the basis. A promotional figure may refer to a different purity, unit, item condition or side of a market quote. Ask what the claim means for your specific jewellery and whether the stated amount is an estimate or a final offer after assessment.',
          'Pressure is another reason to slow down. If you are told that an offer is available only if you hand over an item immediately, ask for the terms and calculation before deciding. Avoid making a choice based only on verbal assurances, a large number shown on a poster or an unverified online review. Reviews can describe other people’s experiences, but they do not establish the value of your own item.',
          'A fair comparison is not simply “Buyer A says more than Buyer B.” Check whether the two figures use the same unit, purity assumptions, weight basis and deductions. If they do not, ask each business to clarify its calculation. You may decide that one explanation is more understandable or convenient, but that decision should be based on facts you can verify rather than a claim that cannot be explained.'
        ]
      },
      {
        heading: 'A step-by-step plan for choosing a nearby buyer',
        paragraphs: [
          'First, identify the items you may want assessed and check what you already know about them. Second, make a shortlist of nearby businesses using more than one current source. Third, contact each business to confirm its address, hours and item eligibility. Fourth, ask how it determines purity and weight, and which rate unit it uses. This preparation can reduce unnecessary trips and make the conversations easier to compare.',
          'At the visit, take notes on the information behind the estimate. Confirm the item, weight, purity result, rate basis and any adjustment. Ask what happens if you decline the offer, and whether any charge applies to an assessment. If you want another opinion, ask whether you may take the item away and consider the calculation before deciding. Terms vary, so have the business explain its own conditions.',
          'Finally, review the written or electronic transaction record before completing a sale. Check that the record describes the item and amount accurately and that you understand the payment arrangement. Keep a copy if one is provided. The process is complete only when you are comfortable with the terms and choose to proceed; comparing options does not commit you to selling.'
        ]
      }
    ],
    faqs: [
      { question: 'How do I find a reliable gold buyer near me?', answer: 'Use nearby search results as leads, then confirm the business name, current address and hours through an official channel. Ask how it checks purity, measures weight and explains rates and deductions. Compare the answers rather than relying only on distance, ratings or promotional claims.' },
      { question: 'Should I call before visiting a nearby buyer?', answer: 'Yes, confirming hours, item eligibility and appointment requirements can prevent an unnecessary trip. Ask whether the business needs any documents and what assessment steps it can describe before seeing the item.' },
      { question: 'Can I compare offers from more than one gold buyer?', answer: 'You can ask different businesses for an assessment and compare the calculation and terms. Make sure the weight, unit, purity basis and adjustments are clear for each offer so you are not comparing different measures.' },
      { question: 'Does a hallmark prove what a buyer will pay?', answer: 'A hallmark can provide information about an item, but it does not by itself establish the complete condition, net gold weight or offer. Ask how the item is assessed and how the result affects the calculation.' },
      { question: 'Are there verified Sell Gold Near Me branches listed here?', answer: 'No verified branch address or contact details are published on this website. Confirm a specific business location directly before travelling.' }
    ],
    relatedSlugs: ['gold-buyer-colombo-guide', 'how-to-sell-gold-in-sri-lanka', 'gold-valuation-explained']
  },
  {
    title: 'Gold Buyer Colombo – A Complete Guide to Selling Gold Jewellery in Colombo',
    slug: 'gold-buyer-colombo-guide',
    seoTitle: 'Gold Buyer Colombo | Selling Jewellery Guide',
    metaDescription: 'Compare Colombo gold buyers with practical guidance on purity, weight, deductions, documents, safety and the questions to ask before selling jewellery.',
    primaryKeyword: 'Gold Buyer Colombo',
    secondaryKeywords: ['Colombo Gold Buyers', 'Gold Buyers in Colombo', 'Sell Gold in Colombo'],
    category: 'Colombo gold guide',
    excerpt: 'When comparing Colombo Gold Buyers, look beyond a quoted amount. Verify the branch, understand the valuation method and compare offers using the same units and item details.',
    imageKey: 'gold-buyer-colombo-guide',
    imageAlt: 'Gold jewellery and a scale at a Colombo appraisal counter',
    sections: [
      {
        heading: 'Plan a gold sale in Colombo around verified details',
        paragraphs: [
          'A search for a Gold Buyer Colombo can return jewellers, pawnbrokers, specialist buyers and directory pages. These businesses may have different item policies, assessment methods and transaction terms. Begin by confirming what kind of buyer a listing represents and whether it currently accepts the jewellery you want assessed. A map result or advertisement alone cannot confirm the service or the final amount.',
          'Colombo is a busy urban area, so the practical cost of a visit includes travel time, traffic, parking or transit, and the security of carrying valuable items. Confirm the complete address and opening hours directly with the business before leaving. Ask if an appointment is necessary, whether the relevant service is available at that branch, and what documents it asks customers to bring. Do not rely on an old listing when a current official source can be checked.',
          'This article offers general guidance for comparing Colombo Gold Buyers. It does not verify or recommend a particular branch, and Sell Gold Near Me does not publish confirmed Colombo business details on this website. Use the same questions with each business, record the answers and decide only after the calculation and terms are understandable.'
        ]
      },
      {
        heading: 'How a buyer may assess gold jewellery',
        paragraphs: [
          'A buyer may need to identify the item’s materials, assess its gold purity, determine a relevant weight and apply a rate. The exact sequence and tools differ. Ask the business to describe its process before an appraisal begins. If a piece has stones, a spring, a clasp or another material, ask whether those components affect the measured weight or are considered separately.',
          'Jewellery can have different purity across parts of a piece. A chain may include a clasp made from another alloy; a ring may have a setting, solder or attached stones. A hallmark can be useful context, but a mark is not the same as a complete examination of the item. Ask whether the assessment applies to the whole item or to a specific area, and how the result will be used in the calculation.',
          'A buyer may explain its finding using karat, fineness, a percentage or another description. If the explanation is unfamiliar, ask for a plain-language version. The purpose is to understand the basis of an estimate, not to perform a test yourself. Avoid relying on an online stamp chart as a substitute for an item-specific assessment, especially when a piece is worn, repaired or mixed with other materials.'
        ]
      },
      {
        heading: 'Purity, weight and the rate are separate inputs',
        paragraphs: [
          'Purity describes the proportion of gold in an alloy. Weight describes the amount of material being considered. A rate assigns a value using a stated unit and basis. These inputs interact, but they are not interchangeable. A higher karat does not tell you how heavy the item is, and a large gross weight does not establish how much of that weight is gold. Ask for each input separately.',
          'When comparing Gold Buyers in Colombo, check whether the displayed rate is a buying rate or a selling rate, which purity it refers to and whether it is per gram, per pawn or another unit. The rate table on this site is on the Gold Price Today page and shows source-provided values only when the service is configured. Its unit must be confirmed before using unit-specific estimates. A webpage rate is not a guaranteed offer for jewellery.',
          'Ask how the final amount relates to the item’s net gold content and whether adjustments apply. If a buyer gives a total without showing the inputs, request a breakdown. If another business gives a different figure, first check whether the difference comes from a different purity result, weight, rate unit or deduction. Only comparable figures can support a meaningful comparison.'
        ],
        bullets: ['Purity result and the method used', 'Weight used in the price calculation', 'Rate basis and unit', 'Treatment of stones and non-gold parts', 'Fees, deductions or other conditions']
      },
      {
        heading: 'Compare Colombo offers on the same basis',
        paragraphs: [
          'Write down the details of each offer instead of trying to remember a single headline amount. Record the item or items covered, the reported purity, the weight, the rate and unit, and any adjustment. Ask whether the amount is an estimate or a final offer after assessment. If a figure changes, ask what new finding led to the change.',
          'Not every buyer will describe a calculation in the same format. One may state a rate per gram while another starts with a total estimate. Ask both businesses to express the inputs clearly enough that you can compare them. Avoid converting between grams and pawns until the unit definition used by that source is confirmed. A “pawn” may be used differently across contexts; do not assume a conversion without checking.',
          'A high advertised rate may have conditions that matter to the actual transaction. Ask whether the rate is for a particular purity, whether it changes by item type, and whether a fee or deduction applies. You can also compare how clearly the business explains its method and whether you are given time to review. Convenience and transparency are relevant, but they do not replace understanding the amount.'
        ]
      },
      {
        heading: 'Understand deductions and non-gold components',
        paragraphs: [
          'Deductions are not identical across businesses. They may reflect a buyer’s stated process, the type of item, or the way non-gold materials are treated. Do not assume a deduction is standard or appropriate simply because it is described as routine. Ask what it covers, how it is calculated and whether it can be shown in the written or itemized estimate.',
          'Stones and mixed materials can make gross weight different from the weight used for gold pricing. Ask whether the buyer excludes them, estimates their weight or handles them through another procedure. If the item is a set, ask whether each piece will be assessed individually. This helps avoid confusion when the final weight differs from a household scale or a product label.',
          'If an offer includes a fee, request the amount and timing before agreeing to the process. Ask whether an assessment charge is payable if you decide not to sell. A general guide cannot determine whether a particular fee is permitted or customary; that depends on the business terms and applicable rules. Read the terms and ask for clarification before handing over jewellery or accepting an offer.'
        ]
      },
      {
        heading: 'What to bring and how to prepare',
        paragraphs: [
          'Before visiting, ask the business what it needs. Requirements can differ, so do not assume that a receipt, certificate or identity document is always required—or that none is needed. If asked for documents, confirm the request using an official business channel. Bring only what you have been told is relevant and keep personal documents secure.',
          'Group the pieces you want to discuss and make a short list that notes visible stones, repairs, missing parts or damage. If you have a hallmark or purchase paper, bring it as context but do not treat it as a guaranteed purity result. Do not dismantle or alter jewellery before an appraisal unless an appropriate professional has explained the reason and consequences.',
          'Plan how to carry the items securely and how you will return if you decide not to accept an offer. Keep jewellery with you; do not leave it unattended in a vehicle or hand it to someone whose role you have not confirmed. At the business, ask how items are recorded while they are being examined and how you can identify your pieces afterwards.'
        ]
      },
      {
        heading: 'Safety, records and time to decide',
        paragraphs: [
          'Confirm the business location before setting out and tell someone you trust where you are going if that is part of your normal safety practice. At the premises, make sure you understand who is handling the item and what stage of the assessment is taking place. Ask the person to explain the process before any step that could alter the jewellery or affect your ability to take it away.',
          'Ask whether the assessment is reversible and whether any test could mark, file, heat or otherwise affect an item. Methods differ; do not assume that every test is non-destructive. If preservation matters, say so before testing and ask what options are available. You can decline a method or leave if you are not comfortable with its possible effect.',
          'Before a sale, review the calculation and any receipt or transaction record. Confirm that the item, amount and payment arrangement match what you accepted. Ask for a copy where available. You are allowed to take time to read terms and ask questions. A request to decide immediately, without explaining a calculation or fee, is a reason to pause and consider another option.'
        ]
      },
      {
        heading: 'A practical Colombo selling checklist',
        paragraphs: [
          'A good plan is simple: verify the business, prepare the items, ask the same core questions and keep the information together. Start with the current address and hours. Check whether the branch handles your type of jewellery. Find out whether an appointment or documents are needed. These steps reduce avoidable travel and help you focus on the valuation itself.',
          'At the assessment, request the purity result, relevant weight, rate basis and any deductions. Ask the buyer to explain how each figure contributes to the offer. If you visit another Colombo Gold Buyer, use the same basis for comparison. Do not compare an estimated total with a final amount or one unit with another until the difference is clarified.',
          'After you understand the offer, decide whether to accept, ask for more information or take the item elsewhere. There is no need to accept an amount just because you have already made the trip. A careful comparison can make a sale more understandable, although it cannot guarantee which buyer will make the highest offer or what any item is worth.'
        ]
      }
    ],
    faqs: [
      { question: 'How can I find Gold Buyers in Colombo?', answer: 'Use current search listings to find options, then confirm each business’s address, hours and services through its official channel. Ask how it tests and weighs jewellery and how it explains its offer.' },
      { question: 'What affects a gold jewellery offer in Colombo?', answer: 'Purity, the weight used, the rate basis, non-gold parts and any stated deductions can all affect an estimate. Ask for the calculation inputs rather than comparing only a headline figure.' },
      { question: 'Should I bring a receipt when I sell gold in Colombo?', answer: 'Ask the business whether it requests a receipt or other documentation. Requirements vary. A receipt may provide context, but it does not by itself determine an item’s assessed purity or offer.' },
      { question: 'Can I leave a Colombo shop and compare another offer?', answer: 'Ask the buyer about its terms and whether any assessment fee applies. If you are not comfortable with the explanation or offer, you can take time to review before agreeing to a transaction.' },
      { question: 'Does Sell Gold Near Me have a verified Colombo branch?', answer: 'No verified branch address or phone number is published on this website. Confirm any business location directly before visiting.' }
    ],
    relatedSlugs: ['how-to-find-a-gold-buyer-near-me', 'how-to-sell-gold-in-sri-lanka', 'cash-for-gold-colombo-guide']
  },
  {
    title: 'Sell Gold in Sri Lanka – What to Know Before Selling Your Gold Jewellery',
    slug: 'how-to-sell-gold-in-sri-lanka',
    seoTitle: 'Sell Gold in Sri Lanka | Jewellery Selling Guide',
    metaDescription: 'A step-by-step guide to selling gold in Sri Lanka, preparing jewellery, understanding purity and weight, reviewing an offer and payment terms.',
    primaryKeyword: 'Sell Gold',
    secondaryKeywords: ['Sell Gold Sri Lanka', 'Sell Gold Near Me', 'Gold Buyer Sri Lanka'],
    category: 'Selling guide',
    excerpt: 'If you plan to sell gold, prepare the right questions before visiting a buyer. This guide covers the process from checking a business to reviewing the final terms.',
    imageKey: 'how-to-sell-gold-in-sri-lanka',
    imageAlt: 'Gold chains and bangles arranged for a valuation discussion',
    sections: [
      { heading: 'Start with a clear idea of what you want assessed', paragraphs: [
        'People decide to sell gold for many reasons: a piece may no longer be worn, a chain may be broken, or a family may be sorting belongings. Whatever the reason, begin by listing the items you want a buyer to assess. Separate jewellery from coins or bars, and note visible stones, repairs, missing clasps and other materials. This list makes it easier to ask whether a business considers each item.',
        'Do not try to decide the value from appearance alone. Colour, weight in your hand, age, style and a stamp can provide clues, but none tells the whole story about gold content or a buyer’s offer. A piece may contain more than one material, and its gold content may not match an old description. Ask for an item-specific explanation rather than relying on a general estimate.',
        'The phrase Sell Gold Near Me can help locate nearby options, but it does not verify a particular shop or its terms. This website does not publish confirmed Sell Gold Near Me branches or transaction details. Check each prospective business directly and use the steps below to understand how it assesses an item.'
      ] },
      { heading: 'Step 1: Verify the buyer and the visit details', paragraphs: [
        'Before travelling, confirm the business name, current address, opening hours and whether an appointment is needed. Use a current official business channel if possible and cross-check an unfamiliar listing. Search pages can be outdated, and several businesses can have similar names. If the location or contact details conflict, ask which branch is operating before carrying jewellery there.',
        'Ask whether the buyer considers your item category. Some businesses may have different policies for jewellery, coins, bars, broken items or stone-set pieces. Also ask if it requests identification or supporting paperwork. Requirements depend on the buyer and circumstances; this guide cannot establish one document rule for every transaction in Sri Lanka.',
        'Plan how to carry the items securely and how you will return if you do not accept an offer. If you are visiting more than one business, keep your item list and questions with you. Confirm hours on the day, because a listing may not reflect a schedule change.'
      ], bullets: ['Confirm the exact location and hours', 'Ask whether an appointment is required', 'Check eligibility for each item type', 'Clarify documentation requirements before travelling'] },
      { heading: 'Step 2: Prepare jewellery without changing it', paragraphs: [
        'Group similar items and keep loose stones or detached pieces separate. Write down visible hallmarks or any paperwork you already have, but treat these as background information rather than a guaranteed test result. If a clasp is loose or a stone is unstable, tell the buyer before an examination begins.',
        'Avoid filing, melting, cutting or dismantling jewellery to estimate its gold content. Such changes can be irreversible and may make the item harder to assess in its original form. Avoid harsh cleaning as well; a professional can explain whether ordinary dirt affects the assessment. Do not remove stones simply because you expect them to be excluded from a gold calculation.',
        'If you bring a receipt or certificate, ask whether it is useful and what it can establish. A document may identify a purchase or product specification, but the buyer may still assess the item itself. Keep personal documents secure and do not send them through an unofficial contact merely because an online listing requests them.'
      ] },
      { heading: 'Step 3: Understand purity and weight checks', paragraphs: [
        'Purity is the proportion of gold in a material, often described in karats or fineness. A buyer may use a method suited to the item and explain what the result means. Ask what is being tested and whether the result applies to the whole piece or only a particular surface or section. A hallmark can be context, but it should not be treated as a complete assessment on its own.',
        'Weight also needs a clear unit and a clear definition. Gross weight can include stones, springs, clasps and other non-gold parts. The net weight used for pricing may therefore differ from a household scale reading or a product label. Ask to see the weight used and how the buyer treats components that are not gold.',
        'If an item has several parts, ask whether each part is assessed separately. A chain and clasp may not have identical composition. The buyer’s method and policy can vary, so ask for a plain explanation of the steps and any limitations.'
      ] },
      { heading: 'Step 4: Check the rate basis and calculation', paragraphs: [
        'A rate should be identified by what it applies to and by its unit. Ask whether it is a buying rate, what purity it refers to and whether it is quoted per gram, per pawn or another measure. Do not compare two rate figures until you know that they use compatible units and meanings. A market quote is a reference, not necessarily the final amount for a particular piece.',
        'A useful offer explanation connects the purity result, relevant weight, applicable rate and any adjustment. Ask for each input rather than accepting a total that cannot be explained. If an amount changes after testing or weighing, ask what finding changed and whether the earlier amount was only provisional.',
        'The Gold Price Today page on this website displays source values when the data service is configured. Check the timestamp, buying and selling labels, and source unit. The unit used by the data source has not been confirmed for pawn conversion, so do not treat a per-pawn calculation as established. The page rate does not guarantee a buyer’s offer.'
      ] },
      { heading: 'Step 5: Review the offer and transaction terms', paragraphs: [
        'Before deciding, ask whether the amount is an estimate or a final offer and whether any fee or deduction applies. Ask what a fee covers and when it is charged. If stones or non-gold parts are excluded, make sure you understand how that affects the weight and amount. Terms differ by buyer; do not assume that an assessment is free or that you must sell after receiving one.',
        'Compare offers using the same basis. Write down the item, purity, weight, unit, rate and adjustments for each buyer. If the figures differ, check whether the underlying information differs as well. A larger headline total may reflect a different purity assumption, a different weight or an omitted deduction rather than a better comparable offer.',
        'Read any transaction record before agreeing. Confirm that it identifies the items and amount correctly and that you understand the payment arrangement. Ask for a copy if available. Take time to ask questions or to leave with your jewellery if you are not comfortable with the explanation.'
      ] },
      { heading: 'Payment arrangements and records', paragraphs: [
        'Payment methods and timing are set by each business and should be confirmed before a sale. Ask which methods are available, when payment occurs and what record you will receive. Do not rely on an informal promise when the written or electronic terms say something different. If a payment arrangement is unclear, ask the business to explain it before handing over an item.',
        'Keep any receipt, assessment record or communication that describes the transaction. Check that the record matches your understanding of the item and amount. If you spot a difference, raise it before finalizing. Avoid sharing account or identity details through a channel you have not verified as belonging to the business.',
        'A general article cannot promise instant payment, a particular method or a guaranteed payout. Those details vary. The safest approach is to confirm the exact arrangement with the buyer and decide whether the terms are acceptable before proceeding.'
      ] },
      { heading: 'Common mistakes to avoid', paragraphs: [
        'One common mistake is treating a stamped karat as the final answer. A mark may be worn or may describe only part of an item. Another is comparing a buying rate with a selling rate, or a per-gram figure with a different unit. Ask what each number represents before deciding what it means for your jewellery.',
        'It is also easy to overlook non-gold components. A stone-set item’s gross weight may include materials that are not priced as gold. Ask which weight is used. Avoid changing an item before the assessment, and do not accept a verbal total without asking how it was calculated.',
        'Finally, do not let travel time or urgency substitute for a clear decision. You can verify details before visiting, compare another offer and review the terms. No responsible guide can guarantee the highest offer for an unseen item, so be wary of promises that skip the assessment process.'
      ] }
    ],
    faqs: [
      { question: 'What should I do first when I want to sell gold in Sri Lanka?', answer: 'List the items, note stones or visible damage, and verify a buyer’s current address, hours and item eligibility. Ask what assessment and documentation steps to expect before travelling.' },
      { question: 'Can I sell broken gold jewellery?', answer: 'Some buyers may consider damaged items, but eligibility varies. Ask how the piece will be tested and weighed and how missing or non-gold components are handled.' },
      { question: 'Does a receipt guarantee a particular offer?', answer: 'No. A receipt can provide purchase context, but an item-specific assessment and the buyer’s current terms determine the offer. Ask how the document is used.' },
      { question: 'How do I compare two gold offers?', answer: 'Compare purity, net weight, rate and unit, deductions and transaction terms. Make sure both figures describe the same items and use the same measurement basis.' },
      { question: 'Must I accept an offer after an appraisal?', answer: 'Ask the buyer whether an appraisal has a fee or creates an obligation. Terms vary, so confirm them before the assessment begins.' }
    ],
    relatedSlugs: ['how-to-find-a-gold-buyer-near-me', 'gold-purity-testing-guide', 'gold-valuation-explained']
  },
  {
    title: 'Gold Price Today in Sri Lanka – Understanding Buying and Selling Prices',
    slug: 'gold-price-today-sri-lanka-guide',
    seoTitle: 'Gold Price Today Sri Lanka | Buying vs Selling Rates',
    metaDescription: 'Understand Sri Lanka gold buying and selling rates, karat purity, grams and pawns, jewellery offers and how to read a rate table.',
    primaryKeyword: 'Gold Price Today Sri Lanka',
    secondaryKeywords: ['Gold Buying Price Sri Lanka', 'Gold Selling Price Sri Lanka'],
    category: 'Gold rate guide',
    excerpt: 'A gold rate is meaningful only when you know which side of the market it describes, its unit and its timestamp. This guide explains how to read the rate table without treating it as a guaranteed jewellery offer.',
    imageKey: 'gold-price-today-sri-lanka-guide',
    imageAlt: 'Gold bars and jewellery arranged on a pale ivory surface',
    sections: [
      { heading: 'Buying price and selling price describe different sides', paragraphs: [
        'A buying price generally refers to a price a buyer may use when purchasing gold from a customer. A selling price generally refers to a price at which gold is offered for sale to a customer. The exact labels and calculation rules depend on the data provider and the business displaying them, so read the page’s definitions rather than assuming that every provider uses the terms identically.',
        'If you plan to sell jewellery, the figure you want to understand is usually the buying side, but it still may not equal the offer for your complete item. A table can show a reference rate by purity while a buyer separately considers net gold weight, item construction and stated adjustments. The rate is one input in an item appraisal, not a promise of proceeds.',
        'The difference between buying and selling prices can reflect market spread and other factors in a particular source’s data. Do not add the two figures, average them or substitute one for the other without understanding the source’s meaning. When asking a buyer about a quote, state the figure and unit you are referencing and ask how it is applied to your item.'
      ] },
      { heading: 'What 24KT, 22KT, 21KT and 18KT mean', paragraphs: [
        'Karat is a way of describing gold purity in an alloy. As common reference proportions, 24KT is treated as nearly pure gold, 22KT as about 91.6% gold, 21KT as about 87.5%, and 18KT as about 75%. These percentages are useful for understanding the relationship between karat labels, but an item’s actual composition is assessed using an appropriate method rather than inferred solely from a label.',
        'Jewellery may contain other metals to change colour, strength or working properties. A 22KT piece therefore includes alloying material as well as gold; an 18KT piece contains a larger proportion of other metals by reference. Higher karat does not automatically mean a particular finished item will receive a particular amount, because weight, test results, rate basis and buyer terms also matter.',
        'Some pieces carry a stamp or hallmark, but a mark can be worn, incomplete or applied to one component rather than every part. Ask how a buyer checks the piece and whether the result is uniform across the item. If a table displays an estimate for lower karats derived from a 24KT base, look for a clear estimate label and avoid reading it as a confirmed assay.'
      ] },
      { heading: 'Grams, troy ounces and pawns: confirm the unit', paragraphs: [
        'A rate and a weight must use compatible units. A table quoted per gram should be compared with a weight in grams; a quote per troy ounce requires a conversion to that unit before arithmetic. Do not compare a per-gram figure with a total weight in a different unit and assume the amounts are directly comparable.',
        'In Sri Lankan conversations, people may refer to a pawn when discussing gold. The exact conversion must be confirmed with the rate source or buyer before you calculate an amount. Some contexts use a pawn as eight grams, but this site’s source unit has not been verified for pawn pricing. Its calculator therefore does not enable pawn-based results. Verify the definition rather than relying on a familiar term.',
        'A timestamp is just as important as a unit. Rates can change, and a value from one time should not be compared casually with a value from another. Note the source update time and time zone, then ask whether the rate a buyer quotes is current for the moment of assessment. An old screenshot or a saved message may no longer represent current information.'
      ] },
      { heading: 'Factors that can move a gold reference price', paragraphs: [
        'Gold is traded in international markets, and quoted values can be affected by global supply and demand, economic expectations, currency movements and local market conditions. A Sri Lankan rupee reference can move when the underlying international value changes or when exchange-rate conditions change. The effect is not a straight-line forecast, and this article does not predict where prices will go.',
        'Different providers can publish different values because they may update at different times, use different sources, units, spreads or calculation conventions. That does not automatically mean that one number is erroneous. Compare the timestamp, currency, unit and whether the value is a buying or selling rate before drawing a conclusion.',
        'For an individual sale, the displayed market reference is only background information. A buyer’s offer can depend on the assessed item and its own terms. Checking a current rate can help you ask more precise questions, but it cannot establish an item’s purity or guarantee an offer.'
      ] },
      { heading: 'Why a jewellery offer can differ from the rate table', paragraphs: [
        'A rate table may show a reference amount for a given karat and unit. Jewellery is a physical item with a measured weight and a composition that may include other materials. If a ring weighs a certain amount on a scale, that gross weight can include a gemstone or setting. The weight used for a gold calculation may therefore be different, depending on the buyer’s method.',
        'Purity is another distinction. A stamp does not necessarily describe every part of a repaired or mixed-material piece. Testing may identify a result that differs from an assumed karat. Ask what method was used, what it can tell you and how the result changes the calculation. If a lower-karat table entry is labelled an estimate, do not confuse it with the measured result for your piece.',
        'Deductions or adjustments may also affect the offer, but they should be explained by the buyer. Ask what an adjustment represents, how it is calculated and whether it applies to your item. A clear comparison separates the rate reference from the final item offer and identifies each step that connects one to the other.'
      ] },
      { heading: 'How to read the Gold Price Today table on this site', paragraphs: [
        'The Gold Price Today page is the only page on this website that contains the rate widget and calculator. The widget is designed to show 24KT, 22KT, 21KT and 18KT rows, with buying and selling columns, purity references and the time associated with source data. It checks for updated data on a 30-second interval when the page is open and the browser is active.',
        'Start by checking the status label and update timestamp. A loading state means the page is waiting for a valid response. An unavailable state means a current record could not be retrieved or validated. Do not treat a blank or unavailable value as zero, and do not use a cached number as a current quote. The service configuration and source availability affect whether live values appear.',
        'Next, identify the row, purity and side of the table you need. Check the source unit before using the number in a calculation. Lower-karat figures derived from a 24KT base are estimates and are marked accordingly. The calculator uses the data provided to the same page, but it remains disabled when a unit-dependent calculation has not been confirmed. Rates are not added to the homepage or to these articles.'
      ] },
      { heading: 'A careful way to use rates when considering a sale', paragraphs: [
        'Use a rate as a question prompt. You might ask a buyer: “What unit is this buying rate quoted in, when was it updated, and how does it apply to my item’s tested purity and net weight?” This is more useful than asking only whether a headline figure is high. It gives the business a chance to explain the method behind its offer.',
        'Keep the table and an item appraisal separate in your notes. Write down the table’s timestamp and unit, then record the buyer’s purity result, weight, rate basis and adjustments. If you obtain another offer, ask for the same details. This method makes differences easier to understand without pretending that a reference rate can value an unseen piece of jewellery.',
        'Do not make a decision based on a prediction that rates must rise or fall. Market movements are uncertain, and timing depends on personal circumstances that this guide cannot assess. If an offer is unclear, ask for an explanation or compare another business after confirming its address and terms.'
      ] }
    ],
    faqs: [
      { question: 'What is the difference between a gold buying price and selling price?', answer: 'A buying price generally describes what a buyer may use when purchasing gold from a customer; a selling price generally describes gold offered for sale to a customer. Check the data provider’s definitions because labels can vary.' },
      { question: 'How much pure gold is in 22KT?', answer: 'A common reference proportion for 22KT is about 91.6% gold. A specific jewellery item still needs an appropriate assessment, and its weight and transaction terms also affect an offer.' },
      { question: 'How many grams are in a pawn?', answer: 'The conversion should be confirmed with the rate source or buyer. Some local contexts use eight grams, but the rate source connected to this site has not been confirmed for pawn-based calculations.' },
      { question: 'Why can a jewellery offer differ from the rate shown online?', answer: 'The table may be a reference rate, while an item offer may use tested purity, net gold weight, a source unit and stated adjustments. Ask the buyer to explain the calculation.' },
      { question: 'Does the rate on this site guarantee a sale price?', answer: 'No. A displayed rate is not a guaranteed offer. It depends on a valid source record and is separate from an item-specific assessment and a buyer’s transaction terms.' }
    ],
    relatedSlugs: ['gold-valuation-explained', 'how-to-sell-gold-in-sri-lanka', 'gold-purity-testing-guide']
  },
  {
    title: 'How Gold Purity Testing Works Before Selling Jewellery in Sri Lanka',
    slug: 'gold-purity-testing-guide',
    seoTitle: 'Gold Purity Testing | Jewellery Appraisal Guide',
    metaDescription: 'Learn why purity matters, what hallmarks can tell you, how common testing approaches differ and what to ask during a gold valuation.',
    primaryKeyword: 'Gold Purity Testing',
    secondaryKeywords: ['Gold Testing Colombo', 'Gold Valuation Sri Lanka'],
    category: 'Gold testing guide',
    excerpt: 'Purity testing helps distinguish the amount of gold in an alloy, but a test result is only one part of an appraisal. Learn what to ask about methods, limits and weight.',
    imageKey: 'gold-purity-testing-guide',
    imageAlt: 'Gold jewellery beside a purity testing instrument on an ivory work surface',
    sections: [
      { heading: 'Why purity matters when jewellery is assessed', paragraphs: [
        'Gold jewellery is commonly made from an alloy rather than pure gold alone. Other metals can affect strength, colour and how a piece is made. Purity describes the proportion of gold in that material, and it is one of the inputs a buyer may use when considering an item. A weight without a purity context does not describe the quantity of gold in the piece.',
        'Karat is one way to express gold content. As common reference proportions, 24KT is treated as nearly pure gold, 22KT is about 91.6%, 21KT about 87.5%, and 18KT about 75%. Those figures explain the labels; they do not prove that a particular item has that composition. A test, the item’s construction and the buyer’s valuation method still matter.',
        'Purity also helps explain why two pieces of similar size and weight can be treated differently. One might contain a greater proportion of gold, while another might include stones or other components. Ask a buyer to separate its purity finding from the weight and rate used. A clear explanation makes it easier to understand the amount being offered without assuming a result before testing.'
      ] },
      { heading: 'Hallmarks and stamps are clues, not a complete appraisal', paragraphs: [
        'A hallmark, karat stamp or maker mark can be useful information. It may identify a claimed fineness, an origin or another product detail. The meaning of marks depends on the system and the item. A mark can be worn, hard to read, incomplete or located on a component that is not representative of the whole piece. Some jewellery may have been repaired or altered after it was marked.',
        'Do not scratch or file a piece yourself in an attempt to reveal a stamp. A mark may be hidden by wear or dirt, and changing the surface can damage the item. If you can read a stamp, note what it says and show it to the person assessing the jewellery. Ask whether the mark is treated as background information or as a verified result in the buyer’s process.',
        'A stamp is not the same as a current laboratory report, and a report also needs context: what material was tested, when, and by which method? The buyer may still want to examine the item. If the piece has different components, ask whether the same mark is assumed to apply to every section. A careful answer should make the limits clear instead of treating one small stamp as proof of everything.'
      ] },
      { heading: 'Common testing approaches at a general level', paragraphs: [
        'Testing methods vary. Some approaches examine a small area or take a sample, while others provide an instrument reading from a surface. A buyer may choose a method based on the item, its construction and the purpose of the check. Ask which method is used before it begins, whether it can alter the jewellery and what the result can reasonably establish.',
        'Touchstone and chemical methods are used in some settings. They can involve rubbing or preparing a small contact area and applying reagents to compare a reaction. Depending on the procedure, a small surface mark or abrasion may occur. This is not a do-it-yourself process: chemicals and techniques require appropriate handling, and the result can be affected by the test area and material layers.',
        'Electronic devices may estimate or indicate properties from an electrical or other instrument response. Results can depend on calibration, surface condition, plating, shape and whether the tested area represents the whole piece. An instrument reading should be explained in context rather than presented as infallible. Ask whether it is a screening result or part of a broader appraisal.',
        'X-ray fluorescence, often shortened to XRF, can provide a surface composition reading without needing to cut a sample when suitable equipment and conditions are available. Availability is not universal, and a surface reading does not automatically prove the composition of the entire item. Coatings, solder, hollow construction and mixed components may affect interpretation. Ask what area was measured and what limitations apply.'
      ] },
      { heading: 'Non-destructive testing and its limits', paragraphs: [
        'People often ask for a non-destructive test because they want to preserve jewellery. The phrase means that the chosen procedure is designed not to remove or intentionally damage material in ordinary use, but it does not mean that every method is appropriate for every item or that every result is conclusive. Confirm what will actually be done to your piece before agreeing.',
        'A non-destructive surface reading can be useful as one part of a check, but it may not reveal what is inside a plated, filled, layered or assembled object. A reading at one point may not represent a different clasp, soldered join or setting. If the result seems inconsistent with a visible stamp or another document, ask whether more than one area should be assessed or whether another method is needed.',
        'If a buyer proposes a method that can leave a mark, file material or otherwise change an item, ask where it will be used, why it is needed and whether a less intrusive alternative exists. You can decline a test if you are not comfortable with its effect. Terms, equipment and qualifications differ, so do not assume any named method is used by a particular business until that business confirms it.'
      ] },
      { heading: 'Purity testing is separate from weight verification', paragraphs: [
        'A purity result answers a different question from a weight reading. Purity concerns the proportion of gold in the tested material; weight concerns how much material is being measured. A piece can be heavy but contain less gold than expected, or be small but have a higher karat. Both inputs, together with an applicable rate and any adjustments, can affect an estimate.',
        'Ask whether the scale shows gross weight or the net weight used for gold pricing. Gemstones, springs, clasps and other non-gold components can affect the total. A buyer’s process for these parts may vary. Ask whether they are weighed separately, excluded or handled another way, and request the weight basis used in the offer.',
        'The scale should show a unit that can be compared with the rate unit. If the rate is per gram, ask what weight in grams is used. If a buyer uses a local unit such as a pawn, verify exactly how it is defined before doing arithmetic. This site’s source rate unit has not been confirmed for pawn calculations, so its related calculator remains restricted.'
      ] },
      { heading: 'How a test result becomes an appraisal', paragraphs: [
        'A test result does not by itself determine the final amount. The buyer may combine the result with a weight, a rate reference and transaction-specific terms. Ask which rate and unit are applied, whether the result is treated as an estimate, and whether any deduction or adjustment is included. The buyer should explain how the parts connect in its own process.',
        'If the test identifies different readings in different areas, ask how the buyer resolves that difference. A piece can contain multiple components, and the most useful explanation may distinguish a stone setting, clasp, repair or plated portion from the main body. Avoid accepting a single unexplained number as a description of every material in a complex item.',
        'Keep the test result and the offer details together in your notes. Record the method described, the area tested, the stated purity, the weight and rate basis, plus any adjustment. If you later compare another appraisal, these notes help you ask why results differ. A difference may come from a method, sample area or unit, not just a different price.'
      ] },
      { heading: 'Questions customers can ask during testing', paragraphs: [
        'It is reasonable to ask questions before and during an appraisal. You can ask what the method is called in plain language, whether the test is destructive, what part of the item will be checked, and what limitations apply. If the answer is technical, ask for an everyday explanation of what the result means and what it does not prove.',
        'You can also ask whether the result will be shown to you and whether it can be recorded. Ask how a hallmark, prior certificate or visible repair is considered. For a multi-part item, ask whether each component is checked separately. These questions help you understand the process without attempting to direct or perform the test yourself.',
        'When comparing Gold Testing Colombo listings or another Gold Valuation Sri Lanka service, verify the business and its claims directly. Do not assume a provider uses XRF or a particular instrument because a search snippet mentions it. Ask the business about the equipment, method and limitations at the location you plan to visit.'
      ], bullets: ['What method will you use and why?', 'Could the test mark or alter my jewellery?', 'Which area or component is being tested?', 'What limitations apply to this reading?', 'How will the result affect the calculation?'] },
      { heading: 'Preparing for a purity check', paragraphs: [
        'Bring the item in its current condition and describe any repairs, plating, stones or mixed materials you know about. If you have a receipt, certificate or hallmark, share it as context and ask how it is considered. Do not remove stones or clean the piece with an unfamiliar chemical before the appointment.',
        'Before testing, ask what will happen and whether any step is irreversible. If you need the jewellery preserved, say that clearly. Confirm whether the buyer can offer an alternative method or whether it cannot assess the item under those conditions. It is better to understand the limitation before a test than to be surprised by a mark or a result that does not answer your question.',
        'After the test, ask for the result, measurement basis and next step. If you do not understand how the finding was used, request an explanation before deciding whether to proceed. You can seek another assessment if you want a comparison, provided you check the other business and its method first.'
      ] }
    ],
    faqs: [
      { question: 'Does a hallmark prove the purity of all parts of a jewellery item?', answer: 'A hallmark can be useful context but may not describe every component, repair or surface. Ask how the item is tested and which areas the mark is understood to cover.' },
      { question: 'Is XRF testing always available and completely conclusive?', answer: 'No. Equipment and availability vary, and a surface reading has limits. Ask what area is tested and whether construction, coatings or mixed parts can affect interpretation.' },
      { question: 'Can a purity test damage jewellery?', answer: 'Some procedures may mark or remove a small amount of material; others are designed to be non-destructive. Ask which method will be used and what effect it may have before agreeing.' },
      { question: 'Why is weight checked separately from purity?', answer: 'Purity describes the gold proportion, while weight measures material. Stones and other parts can affect gross weight, so ask which net weight is used in a calculation.' },
      { question: 'What should I ask about an appraisal result?', answer: 'Ask the method, tested area, stated purity, weight basis, rate unit and any adjustments. Request an explanation of how those inputs lead to the offer.' }
    ],
    relatedSlugs: ['gold-valuation-explained', 'gold-price-today-sri-lanka-guide', 'how-to-sell-gold-in-sri-lanka']
  },
  {
    title: 'Can You Sell Broken Gold Jewellery? A Guide to Old Gold Chains, Rings and Bangles',
    slug: 'sell-broken-gold-jewellery',
    seoTitle: 'Sell Broken Gold Jewellery | Old Gold Guide',
    metaDescription: 'Learn what to ask an old gold buyer about broken chains, damaged rings, bangles, missing receipts, stones, purity checks and weight.',
    primaryKeyword: 'Old Gold Buyer',
    secondaryKeywords: ['Sell Old Gold Jewellery', 'Gold Jewellery Buyer', 'Cash for Gold'],
    category: 'Old jewellery guide',
    excerpt: 'A broken clasp or damaged design does not tell you how much gold a piece contains. This guide explains what to ask when an old gold buyer assesses chains, rings and bangles.',
    imageKey: 'sell-broken-gold-jewellery',
    imageAlt: 'Worn gold chains, a ring and bangles arranged for assessment',
    sections: [
      { heading: 'Can broken gold jewellery be assessed?', paragraphs: [
        'A chain with a broken link, a bent ring or a worn bangle may still contain gold, but whether a buyer will assess it depends on that business’s policies and the item’s construction. A damaged appearance does not establish purity, weight or value. Ask the business directly whether it considers the item before making a trip, and describe the damage accurately.',
        'A broken item may be easier to weigh in some ways and more complicated in others. A chain can have a clasp made from a different material; a ring can include a stone and a setting; a bangle can be hollow, repaired or assembled from more than one part. Ask which components will be tested and which weight will be used. Do not assume the whole gross weight is gold.',
        'This guide is for people comparing an Old Gold Buyer or Gold Jewellery Buyer. Sell Gold Near Me does not verify a particular business or publish branch contact details. Confirm each buyer’s item policy, address, hours, test method and transaction terms through its current official channel.'
      ] },
      { heading: 'Broken chains: links, clasps and repairs', paragraphs: [
        'A broken chain may have a separated link, a missing clasp, a damaged solder joint or several loose parts. Gather the pieces and keep them together in a small secure container. Tell the buyer whether a section is missing and whether any repair has already been attempted. A chain that appears complete may still include a clasp or spring with a different composition.',
        'Ask whether the chain and clasp are checked separately or treated as one item. A hallmark on a clasp does not necessarily describe every link, and a chain can have a repair that changes the material at one point. If a small part is detached, ask whether it will be weighed and tested separately. Request the relevant weight basis rather than relying on a single combined figure.',
        'Do not solder a broken chain or cut away a clasp just to prepare it for sale. A repair could change the item or make its parts harder to identify. If you want to repair the chain for personal use, speak with a jeweller first and compare that decision separately from a sale appraisal. The appraisal process cannot decide whether a repair is worthwhile for you.'
      ] },
      { heading: 'Damaged rings and missing stones', paragraphs: [
        'A bent or cracked ring may still need to be handled carefully. If a stone is loose, point it out before the piece is examined so both you and the person handling it understand the risk. Do not try to remove a setting yourself. A stone may have personal or resale significance, but whether a buyer considers it separately is a matter to confirm with that business.',
        'A ring’s scale weight can include a gemstone, setting and other materials. Ask how the buyer separates or accounts for those parts. If an estimate uses an assumed stone weight, ask how the assumption was made and whether it affects the net gold figure. The net weight is often more relevant than the gross weight for a gold calculation, but each buyer should explain its own approach.',
        'A damaged shape or worn surface can make a hallmark difficult to read. That does not provide enough information to infer a karat. Ask what purity check is appropriate for the item and whether the test could leave a mark. If preservation matters, say so before the test begins and ask what alternatives are available.'
      ] },
      { heading: 'Old bangles, hollow pieces and repairs', paragraphs: [
        'An old bangle may be solid, hollow, hinged, assembled or repaired. Two bangles that look similar can have different constructions. Ask how the buyer identifies the structure, whether a hinge or spring is treated separately and how the net gold weight is determined. A large-looking bangle should not be assumed to contain a larger amount of gold than a smaller one.',
        'Repairs can create another question. A soldered joint or replacement component may differ from the original material. Tell the buyer about repairs you know of and ask whether the repair area is assessed separately. Do not hide a repair because you worry it will affect the offer; clear information helps the buyer explain the result and reduces confusion if a test finds different readings.',
        'If several bangles form a set, ask whether each is assessed individually. A single combined weight can make it hard to understand whether different pieces have different purity or components. Request a record of the weight and result by item when practical. This can help you compare an offer without mixing assumptions from one piece with another.'
      ] },
      { heading: 'Jewellery without receipts or certificates', paragraphs: [
        'People may have old jewellery without a receipt, certificate or original box. Ask the buyer what documents it requires before visiting. Requirements vary by business and situation, and a general guide cannot promise that a particular item can be sold without paperwork. Do not take an online comment as a universal rule.',
        'If you do have a receipt, certificate or appraisal, bring it only after confirming that it is useful. A document may describe a product at an earlier time but may not establish the present condition or the composition of every component. The buyer may still check the item. A missing paper does not reveal purity either way; the assessment method needs to be explained.',
        'Be cautious if an unverified person asks you to send identity documents or jewellery photographs through an unofficial channel. Confirm who is requesting them and why. Do not publish personal information in a public comment or share documents with a listing you have not verified as belonging to the business.'
      ] },
      { heading: 'Stones, non-gold parts and net weight', paragraphs: [
        'A piece can include gemstones, glass, enamel, steel springs, solder, plating or other material. These elements may affect gross weight and the way an item is tested. Ask which components are considered gold, whether stones are excluded from the weight and whether any part is assessed separately. The buyer’s answer should distinguish the item as a whole from its gold content.',
        'A household scale cannot usually identify purity and may not be suitable for small jewellery weights. Even if you weigh a piece at home, treat that number as an informal reference only. Ask to see the measurement used for an offer and confirm its unit. If you compare multiple offers, make sure each one uses a consistent net-weight basis.',
        'If a stone or component is excluded, ask how the exclusion affects the amount. If a deduction applies, ask what it represents and whether it is a weight deduction, a fee or another adjustment. These terms can mean different things. A clear explanation helps you understand the calculation without making assumptions about a buyer’s process.'
      ] },
      { heading: 'Preparing broken or old jewellery for an appointment', paragraphs: [
        'Before travelling, place loose parts in a secure pouch and make a simple list. Note what is broken, which stones are loose and whether any piece has a repair. Bring documents you already have if the business says they are relevant. Keep jewellery with you and avoid leaving it in a vehicle while you complete other errands.',
        'Ask whether the business needs an appointment, whether it accepts each type of item and what the assessment may involve. Confirm whether any test could mark or alter the piece. If you are concerned about a stone or sentimental feature, make that clear at the start. You can ask the buyer to explain the proposed steps before handling or testing begins.',
        'After the assessment, record the purity finding, net weight, rate, unit and deductions. Ask whether an offer is provisional or final. If you decide not to sell, clarify whether there is a fee or other condition. Keeping the item list and notes helps you compare another buyer’s explanation later.'
      ] },
      { heading: 'How to compare an old-gold offer fairly', paragraphs: [
        'Compare offers for the same pieces, not a mixed group in one conversation and a different group in another. Note whether stones or broken sections are included. Ask each business to state the assessed purity and weight and which rate is applied. If an item is complex, request separate details for each piece or component.',
        'A rate advertised for a specific karat and unit may not be a quote for your item. Confirm whether the figure is a buying price, when it was updated and how it connects to the test result. Ask what fees or adjustments apply and whether they are reflected in the final amount. Compare the net result only after you understand each input.',
        'Avoid assuming that a broken item must be worth less solely because of its design or condition. The gold-content assessment and the buyer’s terms matter, while repair costs or resale value may be separate considerations. Ask what the buyer is valuing and whether any non-gold feature is included. Do not rely on a promise of a “best” offer without a clear calculation.'
      ] }
    ],
    faqs: [
      { question: 'Can I sell a broken gold chain?', answer: 'Some buyers may assess broken chains, but item policies differ. Ask whether the chain and clasp are checked and weighed together or separately and how missing parts are handled.' },
      { question: 'Can I sell a ring with a missing or loose stone?', answer: 'Ask the buyer whether it will assess the ring and how it handles the setting and stone. Mention a loose stone before the item is handled and do not remove it yourself.' },
      { question: 'Can old gold jewellery be assessed without a receipt?', answer: 'Documentation requirements vary. Confirm them with the business before travelling. A receipt can provide context but does not replace an item-specific purity and weight assessment.' },
      { question: 'Are stones included in the gold weight?', answer: 'The treatment varies by buyer and item. Ask whether stones and non-gold components are excluded, weighed separately or handled through another stated method.' },
      { question: 'Should I repair a broken item before selling it?', answer: 'Do not alter an item just to prepare for an assessment. Ask a suitable professional about repair separately, and compare that choice with the buyer’s process and terms.' }
    ],
    relatedSlugs: ['gold-purity-testing-guide', 'how-to-sell-gold-in-sri-lanka', 'cash-for-gold-colombo-guide']
  },
  {
    title: 'Cash for Gold in Colombo – How to Compare Gold Buying Offers Fairly',
    slug: 'cash-for-gold-colombo-guide',
    seoTitle: 'Cash for Gold Colombo | Compare Offers Fairly',
    metaDescription: 'A practical Colombo guide to cash for gold: compare purity, net weight, rate units, deductions, payment terms and buyer details before deciding.',
    primaryKeyword: 'Cash for Gold Colombo',
    secondaryKeywords: ['Colombo Gold Buyer', 'Gold Buyers Colombo'],
    category: 'Colombo selling guide',
    excerpt: 'Cash for gold offers are easiest to compare when each buyer explains the same inputs. Use this guide to review purity, net weight, rate basis, deductions and payment arrangements.',
    imageKey: 'cash-for-gold-colombo-guide',
    imageAlt: 'Gold jewellery arranged for a careful valuation in warm natural light',
    sections: [
      { heading: 'What cash for gold means', paragraphs: [
        'Cash for Gold describes a broad type of transaction in which a business may purchase gold items and pay according to terms it sets. In Colombo, as elsewhere, the label does not tell you which items a buyer accepts, whether an assessment costs anything, how quickly payment is made, or how a final amount is calculated. Ask the business to explain those details before you travel or hand over an item.',
        'A conversation or online estimate is not necessarily a confirmed offer. Jewellery must often be inspected to understand its materials, purity and usable gold weight. A quote based on a description or photograph can leave important details unresolved, including stones, repairs and mixed components. Treat an early figure as provisional unless the buyer clearly states otherwise and explains its conditions.',
        'This guide does not verify or recommend a particular Colombo Gold Buyer. Business policies and legal requirements may differ and can change. Confirm current details through the business’s own channel, and make a decision only after you understand the item assessment, payment method and any conditions attached to the transaction.'
      ] },
      { heading: 'Prepare one consistent comparison', paragraphs: [
        'To compare Gold Buyers Colombo on a fair basis, first decide which exact items you want assessed. Make a list and note visible stones, broken parts, unusual clasps or repairs. If one buyer assesses a single chain and another assesses a mixed group of jewellery, the resulting totals are not directly comparable. Keep the item group consistent or request item-by-item figures.',
        'Use the same questions with each business: what purity result was found, what net gold weight was used, what rate and unit applied, and what adjustments or fees affected the amount? Record the answers and the date. Rates can change, so offers made at different times may not share the same reference even if all other inputs appear similar.',
        'You can ask for an estimate in writing or make your own notes while the calculation is explained. A useful record distinguishes facts about the item from the buyer’s terms. It should not rely on a single headline number with no unit, timestamp or explanation. If a buyer cannot yet provide a final amount, ask what further assessment is needed.'
      ], bullets: ['Same pieces and item grouping', 'Purity result for each relevant item', 'Net gold weight and measurement unit', 'Rate basis and time checked', 'All deductions, fees and payment conditions'] },
      { heading: 'Understand purity before comparing totals', paragraphs: [
        'Karat is a way of describing gold proportion in an alloy. A 22KT item is not equivalent to the same weight of 18KT gold, and two pieces with different purity should not be compared by gross weight alone. Ask how the buyer checked the item and whether the result applies to the whole piece or a particular part.',
        'Hallmarks or stamps can be useful clues but are not a complete assessment. A mark may be worn, hard to read, altered, or located on a component that does not represent the whole item. A buyer may use an additional test. Ask what method is being used, whether it can affect the item and how the result enters the calculation.',
        'If you are given a purity percentage, ask how it relates to the karat figure or rate used. Do not convert an unclear result yourself and assume it matches the buyer’s method. When comparing offers, note the assessed purity for each item so that differences in the final amount can be connected to a stated input rather than guessed at.'
      ] },
      { heading: 'Check net gold weight and non-gold parts', paragraphs: [
        'The total scale weight of a ring or necklace can include stones, enamel, steel springs, solder and other materials. The weight used to calculate gold content may therefore differ from the gross weight. Ask whether the buyer separates or excludes any component, how that is done and whether the resulting net figure is shown to you.',
        'A chain clasp may contain a different material from the chain, and a stone setting can add weight without adding gold. An old bangle may be hollow or contain a hinge. These details do not automatically determine an offer, but they can explain why two pieces of similar size receive different calculations. Ask for an item-specific explanation rather than relying on appearance.',
        'Confirm the unit on both the scale and rate. A gram-based weight cannot be multiplied directly by a rate quoted per pawn or another unit without a correct conversion. If the buyer uses a local unit, request the equivalent explanation in a unit you understand. Keep the original displayed unit in your notes so you can check that the calculation is internally consistent.'
      ] },
      { heading: 'Review rates, fees and deductions', paragraphs: [
        'A market reference is not automatically the amount paid for an item. A displayed figure may be for a different purity, unit, product or side of a buying and selling quote. Ask which rate applies to your assessed item, when it was current and whether it is a reference or the buyer’s actual calculation rate.',
        'Ask the buyer to name each deduction or adjustment and explain what it represents. A deduction might relate to a stated service fee, non-gold weight, a purity result or another condition; the term alone does not reveal which. Request the amount or method for each adjustment and ask whether it is already reflected in the final figure to avoid counting it twice.',
        'Compare net outcomes only after the inputs are aligned. If one offer is higher but uses a different weight basis or leaves a fee unexplained, you do not yet have a like-for-like comparison. You may decide that convenience or a clear process matters alongside price. Keep the distinction between what you know and what remains uncertain in your notes.'
      ] },
      { heading: 'Clarify payment expectations and records', paragraphs: [
        'Payment method and timing are business-specific. Before agreeing, ask which methods are available, when payment is made, and whether any additional steps are required. Do not assume that the words “cash for gold” promise a particular form or timing of payment. Confirm the arrangement directly and consider whether it suits your needs.',
        'Read any receipt, transaction record or terms before completing a sale. Check that the description, weight or amount shown matches what was explained. Ask for a copy and clarify how corrections are handled if you spot an error. If an identity document or other information is requested, ask why it is needed and how the business handles it; requirements should be verified with that business.',
        'Keep jewellery with you until you understand the step at which ownership transfers and payment becomes due. If the business proposes to retain an item for testing or another reason, ask what record is made and when the item will be returned or the transaction completed. These questions help prevent misunderstandings without assuming that every buyer follows the same process.'
      ] },
      { heading: 'Warning signs and common mistakes', paragraphs: [
        'A promise of the “highest price” does not explain how an item is assessed. Ask for the rate, weight, purity and adjustments behind the claim. Be careful with a guaranteed payout quoted before the buyer has seen the pieces, especially if the amount depends on details that have not yet been checked. A general promotion is not a substitute for item-specific terms.',
        'Do not compare a rate per gram with a total offer for a mixed group without reconciling the unit and item details. Do not assume all jewellery is the same karat, that a hallmark proves the full piece, or that a household scale provides the net gold weight. If a figure changes, ask what new information led to the change and request the updated calculation.',
        'Pressure to decide immediately is a reason to slow down and read the terms. Avoid sharing personal documents or valuable-item photographs with an account you have not verified as belonging to the business. Confirm the Colombo location and opening hours before carrying jewellery there, especially if map and business information disagree.'
      ] },
      { heading: 'A practical visit checklist', paragraphs: [
        'Before leaving, confirm the business identity, exact address, opening hours and whether the branch can assess your type of item. Ask if an appointment or document is needed. Plan how you will keep the items secure during travel and take only what you intend to discuss. You can keep an item list separate from any sensitive documents.',
        'During the assessment, note each item’s purity result, weight, unit, rate and adjustments. Ask to see or hear the explanation for every input and whether a quote is provisional or final. If something is unclear, ask the buyer to restate it in ordinary language. You may request time to review the terms and compare another option.',
        'After deciding, check the transaction record and payment arrangement. If you decline, ask whether an assessment fee or other condition applies and make sure your items are returned. A careful comparison does not require specialist knowledge: it requires consistent questions, clear units and enough time to understand what is being offered.'
      ] }
    ],
    faqs: [
      { question: 'How do I compare cash for gold offers in Colombo?', answer: 'Compare the same items and record each purity result, net weight, unit, rate, adjustments and payment terms. Ask each business to explain its calculation and confirm its current location before travelling.' },
      { question: 'Does a cash for gold quote guarantee payment?', answer: 'Not necessarily. An early estimate may depend on an inspection or test. Ask whether a figure is provisional or final and what conditions could change it.' },
      { question: 'Should I accept the first offer?', answer: 'That is your choice. You can ask for the calculation, review the terms and compare another buyer, provided you confirm any assessment fees or conditions first.' },
      { question: 'Are fees always deducted?', answer: 'Terms vary by business. Ask whether any fee or deduction applies, what it represents and how it affects the final amount before agreeing.' },
      { question: 'How are payments made?', answer: 'Payment methods and timing differ. Confirm the available method, timing and transaction record directly with the buyer.' }
    ],
    relatedSlugs: ['gold-buyer-colombo-guide', 'gold-valuation-explained', 'how-to-sell-gold-in-sri-lanka']
  },
  {
    title: 'Gold Valuation Explained – How Weight, Purity and Market Rates Affect Your Offer',
    slug: 'gold-valuation-explained',
    seoTitle: 'Gold Valuation Explained | Weight, Purity and Rates',
    metaDescription: 'Understand gold valuation in Sri Lanka: gross and net weight, karat purity, market rate references, stones, deductions and a clearly labelled example.',
    primaryKeyword: 'Gold Valuation',
    secondaryKeywords: ['Gold Buyer Sri Lanka', 'Gold Jewellery Valuation', 'Gold Buyer Near Me'],
    category: 'Gold valuation guide',
    excerpt: 'A gold valuation connects information about an item with a rate and the buyer’s terms. Learn how to ask about each input and compare an offer without treating an example as a quote.',
    imageKey: 'gold-valuation-explained',
    imageAlt: 'A gold ring and chain beside a precision scale in soft window light',
    sections: [
      { heading: 'What a gold valuation means', paragraphs: [
        'A Gold Valuation is an assessment used to describe or estimate the value of an item containing gold. The phrase can refer to different things: an insurance or retail appraisal, an estimate of metal content, or a buyer’s purchase offer. These purposes are not interchangeable. Before comparing a figure, ask what kind of valuation it is and whether it is an estimate, a reference or an offer to buy.',
        'For a potential sale, the conversation commonly involves identifying the item, assessing its purity, determining a relevant weight, selecting a rate basis and applying any stated terms or adjustments. The exact process varies by business and item. A necklace with stones, a plain ring, a broken chain and a marked bar can require different questions. Ask the buyer to describe its own steps rather than assume a universal standard.',
        'No guide can calculate a confirmed offer without an item-specific assessment and current buyer terms. This article provides a way to understand the inputs and check arithmetic. Use it to ask informed questions, not as a substitute for a valuation by the business considering your item.'
      ] },
      { heading: 'Gross weight and net gold weight', paragraphs: [
        'Gross weight is the total weight of the object as placed on a scale. It may include gold plus stones, enamel, clasps, springs, solder, inserts or other components. Net gold weight is a term buyers may use for the portion of weight treated as gold in a calculation. Ask the business to define the term it uses, since methods and terminology can differ.',
        'Consider a ring with a gemstone and a metal setting. The scale may show the combined weight, while the buyer may exclude or separately account for the stone or a component. A chain may have a clasp made from different material. The gross number alone therefore may not show how much gold enters a calculation. Ask which parts are included and how any excluded weight is determined.',
        'Weight units matter. If an item is weighed in grams while a displayed rate is quoted per pawn or another unit, the figures must be converted consistently. Ask to see the unit on the scale and the unit attached to the rate. A calculation with mismatched units can look precise while producing a meaningless total.'
      ] },
      { heading: 'Karat purity and what a test can tell you', paragraphs: [
        'Karat indicates the proportion of gold in an alloy on a 24-part scale. As a basic reference, 24KT is treated as nearly pure gold, 22KT corresponds to about 22 parts in 24, 21KT to 21 parts in 24, and 18KT to 18 parts in 24. These ratios help explain why equal weights of different karats do not represent equal gold content.',
        'A mark on a piece can be useful context, but it does not always describe every component or prove the current condition. Stamps may be worn, counterfeit, or attached to one part of a mixed item. A buyer may use a test to assess the material. Ask which method is suitable, whether it could mark the item, where the reading is taken and how the result is interpreted.',
        'The result should be connected to the specific weight and rate used. If a buyer states a karat, ask whether the whole piece is treated at that level or if components are assessed separately. If the result differs from a stamp or certificate, ask what was tested and whether another check is possible. Do not assume that a general description from an online listing establishes the purity.'
      ] },
      { heading: 'Market rates and buyer offers', paragraphs: [
        'A market reference can provide context, but a buyer’s offer may use a particular buying rate, a stated time, a purity category and business-specific terms. Gold Price Today pages can display figures for different sides of a market or different units. Confirm what the number represents before using it in an estimate.',
        'Rates can move and sources may update at different times. When using a displayed rate, note its timestamp, unit and purity basis. A figure quoted per gram is not directly comparable with one per pawn unless converted correctly. A reference price for a high-purity product also cannot be applied to a lower-purity item without a stated calculation method.',
        'The rate shown on a website does not guarantee that a buyer will purchase a particular item at that figure. It may be an informational reference rather than a transaction quote. Ask the buyer which rate it applies and whether any adjustment is made. You can review the available information on the Gold Price Today page, then confirm the calculation with the business assessing your jewellery.'
      ] },
      { heading: 'Stones, repairs and mixed materials', paragraphs: [
        'Jewellery often combines materials. A stone, pearl, enamel detail, steel spring or decorative insert may be part of the item’s appearance without being gold. Ask whether components are weighed separately, excluded, or treated through another method. The answer helps explain how gross weight becomes the figure used for a gold calculation.',
        'A repair can introduce solder or replacement metal, and an old clasp may not match the chain. A hollow bangle or hinged bracelet can have an internal structure that is not obvious from its exterior. Describe known repairs and point out loose stones before the item is handled. The buyer can then explain whether it assesses the item as a whole or separates portions.',
        'Do not remove a stone or dismantle jewellery simply to make an estimate easier. Altering a piece may damage it or change its personal value. Ask how the item can be assessed in its current condition and whether any test could affect it. If preservation matters, state that before the assessment begins and ask about alternatives.'
      ] },
      { heading: 'Deductions and terms', paragraphs: [
        'A final amount may reflect an adjustment, fee or condition in addition to purity, weight and rate. The word “deduction” is not specific enough to understand a calculation. Ask what each line means, how it is measured and whether it is already included in the amount shown. A clear breakdown makes it easier to compare two offers.',
        'Some adjustments may relate to non-gold weight or to a buyer’s stated process; others can be fees or transaction terms. Do not assume a reason without asking. If an amount changes after testing, ask which new information changed the result. Request the same explanation for every item if a group contains pieces with different purity or components.',
        'An estimate should distinguish inputs from the result. For example, a rate and a weight are calculation inputs, while a stated fee is a separate term. If the buyer gives only a total, ask for enough detail to understand how the pieces connect. You can take time to review the terms and are free to compare options before deciding.'
      ] },
      { heading: 'Worked example: hypothetical arithmetic only', paragraphs: [
        'The following example uses fictional values to show the structure of a calculation. It is not a current gold rate, an offer, a prediction or a representation of any buyer’s terms. Suppose an item’s assessed net gold weight were 9.2 grams and a hypothetical reference rate for its assessed purity were represented by the symbol R rupees per gram. Before any separately stated adjustment, the arithmetic would be 9.2 × R rupees.',
        'If the buyer then stated a hypothetical adjustment D rupees, the illustrative result would be (9.2 × R) − D. Both R and D are placeholders, not real amounts. The equation is useful only if the weight and rate refer to compatible units and the stated purity basis matches the item. If the rate is quoted for another unit or purity, additional conversion or explanation is required.',
        'In a real assessment, ask how the 9.2 gram net weight was obtained, what purity result supports the rate, when the rate was current, and what D represents. If any input is different, the example changes. Do not use a fictional formula to infer a payout; use the buyer’s disclosed inputs and terms for the item being assessed.'
      ] },
      { heading: 'How to review a valuation from start to finish', paragraphs: [
        'First, make a list of the pieces and identify visible stones, repairs or mixed components. Next, ask what test will be used and whether the process is suitable for each item. Confirm the purity result and the weight used. If a result applies only to one area of an item, ask how the rest is considered.',
        'Then check the rate, unit and timestamp. Ask whether it is a buying rate or a general reference, and how it applies to the assessed purity. Request each fee or adjustment separately. Keep notes by item rather than combining figures prematurely. This allows you to compare an offer with another business using a consistent set of details.',
        'Finally, clarify whether the amount is provisional or final, what payment arrangement applies, and whether declining has any fee or condition. Read the transaction record before completing a sale and ask for a copy if available. If the calculation remains unclear, pause and request an explanation. Understanding the basis is more useful than trying to guess whether a headline number is fair.'
      ] }
    ],
    faqs: [
      { question: 'What affects a gold valuation?', answer: 'A sale estimate may consider assessed purity, net gold weight, the rate and unit used, and stated fees or adjustments. Ask the buyer to explain each input for your item.' },
      { question: 'Is gross weight the same as gold weight?', answer: 'Not always. Gross weight can include stones and other materials. Ask how the buyer determines the weight used in its gold calculation.' },
      { question: 'Does a 22KT stamp guarantee a 22KT valuation?', answer: 'A stamp is a clue, but it does not necessarily establish the condition or composition of every part. Ask what test is performed and how its result is applied.' },
      { question: 'Can I use a website rate to calculate an offer?', answer: 'A website rate can provide context if its unit, purity and timestamp are clear. It does not guarantee a buyer’s offer; confirm the rate and terms directly.' },
      { question: 'What does a deduction mean?', answer: 'It may refer to different things depending on the buyer. Ask for the name, amount and reason for each adjustment and whether it is already included in the total.' }
    ],
    relatedSlugs: ['gold-price-today-sri-lanka-guide', 'gold-purity-testing-guide', 'cash-for-gold-colombo-guide']
  },
];

const editorialExtensions: Record<string, { heading: string; paragraphs: string[] }[]> = {
  'gold-buyer-colombo-guide': [{ heading: 'Make the visit useful from the first question', paragraphs: [
    'A good preparation note can be short: list the items, mention visible stones or repairs, and write down the questions you want answered. At the counter, start by confirming which pieces are being assessed and whether the business will return any item that you do not choose to sell. This makes the conversation easier to follow when several pieces have different characteristics.',
    'If a buyer provides a verbal estimate, repeat the figures back and ask whether you understood the unit correctly. A small difference in a unit conversion can change the apparent total. Ask whether the amount is before or after any fees and whether the rate could change during the visit. These clarifications are especially helpful if you later compare an offer from another Colombo business.',
    'After the visit, review your notes while they are fresh. Separate confirmed details, such as a stated weight, from unanswered questions. If you want a second opinion, take the same item list and ask the next business to explain the same inputs. This method keeps the comparison practical and avoids relying on memory or a promotional headline.'
  ] }],
  'how-to-sell-gold-in-sri-lanka': [{ heading: 'A measured decision from first enquiry to payment', paragraphs: [
    'Selling jewellery can involve practical and personal considerations beyond its material value. An item may be inherited, part of a set, or associated with a particular event. Before seeking an offer, decide whether you are comfortable selling the whole piece and whether a stone or design has separate significance to you. A buyer’s metal assessment may not account for sentimental value, and a general estimate cannot decide that question for you.',
    'When you enquire, describe the item honestly without guessing its purity or weight. Ask what information can be provided before an in-person assessment and what must wait until the item is inspected. Confirm whether there is a fee, appointment requirement or document requirement. Keep sensitive information private until you have verified who is requesting it and why.',
    'At an assessment, take notes for each item rather than remembering only the combined total. If the buyer tests more than one area or separates a component, ask which result corresponds to which piece. Before accepting, check that the final amount, payment arrangement and any deductions match the explanation. If you do not understand a term, request a plain-language explanation or pause the decision.',
    'Once you choose to proceed, read the transaction record carefully and keep any copy provided. Confirm how and when payment is made and what the receipt describes. If you decide not to proceed, ask for all items back and check them against your list. Requirements and procedures vary, so these steps are prompts for a clear conversation rather than a guarantee about any business.'
  ] }],
  'gold-price-today-sri-lanka-guide': [{ heading: 'Use a rate table as a reference, not a promise', paragraphs: [
    'A rate table is most useful when you can identify the date or update time, the unit, the purity category and whether a figure represents a buyer or seller side. If any of these details are missing, the number is difficult to apply. Do not compare two tables until you know they are showing equivalent measures. A difference may reflect a different unit, timestamp or definition rather than a change in the underlying market alone.',
    'For a simple conceptual comparison, imagine two pages each showing a rate but one lists a gram and the other a pawn. The displayed numbers will naturally differ in size because the units differ. Converting one value requires knowing the exact local convention used and applying it consistently. If the page does not explain its unit, ask the provider or avoid using that figure for arithmetic.',
    'Purity also matters. A reference for high-purity gold is not a direct per-gram offer for every jewellery item. A lower-karat item contains a different proportion of gold, and a buyer may apply its own rate and terms. The purity result, net weight and rate basis must all line up before an estimate can be understood. A table can help you frame questions, but it cannot replace those item-specific inputs.',
    'Keep a dated note if you are comparing information later. Record the source, time checked, unit and purity shown. Rates can change between an online check and an in-person assessment, so ask which rate is being used at the moment of valuation. If two buyers quote different amounts, compare their calculation details instead of assuming one must have misread the market.'
  ] }],
  'gold-purity-testing-guide': [{ heading: 'How to make the test result understandable', paragraphs: [
    'Before testing begins, ask the person assessing the item to describe the planned method and point out where it will be used. Ask whether it is non-destructive, whether it can leave a mark, and whether stones or coatings affect the reading. The appropriate method depends on the item and the equipment available, so a general article cannot promise a particular test at a particular business.',
    'When a result is given, ask for the unit or scale and how it translates into the purity category used for the offer. If the result is approximate, ask how uncertainty is handled. A clear explanation should distinguish the instrument reading from any final classification or business rate. Note whether the result is for one tested point, multiple points or the entire item.',
    'If you disagree with a result, stay calm and ask what can be checked again. You might request another reading on a suitable area or seek an independent assessment elsewhere. Before another test, ask whether the proposed method could affect the item. Do not scratch, file or apply chemicals at home based on online advice; these actions can damage jewellery and do not provide a dependable appraisal.'
  ] }],
  'sell-broken-gold-jewellery': [{ heading: 'Keep the item and its components together', paragraphs: [
    'When a chain breaks, small links or a clasp may detach and be easy to lose. Gather loose sections in a small secure container and make a note of what belongs to the piece. Do not discard a fragment because it looks too small to matter, and do not attach it with glue or another material before asking how the item will be assessed. A buyer can explain whether the parts are included in its weighing process.',
    'For a damaged ring or bangle, point out movement, cracks and repairs before anyone handles it. This helps avoid a loose stone or hinge being disturbed unexpectedly. If an item has sentimental importance, ask whether the test can be done without altering its appearance. You can ask for a proposed step to be explained before agreeing to it, and you can pause if the answer is not clear.',
    'A broken item may be assessed for gold content, but there is no universal promise that every business will accept every form or condition. Confirm eligibility in advance and describe the damage accurately. If several items are involved, ask whether the buyer can return a detailed item-by-item record so that a result for one piece is not confused with another.'
  ] }],
  'cash-for-gold-colombo-guide': [{ heading: 'Compare the whole transaction, not just the number', paragraphs: [
    'A fair comparison includes the steps before and after the amount is calculated. Consider whether the buyer clearly explains the test, allows you to understand the weight, identifies the rate basis and states the payment terms. Convenience can matter, but it should be evaluated alongside information you can verify. A nearby location is only useful if its address and relevant service are current.',
    'When you receive two estimates, create a small side-by-side note. List the items assessed, purity result, net weight, rate unit, any adjustment and the time of the quote. If one business has not assessed an item or has used a different grouping, mark that clearly. Ask follow-up questions until each figure has enough context to compare, or recognize that the offers are not yet equivalent.',
    'Payment expectations deserve the same care as valuation details. Ask whether payment is made at the point of sale, which methods are available and what record you will receive. Avoid assuming that a label promises immediate physical cash. If you are asked to leave an item while a decision is pending, ask what written record protects the item and when it will be returned or the transaction completed.',
    'A decision can be postponed while you check facts. You can ask for the calculation to be written down, confirm a location through an official channel, or compare another buyer. If a business says an offer expires, ask what rate or condition changes and when. A time limit is not itself proof of a problem, but you should still understand the terms and avoid agreeing solely because you feel rushed.'
  ] }],
  'gold-valuation-explained': [{ heading: 'Keep an audit trail for your own comparison', paragraphs: [
    'A simple record can make a complicated valuation much easier to follow. Use one row for each item and note the description, any stones or repairs, the purity result, the weight and its unit. Add the rate basis, timestamp and each adjustment. If the business uses a different name for a value, write down its wording and ask what it means rather than translating it by guesswork.',
    'Keep the evidence and the estimate separate. A hallmark, receipt or product card is context; a test result and measurement describe what the buyer assessed; the offer reflects the business’s rate and terms. These are related but not identical facts. If they do not agree, ask the buyer which information it relied upon and whether another check is appropriate.',
    'If you compare a later assessment, note what changed. Perhaps the second buyer used a different rate timestamp, found another purity result, excluded a component or applied a different fee. Once the difference is identified, you can decide whether to ask for clarification or simply treat the offers as distinct. This is more reliable than comparing totals without understanding their inputs.',
    'Keep personal records secure. Do not post photos of receipts, identity documents or valuable items publicly to ask strangers to calculate a value. If a business requests information, verify its identity and purpose first. An online estimate based on an image cannot confirm exact weight, purity or transaction terms, so use it only as a prompt for questions.'
  ] }]
};

const practicalExtensions: Record<string, { heading: string; paragraphs: string[] }[]> = {
  'gold-buyer-colombo-guide': [{ heading: 'Separate an estimate from a completed transaction', paragraphs: [
    'The word valuation can describe an explanation, a preliminary estimate or an offer ready for acceptance. Ask which one you have received. A preliminary estimate may change after a test, while a final offer should state the conditions that apply. If the buyer says an amount is valid only for a short period, ask whether that is because the rate reference changes or another term applies.',
    'When an offer is adjusted, ask for the earlier and updated figures and the reason for the difference. A changed purity result, corrected weight or different rate timestamp can affect arithmetic in distinct ways. Clear notes let you understand that change and compare the updated offer with another assessment without confusing the original estimate with the final amount.'
  ] }],
  'how-to-sell-gold-in-sri-lanka': [{ heading: 'Think through the decision before a visit', paragraphs: [
    'Selling is optional, and you can separate the decision to obtain an assessment from the decision to accept an offer. If you are uncertain about an inherited or sentimental piece, consider whether you want an independent appraisal for another purpose before approaching a buyer. A purchase estimate may focus on metal content and may not represent design, workmanship, replacement cost or personal meaning.',
    'Set a practical plan for comparing information. Decide which pieces you will bring, what questions must be answered and whether you want a second opinion. A companion can help you keep notes if you wish, but the transaction terms and any identification requirements should still be checked directly with the business. Avoid making a decision based on pressure from a person who has not explained the calculation.',
    'For a set of jewellery, consider whether you are willing to sell every piece or only selected items. Ask whether each can be assessed separately and whether the offer is itemised. A combined total may make it difficult to see how different purity or weights contributed. An item-by-item explanation provides a clearer basis for deciding what, if anything, you want to sell.'
  ] }],
  'gold-price-today-sri-lanka-guide': [{ heading: 'Questions for interpreting published figures', paragraphs: [
    'Check whether a table identifies a local currency and whether decimal places are presented consistently. A displayed number without a currency label, unit or date may be copied from another context or become stale. If the update time appears in a different time zone, understand which day it refers to before comparing it with a local conversation. Do not infer freshness solely from a page title that says “today.”',
    'A site may show estimated rates for several purities, but the method for producing those estimates should be understandable. Ask whether the values are calculated from a reference price, sourced from a provider or supplied as buyer quotes. A calculated purity estimate is still a reference, not a guaranteed purchase offer. The table should not be treated as proof that any nearby buyer follows the same pricing method.',
    'If you save or share a rate, include its timestamp and unit so another person can interpret it. Without those details, the number may be misleading later. For an actual sale, the relevant buyer can confirm the rate it applies at assessment time and explain how the particular item’s purity and net weight affect the result.'
  ] }],
  'gold-purity-testing-guide': [{ heading: 'When a result needs another explanation', paragraphs: [
    'A reading can vary across an item if it includes repairs, plating or components made from different alloys. Ask whether the result is consistent at the points checked and whether the assessment represents the complete piece. If a chain and clasp are assessed separately, request separate notes so the results are not merged without explanation.',
    'A non-destructive instrument reading can be useful, but it may have limits based on shape, surface condition, thickness or the location tested. Ask the assessor to explain what the instrument can and cannot conclude about your specific item. No testing approach should be described as infallible; a second method or further inspection may be needed when results are unclear.',
    'The purpose of testing is to inform a valuation, not to pressure you into a sale. You can ask what happens after the result is recorded and whether you may take the item away. Keep the result together with the item’s weight, rate basis and any adjustment, because purity on its own does not explain a complete offer.'
  ] }],
  'sell-broken-gold-jewellery': [{ heading: 'Choose the right questions for each type of damage', paragraphs: [
    'For a broken chain, ask whether the clasp and loose links are included, whether the pieces are weighed together and how missing sections are treated. For a ring with a loose stone, ask how the setting will be handled and whether the stone is at risk during the proposed check. For a bangle, ask whether a hinge, spring or hollow construction changes the assessment. These questions are more useful than assuming damage has one universal effect.',
    'Describe the history you know, but do not feel you need to guess at the metal composition. Tell the assessor if a section was repaired or replaced and ask whether it will be tested separately. If you do not know whether a piece is solid, plated or mixed, say so. The assessment should establish what can be established; a seller should not have to present an uncertain guess as fact.',
    'If the item is part of a matching set, ask whether the buyer can assess each piece independently. Matching appearance does not prove matching purity or weight. Separate records can help you decide whether to sell all items together, keep a particular piece, or seek another opinion. Confirm whether declining one item affects the terms for any other item.'
  ] }],
  'cash-for-gold-colombo-guide': [{ heading: 'Use a short comparison record', paragraphs: [
    'A simple written comparison can be more valuable than trying to remember several conversations. Use headings for business identity, date and time, items assessed, purity, net weight, rate unit, adjustments, amount and payment method. Mark an answer as “not confirmed” when a business has not yet supplied it. This prevents a missing detail from being mistaken for an agreement.',
    'Keep the record factual and private. You do not need to record personal opinions about staff or publish another customer’s experience to evaluate an offer. The aim is to understand how the amount for your own items was reached. If a line is unclear, ask the business to clarify that point rather than relying on assumptions drawn from a different buyer.',
    'After each conversation, check that the comparison covers the same set of jewellery. If one buyer excluded a stone or assessed a clasp differently, note that difference and ask for an equivalent breakdown if possible. If the methods cannot be aligned, the offers may not be directly comparable; you can decide based on the clarity of the terms and the information available.'
  ] }],
  'gold-valuation-explained': [{ heading: 'Questions that connect the calculation inputs', paragraphs: [
    'Ask the assessor to walk through one item from beginning to end. Which material was identified, what purity result was recorded, which weight entered the calculation, and which rate was applied? Then ask where fees or adjustments enter. This sequence makes it easier to notice if a component has been counted twice or if the rate and weight use different units.',
    'If you receive several values, ask what each one represents. One may be a reference rate, another an estimated metal value, and a final figure a purchase offer after terms. A clear explanation names each value and avoids presenting them as interchangeable. Request the final amount in the currency and format you expect to receive.',
    'When an item has multiple parts, ask whether the calculation is uniform or component-based. For example, the clasp, chain and pendant might not share an identical construction. Separate assessment can be easier to understand than applying one broad assumption to everything. Ask for any component-level results that the buyer can provide and retain them with the item description.'
  ] }]
};

for (const article of blogItems) article.sections.push(...(editorialExtensions[article.slug] || []), ...(practicalExtensions[article.slug] || []));

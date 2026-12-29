export type PageImage = {src:string;alt:string;width:number;height:number;position?:string};
const standard1000=new Set(['gold-buyer-near-me','gold-buyers-near-me','sell-gold']);
const asset=(file:string,alt:string,wide=false,position='center'):PageImage=>({src:`/assets/images/${file}.webp`,alt,width:wide?1440:standard1000.has(file)?1000:1200,height:wide?810:standard1000.has(file)?750:900,position});

export const pageImages:Record<string,PageImage>={
 '/':{...asset('gold-jewellery-hero','Gold bangles, necklace and rings arranged on ivory fabric',true,'60% center'),width:1600,height:900},
 '/about-us/':asset('about-gold-buying','A bright gold appraisal workspace with a bangle, loupe and precision scale'),
 '/our-services/':asset('gold-services','Jewellery inspection and gold appraisal at a bright professional counter',true),
 '/gold-price-today/':asset('gold-price-today','Gold bars, rings and jewellery on a light stone surface',true),
 '/our-locations/':asset('gold-locations','Illustrative bright jewellery showroom interior; not a photograph of a specific branch',true),
 '/contact/':asset('gold-contact','Customer speaking with a gold appraiser at an ivory jewellery counter'),
 '/blog/':asset('gold-blog','Gold jewellery and a jeweller’s loupe on an ivory workbench',true),
 '/faqs/':asset('gold-education','Gold chain, bangle, ring and earrings photographed on ivory fabric')
};
export const landingImages:Record<string,PageImage>={
 '/gold-buyer-near-me/':asset('gold-buyer-near-me','Customer consulting with a professional gold buyer in a bright showroom'),
 '/gold-buyer-colombo/':asset('gold-buyer-colombo','Gold buyer discussing jewellery with a customer in a bright Colombo-inspired showroom',true),
 '/gold-buyer-sri-lanka/':asset('gold-buyer-sri-lanka','Traditional Sri Lankan gold jewellery craftsmanship on ivory textile',true),
 '/sell-gold-in-colombo/':asset('colombo-gold-buyer','Gold jewellery appraisal at a clean professional counter'),
 '/cash-for-gold/':asset('cash-for-gold','Gold jewellery beside Sri Lankan rupee notes at a professional counter'),
 '/old-gold-buyer/':asset('old-gold-buyer','Traditional gold chains, bangles and rings with realistic signs of wear'),
 '/jewellery-buyer/':asset('jewellery-buyer','Gold necklaces, bracelets, earrings and rings in an ivory-lined tray')
};
export const branchImage=asset('gold-locations','Illustrative jewellery showroom interior; this is not a photograph of the branch',true);
export const serviceImages:Record<string,PageImage>={
 'Old Gold Buyer':landingImages['/old-gold-buyer/'],
 'Second Hand Gold Buyer':asset('sell-gold','Customer presenting gold jewellery for professional valuation'),
 'Diamond Jewellery Buyer':landingImages['/jewellery-buyer/'],
 'Free Gold Testing and Valuation':asset('gold-valuation','Gold bracelet on a precision digital jewellery scale'),
 'Gold Jewellery Buyer':landingImages['/gold-buyer-sri-lanka/'],
 'Cash for Gold':landingImages['/cash-for-gold/'],
 'Gold Coins and Bars':pageImages['/gold-price-today/'],
 'Gold Purity Checking':asset('gold-purity-testing','Professional checking gold jewellery with a modern testing instrument')
};
const postAssets=[
 ['gold-weight-and-value-why-accurate-weighing-matters-when-selling-gold-in-sri-lanka','gold-valuation','Gold bracelet being weighed on a precision jewellery scale'],
 ['gold-purity-testing-in-sri-lanka-why-it-matters-before-selling-your-gold','gold-purity-testing','Close-up of a professional checking gold jewellery'],
 ['cash-for-gold-in-sri-lanka-how-to-turn-your-gold-into-instant-money-safely','cash-for-gold','Gold jewellery beside Sri Lankan rupee banknotes'],
 ['how-to-compare-gold-buyers-in-sri-lanka-before-you-sell','gold-buyers-near-me','Welcoming gold valuation counter in a jewellery showroom'],
 ['why-checking-todays-gold-rate-before-selling-is-so-important-in-sri-lanka-2','gold-price-today','Gold bars and jewellery on pale stone'],
 ['why-transparency-matters-when-selling-gold-in-sri-lanka','sell-gold-process','Customer and appraiser reviewing gold jewellery together'],
 ['sell-gold-coins-and-bars-in-sri-lanka-a-complete-guide-to-getting-the-best-value','gold-buyer-sri-lanka','Traditional Sri Lankan gold jewellery pieces'],
 ['what-happens-during-a-gold-valuation-a-complete-guide-for-sellers-in-sri-lanka','about-gold-buying','Professional gold appraisal workspace']
];
export const blogImages:Record<string,PageImage>=Object.fromEntries(postAssets.map(([slug,file,alt])=>[slug,asset(file,alt,true)]));
export const fallbackBlogImage=pageImages['/blog/'];

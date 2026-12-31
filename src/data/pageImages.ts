export type PageImage = {src:string;alt:string;width:number;height:number;position?:string};
const standard1000=new Set(['gold-buyer-near-me','sell-gold']);
const asset=(file:string,alt:string,wide=false,position='center'):PageImage=>({src:`/assets/images/${file}.webp`,alt,width:wide?1440:standard1000.has(file)?1000:1200,height:wide?810:standard1000.has(file)?750:900,position});

export const pageImages:Record<string,PageImage>={
 '/':{...asset('gold-jewellery-hero','Gold bangles, necklace and rings arranged on ivory fabric',true,'60% center'),width:1600,height:900},
 '/about-us/':asset('about-gold-buying','A bright gold appraisal workspace with a bangle, loupe and precision scale'),
 '/our-services/':asset('gold-services','Jewellery inspection and gold appraisal at a bright professional counter',true),
 '/gold-price-today/':asset('gold-price-today','Gold bars, rings and jewellery on a light stone surface',true),
 '/our-locations/':asset('gold-locations','Illustrative bright jewellery showroom interior; not a photograph of a specific branch',true),
 '/contact/':asset('gold-contact','Illustrative customer discussion at an ivory jewellery counter'),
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
export const serviceImages:Record<string,PageImage>={
 'Selling old gold':landingImages['/old-gold-buyer/'],
 'Pre-owned jewellery':asset('sell-gold','Illustrative gold jewellery arranged for a valuation discussion'),
 'Diamond jewellery':landingImages['/jewellery-buyer/'],
 'Gold testing and valuation':asset('gold-valuation','Gold bracelet on a precision jewellery scale'),
 'Gold jewellery':landingImages['/gold-buyer-sri-lanka/'],
 'Cash for gold':landingImages['/cash-for-gold/'],
 'Gold coins and bars':pageImages['/gold-price-today/'],
 'Gold purity checking':asset('gold-purity-testing','Illustrative gold jewellery purity checking with a testing instrument')
};

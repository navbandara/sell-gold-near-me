import { primaryContact } from './contact';

export interface GoldLocationListing {
  name: string;
  city: string;
  address: string;
  phone: string;
}

export const goldLocationListings: GoldLocationListing[] = [
  { name: 'Bambalapitiya Head Office', city: 'Colombo', address: primaryContact.address, phone: primaryContact.phoneDisplay },
  { name: 'Kollupitiya', city: 'Colombo', address: 'No. 23, 8/1 Schofield Place, Colombo 00300, Sri Lanka', phone: '071 171 4714' },
  { name: 'Kohuwala', city: 'Colombo', address: '2nd Floor, 129 Dutugemunu Street, Colombo 10250, Sri Lanka', phone: '074 171 4714' },
  { name: 'Nawala', city: 'Sri Jayawardenepura Kotte', address: 'Dialog Building, Level 02, 275 Nawala Road, Sri Jayawardenepura Kotte 10250, Sri Lanka', phone: '071 371 5715' },
  { name: 'Rajagiriya', city: 'Colombo', address: '234/4, Sri Jayawardenepura Mawatha, Colombo 10107, Sri Lanka', phone: '071 888 4422' },
  { name: 'Pepiliyana', city: 'Pepiliyana', address: 'No. 04, Dehiwala Road, Pepiliyana Road, 10350, Sri Lanka', phone: '077 449 5814' },
  { name: 'Galle Road', city: 'Colombo', address: 'No. 318, Galle Road, Colombo 00400, Sri Lanka', phone: '076 471 4714' },
  { name: 'Alwis Place', city: 'Dehiwala', address: 'Alwis Place, Dehiwala, Sri Lanka', phone: '077 449 5814' },
  { name: 'Initium Road', city: 'Dehiwala-Mount Lavinia', address: 'No. 22, Initium Road, Dehiwala-Mount Lavinia 10350, Sri Lanka', phone: '071 753 7333' },
  { name: 'Bandaragama', city: 'Bandaragama', address: '483/2, Thakkiya Junction, Atulugama Road, Bandaragama 12530, Sri Lanka', phone: '071 271 4714' },
  { name: 'Majestic City', city: 'Colombo', address: '3rd Floor, Majestic City, 21 Station Rd, Colombo 00400', phone: '077 007 7262' },
  { name: 'Mount Lavinia', city: 'Dehiwala-Mount Lavinia', address: 'Ground Floor, 73 Templers Road, Dehiwala-Mount Lavinia 10370, Sri Lanka', phone: '071 753 7333' },
  { name: 'Colombo 06', city: 'Colombo', address: 'No. 15/1, Charlemont Road, Colombo 00600, Sri Lanka', phone: '076 471 4714' },
  { name: 'Dehiwala', city: 'Dehiwala', address: 'No. 04, Dehiwala Road, Pepiliyana Road, 10350, Sri Lanka', phone: '077 449 5814' },
  { name: 'Dehiwala Hospital Road', city: 'Dehiwala-Mount Lavinia', address: '41 Hospital Road, Dehiwala-Mount Lavinia 10350, Sri Lanka', phone: '071 011 7711' },
  { name: 'Lattice Business Space', city: 'Colombo', address: '142 Bauddhaloka Mawatha, Colombo 00400', phone: '011 454 4644' },
  { name: 'Kalubowila', city: 'Kalubowila', address: 'Florida Apartment, Hospital Road, Kalubowila, Sri Lanka', phone: '071 011 7711' },
];

export function searchGoldLocations(query: string): GoldLocationListing[] {
  const term = query.trim().toLocaleLowerCase('en');
  if (!term) return goldLocationListings;
  return goldLocationListings.filter(({ name, city, address }) =>
    `${name} ${city} ${address}`.toLocaleLowerCase('en').includes(term));
}

export function toSriLankanInternationalPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const nationalNumber = digits.startsWith('0') ? digits.slice(1) : digits;
  return `+94${nationalNumber}`;
}

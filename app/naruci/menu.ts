import { crepesMenu } from './crepes-menu';

// Slatki svet: dostavljeni jelovnik. Postojeća slana ponuda ostaje odvojena.
export type Category = 'burgeri' | 'giros' | 'palacinke' | 'obroci' | 'dorucak' | 'deserti';
export type Venue = 'savory' | 'crepes';

export type MenuItem = {
  id: string;
  category: Category;
  course?: 'slatko' | 'slano' | 'dorucak';
  menuGroup?: string;
  sweetExtras?: boolean;
  flavors?: string[];
  fasting?: boolean;
  pancakeType?: 'slatke' | 'slane';
  isBundle?: boolean;
  venues?: Venue[];
  name: string;
  price: number;
  photo: string;
  description: string;
  ingredients: string[];
};

// Promo cenu i sadržaj komba menjati ovde, zajedno za reklamu i korpu.
export const promoCombo: MenuItem = {
  id: 'smecin-kombo',
  category: 'giros',
  isBundle: true,
  venues: ['savory', 'crepes'],
  name: 'Šmecin kombo',
  price: 990,
  photo: '24.webp',
  description: 'Giros, čokoladna palačinka i Coca-Cola u limenci po jednoj kombo ceni.',
  ingredients: ['Giros u tortilji', 'Čokoladna palačinka', 'Coca-Cola · limenka 0,33 l'],
};

export const menu: MenuItem[] = [
  { id: 'burger-klasik', category: 'burgeri', name: 'Klasični burger', price: 690, photo: '27.webp', description: "Klasična kombinacija u tostiranoj zemički.", ingredients: ["Zemička", "Pljeskavica", "Zelena salata", "Paradajz", "Crveni luk", "Burger sos"] },
  { id: 'burger-sir', category: 'burgeri', name: 'Burger sa sirom', price: 790, photo: '08.webp', description: "Burger sa topljenim sirom i svežim povrćem.", ingredients: ["Zemička", "Pljeskavica", "Sir", "Zelena salata", "Paradajz", "Crveni luk", "Burger sos"] },
  { id: 'burger-dupli', category: 'burgeri', name: 'Dupli burger', price: 990, photo: '28.webp', description: "Dve pljeskavice sa sirom u jednoj zemički.", ingredients: ["Zemička", "Dve pljeskavice", "Sir", "Zelena salata", "Paradajz", "Crveni luk", "Burger sos"] },
  { id: 'burger-obrok', category: 'burgeri', name: 'Burger obrok', price: 890, photo: '17.webp', description: "Burger uz porciju pomfrita.", ingredients: ["Zemička", "Pljeskavica", "Sir", "Zelena salata", "Paradajz", "Burger sos", "Pomfrit"] },
  { id: 'burger-specijal', category: 'burgeri', name: 'Burger specijal', price: 1090, photo: '31.webp', description: "Bogato punjen burger sa sirom i prelivom.", ingredients: ["Zemička sa susamom", "Pljeskavica", "Sir", "Zelena salata", "Crveni luk", "Burger sos"] },
  { id: 'burger-hrskavi', category: 'burgeri', name: 'Hrskavi burger', price: 850, photo: '32.webp', description: "Hrskavo punjenje sa povrćem u zemički.", ingredients: ["Zemička", "Pohovano punjenje", "Zelena salata", "Paradajz", "Crveni luk", "Kiseli krastavčići", "Sos"] },

  { id: 'giros-pita', category: 'giros', name: 'Giros u piti', price: 590, photo: '29.webp', description: "Giros sa pomfritom i povrćem u piti.", ingredients: ["Pita", "Giros meso", "Pomfrit", "Paradajz", "Crveni luk", "Sos"] },
  { id: 'giros-veliki', category: 'giros', name: 'Veliki giros', price: 740, photo: '24.webp', description: "Veća porcija girosa sa prilozima.", ingredients: ["Pita", "Giros meso", "Pomfrit", "Paradajz", "Zelena salata", "Crveni luk", "Sos"] },
  { id: 'giros-tanjir', category: 'giros', name: 'Giros na tanjiru', price: 890, photo: '20.webp', description: "Giros poslužen uz pomfrit i povrće.", ingredients: ["Giros meso", "Pomfrit", "Paradajz", "Zelena salata", "Crveni luk", "Kukuruz", "Sos"] },
  { id: 'giros-lepinja', category: 'giros', name: 'Giros u lepinji', price: 650, photo: '18.webp', description: "Giros u toploj lepinji sa povrćem.", ingredients: ["Lepinja", "Giros meso", "Paradajz", "Crveni luk", "Zelena salata", "Sos"] },
  { id: 'giros-poneti', category: 'giros', name: 'Giros za poneti', price: 620, photo: '25.webp', description: "Giros u piti, upakovan za poneti.", ingredients: ["Pita", "Giros meso", "Pomfrit", "Paradajz", "Crveni luk", "Sos"] },
  { id: 'giros-specijal', category: 'giros', name: 'Giros specijal', price: 790, photo: '35.webp', description: "Giros sa prilozima i dodatnim prelivom.", ingredients: ["Pita", "Giros meso", "Pomfrit", "Paradajz", "Zelena salata", "Crveni luk", "Sos"] },

  ...crepesMenu,
  promoCombo,
];

// Sačuvane korpe iz probnog menija prepoznaju se i posle promene kataloga.
const legacyProductIds: Record<string, string> = {
  'palacinka-cokolada': 'slatka-nutela', 'palacinka-keks': 'slatka-oreo',
  'palacinka-rolovana': 'sushi-nutela-banana', 'palacinka-poneti': 'slatka-nutela',
  'palacinka-dva-preliva': 'slatka-kinder', 'palacinka-klasik': 'slatka-nutela',
  'palacinka-povrce': 'slana-sushi-grcka', 'palacinka-slana': 'slana-classic',
  'palacinke-porcija': 'baba-jokine',
};
export function resolveMenuItem(id: string) {
  return menu.find(item => item.id === (legacyProductIds[id] || id));
}

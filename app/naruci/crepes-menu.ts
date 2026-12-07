import type { Category, MenuItem } from './menu';

export type CrepesCourse = 'slatko' | 'slano' | 'dorucak' | 'pice';
export type CrepesSection = { id: string; title: string; course: CrepesCourse; note?: string };
type Row = [id: string, name: string, price: number, ingredients: string, options?: Partial<MenuItem>];
export const crepesSections: CrepesSection[] = [];
export const crepesMenu: MenuItem[] = [];

// Nazivi, sastavi i cene iz dostavljenog jelovnika. Fotografije se dodaju po artiklu.
function group(id: string, title: string, course: CrepesCourse, category: Category, rows: Row[], sweetExtras = false, note?: string) {
  crepesSections.push({ id, title, course, note });
  for (const [productId, name, price, ingredients, options] of rows) {
    crepesMenu.push({ id: productId, name, price, category, course, menuGroup: id,
      pancakeType: category === 'palacinke' ? course === 'slano' ? 'slane' : 'slatke' : undefined,
      venues: ['crepes'], sweetExtras, photo: '', description: note || title,
      ingredients: ingredients ? ingredients.split('|') : [], ...options });
  }
}

group('slatke-classic', 'Classic slatke palačinke', 'slatko', 'palacinke', [
  ['slatka-eurokrem', 'Eurokrem palačinka', 370, 'Eurokrem|Plazma'],
  ['slatka-nutela', 'Nutela palačinka', 390, 'Nutela|Plazma'],
  ['slatka-smecin-mix', 'Šmecin mix palačinka', 550, 'Rafaelo krem|Malina džem|Plazma'],
  ['slatka-kinder', 'Kinder palačinka', 540, 'Kinder krem|Kinder čokoladica|Plazma'],
  ['slatka-dubai-malina', 'Dubai – malina palačinka', 850, 'Kadaif|Pistać krem|Malina nadev|Mrvice pistaća|Mleveni pistać'],
  ['slatka-oreo', 'Oreo palačinka', 540, 'Oreo krem|Oreo keks|Plazma'],
  ['slatka-rafaelo', 'Rafaelo palačinka', 490, 'Rafaelo krem|Rafaelo kuglica|Plazma'],
  ['slatka-snickers', 'Snickers palačinka', 650, 'Snickers čokoladica|Lešnik|Plazma|Snickers krem'],
  ['slatka-ks-lux', 'KŠ lux palačinka', 800, 'Pistać krem|Malina džem|Rafaelo krem|Plazma'],
  ['slatka-dubai', 'Dubai palačinka', 750, 'Pistać krem|Kadaif|Bela/crna čokolada|Mrvice pistaća'],
  ['slatka-kajsija', 'Kajsija džem palačinka', 290, 'Džem od kajsije', { fasting: true }],
  ['slatka-med-orasi', 'Med i orasi palačinka', 290, 'Med|Orasi', { fasting: true }],
  ['slatka-jafa', 'Jafa palačinka', 490, 'Jafa krem|Plazma', { fasting: true }],
], true);

group('slatke-lux', 'Lux palačinke', 'slatko', 'palacinke', [
  ['lux-ferrero', 'Ferrero palačinka', 890, 'Ferrero krem|Lešnik|Plazma|Crna čokolada'],
  ['lux-euroblok-crunch', 'Euroblok Crunch palačinka', 590, 'Eurokrem|Euroblok čokoladica|Hrskava napolitanka|Komadići lešnika|Bela čokolada'],
  ['lux-plazma', 'Plazma palačinka', 690, 'Beli krem|Plazma u mleku|Plazma mrvice|Keks Plazma|Vanila sladoled'],
  ['lux-spekulatius', 'Spekulatius palačinka', 690, 'Spekulatius krem|Spekulatius keks|Karamel nadev|Bela čokolada'],
  ['lux-kit-kat', 'Kit Kat palačinka', 690, 'Kit Kat krem|Kit Kat čokoladice|Plazma|Toping čokolada'],
  ['lux-kinder-jaje', 'Kinder jaje palačinka', 790, 'Kinder krem|Beli krem|Plazma|Kinder jaje'],
  ['lux-bananica-bomb', 'Krem Bananica Bomb palačinka', 750, 'Štark bananica|Krem od bele čokolade|Sveže banane|Mlečna čokolada|Hrskave čokoladne mrvice'],
  ['lux-twix', 'Twix palačinka', 790, 'Twix čokoladica|Karamel nadev|Mlečna čokolada|Plazma'],
  ['lux-milka-oreo', 'Milka Oreo Dream palačinka', 790, 'Milka Oreo čokoladica|Beli krem|Oreo komadići|Bela čokolada|Čokoladni preliv'],
  ['lux-najlepse-zelje', 'Najlepše želje Deluxe palačinka', 790, 'NŽ mlečna čokolada|Nutella krem|Lešnik|Komadići NŽ čokolade'],
], true);

group('slatke-upgrade', 'Upgrade palačinke', 'slatko', 'palacinke', [
  ['upgrade-brownie', 'Brownie', 800, 'Brownie|Plazma u mleku|Nutella krem|Kinder krem|Plazma'],
  ['upgrade-puslica', 'Puslica', 590, 'Puslice|Plazma u mleku|Beli krem|Bela čokolada|Pistać mrvice'],
  ['upgrade-bajadera', 'Bajadera', 800, 'Bajadera|Lešnik|Orasi|Plazma|Nutella krem|Kinder krem', { photo: 'bajadera-poster.webp' }],
  ['upgrade-cheesecake', 'Cheesecake', 800, 'Cheesecake mus|Malina džem|Malina nadev|Plazma mus|Maline|Čokolada toping'],
  ['upgrade-cheesecake-pistac', 'Cheesecake pistać', 950, 'Cheesecake mus|Plazma mus|Pistać krem|Komadići pistaća|Malina'],
  ['upgrade-cheesecake-nutella', 'Cheesecake Nutella', 800, 'Cheesecake mus|Plazma mus|Nutella krem|Komadići lešnika|Malina|Čokolada'],
], true);

group('slatke-americke', 'Američke palačinke', 'slatko', 'palacinke', [
  ['americka-nutela-banana', 'Nutela – banana', 490, 'Nutela|Plazma|Banana'],
  ['americka-eurokrem', 'Eurokrem – plazma', 390, 'Eurokrem|Plazma'],
  ['americka-kinder', 'Kinder', 650, 'Kinder krem|Plazma|Kinder čokoladica'],
  ['americka-kinder-jaje', 'Kinder jaje', 490, 'Kinder krem|Kinder jaje|Plazma'],
  ['americka-dubai', 'Dubai', 850, 'Kadaif|Pistać krem|Pistaći'],
  ['americka-pistac-malina', 'Pistać – malina', 850, 'Malina nadev|Pistaći|Pistać krem|Bela čokolada'],
  ['americka-svarcvald', 'Švarcvald', 540, 'Nutela|Plazma|Višnja|Šlag'],
  ['americka-smecin-mix', 'Šmecin mix', 600, 'Rafaelo krem|Malina džem|Plazma'],
  ['americka-proteinska', 'Proteinske američke palačinke', 590, 'Ovseno brašno|Malina|Protein preliv'],
], true);

group('slatke-sushi', 'Sushi slatke palačinke', 'slatko', 'palacinke', [
  ['sushi-nutela-banana', 'Nutela-banana sushi palačinka', 460, 'Nutela|Banana|Plazma|Toping'],
  ['sushi-dubai-malina', 'Dubai malina sushi palačinka', 850, 'Kadaif|Pistać krem|Malina nadev|Mrvice pistaća'],
  ['sushi-domaca', 'Domaća sushi palačinka', 390, 'Džem od šljive/kajsije|Orasi', { fasting: true }],
  ['sushi-kids', 'Kids sushi palačinka', 450, 'Nutela|Krem bananice|Plazma|Šlag|Čokoladni preliv'],
  ['sushi-smecin-mix', 'Šmecin mix sushi palačinka', 590, 'Rafaelo krem|Malina džem|Plazma'],
  ['sushi-kinder', 'Kinder sushi palačinka', 550, 'Kinder krem|Plazma|Kinder čokoladica'],
], true);

group('slatke-puffy', 'Puffy mini palačinkice', 'slatko', 'palacinke', [
  ['puffy-oreo', 'Oreo puffy palačinke', 390, 'Oreo krem|Beli krem|Oreo keks|Oreo mrvice|Plazma'],
  ['puffy-kinder', 'Kinder puffy palačinke', 400, 'Kinder krem|Plazma|Kinder čokoladica'],
  ['puffy-smecin-mix', 'Šmecin mix puffy palačinke', 400, 'Rafaelo krem|Malina džem|Plazma'],
  ['puffy-nutela-visnja', 'Nutela – višnja puffy palačinke', 400, 'Nutela krem|Višnja nadev|Plazma'],
  ['puffy-pistac-malina', 'Pistać – malina puffy palačinke', 420, 'Pistać krem|Malina džem|Plazma'],
  ['puffy-kajsija', 'Džem kajsija puffy palačinke', 350, 'Džem od kajsije|Šećer u prahu'],
  ['puffy-nutela-jagoda', 'Nutela – jagoda puffy palačinke', 390, 'Nutela krem|Jagoda nadev|Plazma'],
], true, 'Porcija sadrži 12 mini američkih palačinki.');

group('slatke-domace', 'Baba Jokine i Šme izazov', 'slatko', 'palacinke', [
  ['baba-jokine', 'Baba Jokine palačinke · box 5 kom.', 390, '', {
    description: 'Pet malih domaćih palačinki. Izaberi mix ili svoj omiljeni ukus.', sweetExtras: true,
    flavors: ['Mix 5 ukusa', 'Džem od šipurka', 'Med i orasi', 'Cimet i šećer', 'Krem i plazma', 'Kajsija džem', 'Baba Jokin mix · džem od šljiva i šećer'],
  }],
  ['sme-izazov', 'Šme izazov', 2500, 'King size 2,5 kg palačinki i dodataka', {
    description: 'Imaš 30 minuta da pobediš najveću slatku porciju u gradu. Samo za hrabre!',
  }],
]);

group('bubble-waffles', 'Bubble waffles', 'slatko', 'deserti', [
  ['bubble-eurokrem', 'Eurokrem bubble box', 370, 'Eurokrem|Plazma'],
  ['bubble-nutela', 'Nutela bubble box', 380, 'Nutela krem|Plazma'],
  ['bubble-oreo', 'Oreo bubble box', 480, '2 Oreo keksa|Oreo krem|Plazma'],
  ['bubble-jafa', 'Jafa bubble box', 440, '2 Jafe|Posni Jafa krem|Plazma'],
  ['bubble-kinder-bueno', 'Kinder Bueno bela/crna', 500, '1 čokoladica|Kinder Bueno krem|Komadići lešnika'],
  ['bubble-lambo', 'Lambo bubble box', 550, 'Rafaelo krem|Malina džem|Plazma'],
  ['bubble-dubai', 'Dubai bubble box', 650, 'Pistać krem|Kadaif|Mrvice pistaća|Bela/crna čokolada'],
  ['bubble-abarth', 'Abarth bubble box', 550, 'Nutela krem|Višnja džem|Plazma'],
  ['bubble-pistac', 'Pistać bubble box', 550, 'Pistać krem|Mrvice pistaća|Plazma'],
  ['bubble-proteinski', 'Proteinski bubble box', 490, 'Ovseno brašno|Banana|Protein preliv'],
], true);

group('gelato-panini', 'Gelato panini', 'slatko', 'deserti', [
  ['gelato-nutella-dream', 'Classic Nutella dream', 320, 'Nutella krem|Vanila gelato|Brioš'],
  ['gelato-choco-banana', 'Choco banana bliss', 350, 'Nutella|Banana|Čokolada gelato|Brioš'],
  ['gelato-white-fantasy', 'White fantasy', 360, 'Bela čokolada|Pistać gelato|Pistać|Brioš'],
  ['gelato-strawberry', 'Strawberry kiss', 330, 'Jagoda preliv|Vanila gelato|Komadići jagode|Brioš'],
  ['gelato-oreo', 'Oreo Madness', 370, 'Oreo krem|Cookies gelato|Oreo mrvice|Brioš'],
  ['gelato-bueno', 'Bueno Crush', 390, 'Kinder krem|Čokoladni gelato|Brioš'],
  ['gelato-caramel', 'Caramel', 360, 'Caramel nadev|Vanila gelato|Brioš'],
  ['gelato-ferrero', 'Ferrero Royal', 420, 'Ferrero krem|Čoko/lešnik gelato|Lešnik|Brioš'],
], true);


export const iceCreamFlavors = [
  ['vanila', 'Vanila', 120], ['linolada', 'Linolada', 140], ['stracciatella', 'Stracciatella', 120],
  ['tripple-chocolate', 'Tripple chocolate obsession', 140], ['sumsko-voce', 'Šumsko voće', 120],
  ['banana-split', 'Banana split', 120], ['plazma', 'Plazma', 140], ['cokolada-komadici', 'Čokolada komadići', 140],
  ['almond-caramel', 'Almond and salted caramel', 140], ['chocoberry', 'Chocoberry sorbet', 140],
  ['coconut', 'Coconut heaven', 120], ['jagoda', 'Jagoda', 120], ['cokolada', 'Čokolada', 120],
  ['lesnik', 'Lešnik', 120], ['malaga', 'Malaga', 120], ['unicorn', 'Unicorn rocket', 140],
  ['walnut-honey', 'Walnut honey dream', 140], ['jogurt-visnja', 'Jogurt i višnja', 120],
] as const;
group('slane-classic', 'Classic slane palačinke', 'slano', 'palacinke', [
  ['slana-classic', 'Classic slana palačinka', 390, 'Šunka|Kačkavalj|Pavlaka|Origano'],
  ['slana-srpska', 'Srpska slana palačinka', 490, 'Pršuta|Zdenka sir|Slanina|Kajmak'],
  ['slana-pikantna', 'Pikantna slana palačinka', 440, 'Kulen|Kačkavalj|Pavlaka|Iceberg|Chilli sos'],
  ['slana-ks', 'KŠ slana palačinka', 590, 'Čvarci|Mozzarella|Pršuta|Majonez|Kečap'],
  ['slana-srpska-jaja', 'Srpska slana sa jajima', 640, 'Pršuta|Zdenka sir|Slanina|Omlet od 2 jaja|Kajmak|Iceberg'],
  ['slana-cezar', 'Cezar palačinka', 680, 'Dimljena piletina|Pančeta|Parmezan|Iceberg salata|Cezar dresing'],
  ['slana-proteinska', 'Proteinska palačinka', 680, 'Ovsena palačinka|Dimljena piletina|Iceberg salata|Proteinski sir'],
]);
group('slane-sushi', 'Sushi slane palačinke', 'slano', 'palacinke', [
  ['sushi-planinska', 'Sushi planinska slana palačinka', 590, 'Pršuta|Duvan čvarci|Kajmak|Kuvano jaje|Dresing'],
  ['sushi-prosciutto-mozzarella', 'Prosciutto – Mozzarella slana palačinka', 590, 'Pršuta|Mozzarella|Rukola|Dresing'],
  ['sushi-grcka', 'Sushi grčka slana palačinka', 490, 'Šunka|Kačkavalj|Feta sir|Zeleni mix|Čeri|Masline|Dresing'],
  ['sushi-kulen-salsa', 'Kulen salsa', 490, 'Kulen|Kačkavalj|Meksička salsa|Kečap|Čeri'],
  ['sushi-pileci-file-zdenka', 'Pileći file – Zdenka', 570, 'Pileći file salama|Zdenka|Iceberg|Dresing majonez|Čeri'],
]);

group('tortilje', 'Tortilje', 'slano', 'obroci', [
  ['tortilja-sefova', 'Šefova tortilja', 420, 'Tortilja|Jaja|Kačkavalj|Paradajz|Rukola|Pavlaka|Šunka'],
  ['tortilja-pizza', 'Pizza tortilja', 390, 'Tortilja|Pelat|Kačkavalj|Šunka|Majonez|Origano'],
  ['tortilja-prsuta', 'Pršuta tortilja', 520, 'Tortilja|Pršuta|Pavlaka|Kačkavalj|Koktel sos|Iceberg|Paradajz'],
  ['tortilja-spicy', 'Spicy tortilja', 430, 'Tortilja|Kulen|Pavlaka|Smokez baconnaise sos|Chili|Kačkavalj|Iceberg'],
  ['tortilja-tuna', 'Tuna tortilja', 450, 'Tuna komadi|Kukuruz|Majonez|Limunov sok|Rukola'],
  ['tortilja-proteinska', 'Proteinska tortilja', 590, 'Proteinska tortilja|3 belanca|Ćureća prsa|Iceberg|Paradajz|Paprika'],
  ['tortilja-integralna', 'Integralna tortilja', 550, 'Integralna tortilja|Pileća prsa|Iceberg|Grčki jogurt|Kečap|Mozzarella'],
]);
group('italijanski-sendvici', 'Italijanski sendviči', 'slano', 'obroci', [
  ['sendvic-diavola', 'Diavola sandwich', 450, 'Kulen|Chilli|Burrata|Med|Pizza sos'],
  ['sendvic-tradizionale', 'Tradizionale sandwich', 580, 'Juneća pršuta|Parmezan|Čeri|Rukola'],
  ['sendvic-come-a-casa', 'Come a Casa sandwich', 550, 'Mortadela|Pesto sos|Pistaći|Mozzarella'],
  ['sendvic-bapaci', 'Bapaci sandwich', 450, 'Svinjska pršuta|Parmezan|Koktel sos|Iceberg'],
  ['sendvic-diverso', 'Diverso sandwich', 500, 'Šunka|Tartuf sos|Mozzarella|Iceberg salata'],
]);

group('dorucak-jaja', 'Prženice, jaja i omleti', 'dorucak', 'dorucak', [
  ['dorucak-przenice', 'KŠ punjene prženice', 450, 'Prženice|Kačkavalj|Dimljena šunka|Pavlaka|Slatko-ljuti sos'],
  ['dorucak-przenice-kulen', 'KŠ prženice kulen', 490, 'Prženice|Kačkavalj|Kulen|Pavlaka|Chili sos'],
  ['dorucak-proteinski-3', 'Proteinski doručak · 3 belanca', 390, '3 belanca|1 žumance|Integralni tost|Slatko-ljuti sos'],
  ['dorucak-proteinski-5', 'Proteinski doručak · 5 belanaca', 550, '5 belanaca|1 žumance|Integralni tost|Slatko-ljuti sos'],
  ['dorucak-proteinski-8', 'Proteinski doručak · 8 belanaca', 700, '8 belanaca|1 žumance|Integralni tost|Slatko-ljuti sos'],
  ['dorucak-jaja-na-oko', 'Jaja na oko', 390, '3 jaja|Tost hleb|Čeri|Feta|Rukola'],
  ['dorucak-omlet-sunka', 'Omlet sa šunkom', 480, '3 jaja|Šunka|Kačkavalj|Hleb|Čeri|Feta|Rukola'],
  ['dorucak-omlet-prsut', 'Omlet sa njeguškim pršutom', 580, '3 jaja|Njeguški pršut|Masline|Hleb|Čeri|Feta|Rukola'],
  ['dorucak-omlet-kulen', 'Omlet sa kulenom', 480, '3 jaja|Kulen|Kačkavalj|Hleb|Čeri|Feta|Rukola'],
], false, 'Doručak se služi do 13 h.');

// Privremena cena kafa: 550 RSD za obe verzije, prema dogovoru sa vlasnikom sajta.
group('kafe-sa-ukusima', 'Kafe sa ukusima', 'pice', 'pice', [
  ['kafa-kinder-white', 'Kinder White Latte', 550, '', { flavors: ['Topla', 'Ledena'] }],
  ['kafa-salted-caramel', 'Salted Caramel Latte', 550, '', { flavors: ['Topla', 'Ledena'] }],
  ['kafa-pistachio-dream', 'Pistachio Dream Latte', 550, '', { flavors: ['Topla', 'Ledena'] }],
  ['kafa-lotus-biscoff', 'Lotus Biscoff Latte', 550, '', { flavors: ['Topla', 'Ledena'] }],
  ['kafa-raffaello-coconut', 'Raffaello Coconut Latte', 550, '', { flavors: ['Topla', 'Ledena'] }],
], false, 'Dostupne u toploj i ledenoj verziji.');

group('smoothie', 'Smoothie', 'pice', 'pice', [
  ['smoothie-berry-blue', 'Berry blue smoothie', 390, 'Borovnica|Banana|Grčki jogurt|Med|Čia'],
  ['smoothie-power-protein', 'Power protein smoothie', 390, 'Whey protein|Banana|Kakao|Kikiriki puter|Biljno mleko'],
  ['smoothie-vanilla-boost', 'Vanilla boost smoothie', 450, 'Jagoda|Malina|Banana|Biljno mleko|Whey vanila|Čia'],
]);

group('sejkovi', 'Šejkovi', 'pice', 'pice', [
  ['sejk-visnja-banana', 'Višnja – banana šejk', 370, 'Višnja|Banana|Plazma|Mleko'],
  ['sejk-coko-banana', 'Čoko – banana šejk', 370, 'Plazma|Kakao|Banana|Biljno mleko|Cimet|Urma'],
  ['sejk-plazma', 'Plazma šejk', 350, 'Plazma|Mleko|Slatka pavlaka|Šećer'],
]);

group('proteinski-sejkovi', 'Proteinski šejkovi Classic', 'pice', 'pice', [
  ['protein-cokolada', 'Proteinski šejk Classic – čokolada', 250, '', { description: 'Ukus čokolade.' }],
  ['protein-cookies-cream', 'Proteinski šejk Classic – Cookies & Cream', 250, '', { description: 'Ukus Cookies & Cream.' }],
  ['protein-kokos', 'Proteinski šejk Classic – kokos', 250, '', { description: 'Ukus kokosa.' }],
  ['protein-vanila', 'Proteinski šejk Classic – vanila', 250, '', { description: 'Ukus vanile.' }],
]);

group('cedjeni-sokovi', 'Ceđeni sokovi', 'pice', 'pice', [
  ['sok-tropiko', 'Tropiko', 350, 'Ananas|Jabuka|Pomorandža'],
  ['sok-toscana', 'Toscana', 350, 'Jabuka|Limun|Grejp|Pomorandža'],
  ['sok-bali', 'Bali', 380, 'Ananas|Mandarina|Kruška|Pomorandža'],
  ['sok-detox', 'Detox', 400, 'Zelena jabuka|Limun|Pomorandža'],
  ['sok-citrus-boost', 'Citrus Boost', 350, 'Grejp|Pomorandža|Limun'],
  ['sok-favorito', 'Favorito', 400, 'Kivi|Limeta|Ananas|Jabuka'],
  ['sok-pomorandza', 'Ceđena pomorandža', 290, 'Pomorandža'],
  ['sok-jabuka', 'Ceđena jabuka', 300, 'Jabuka'],
], false, 'Porcija 0,3 l.');

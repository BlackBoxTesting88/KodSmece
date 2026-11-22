# Kod Šmece

Next.js sajt restorana: izbor slanog ili slatkog sveta, animirani giros, posebna stranica palačinki, meni, izbor priloga i pića i zajednička korpa.

## Lokalno pokretanje

```sh
npm ci
npm run dev
```

Adresa: http://127.0.0.1:3200/

`npm run dev` zaustavlja prethodne razvojne procese ovog projekta, čuva razvojni keš i otvara sajt. Za čišćenje razvojnog keša i ponovno pokretanje koristi `npm run dev:clean`. Za pokretanje bez otvaranja pregledača dodaj `-- --no-open`.

## Provere

```sh
npm run typecheck
npm test
npm run build
```

## GitHub Pages

Workflow `.github/workflows/pages.yml` objavljuje svaku izmenu grane `main`. U Settings → Pages izvor objave treba da bude GitHub Actions. Dostupnost Pages za privatne repozitorijume zavisi od GitHub plana vlasnika.

Lokalna izrada istog statičkog prikaza:

```sh
STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/KodSmece npm run build
```

Rezultat je folder `out/`. Putanje fotografija i ilustracija prolaze kroz `app/asset-path.ts`; Next.js sam dodaje prefiks navigaciji preko `next/link`.

## Struktura

- `app/page.tsx`, `app/world-choice.tsx` i pripadajući CSS modul: početni izbor slanog ili slatkog sveta.
- `app/giros/page.tsx` i `app/home.tsx`: postojeća slana stranica.
- `app/palacinke/`: slatka stranica, fotografije i direktno dodavanje palačinki u zajedničku korpu.
- `app/layout.tsx`: zajednički kontekst korpe za sve stranice.
- `app/components/gyros-scene.tsx`: animacija i natpisi slojeva girosa.
- `app/globals.css` i `app/brand.css`: stilovi početne.
- `app/naruci/menu.ts`: jela, sastavi, fotografije i cene.
- `app/naruci/modifiers.ts`: prilozi, začini, doplatni dodaci i pića.
- `app/naruci/cart-model.ts` i `cart.tsx`: obračun i čuvanje korpe.
- `app/naruci/porudzbina/`: pregled porudžbine.
- `public/assets/`: optimizovane fotografije, logotipi i ilustracije.
- `SlikeHrana/`: dostavljene izvorne fotografije.

Za jela iz jednog lokala pregled porudžbine podržava dostavu ili lično preuzimanje (`fulfillment: delivery | pickup`), uz karticu online ili gotovinu pri preuzimanju (`payment: card | cash`). Giros i burgeri pripadaju slanom lokalu, a sve palačinke, uključujući slane, palačinkarnici. Promo giros + palačinka ima oba lokala eksplicitno navedena u `menu.ts`.

Mešovita korpa dozvoljava samo dostavu. Obaveštenje se prikazuje čim se takva korpa formira ili obnovi iz pregledača, a objašnjenje ostaje u korpi i pregledu. Lično preuzimanje je onemogućeno; kupac mora izričito odabrati dostavu. Posle uklanjanja svih jela jednog lokala preuzimanje je ponovo dostupno. Cena dostave ostaje neusaglašena i ne dodaje se u međuzbir. Tačnu adresu palačinkarnice treba dodati kada je potvrđena; do tada prikaz navodi lokal bez adrese.

Adresa je obavezna za dostavu. Gotovina se plaća dostavljaču ili u lokalu, zavisno od izbora preuzimanja. Oba izbora se prikazuju u pregledu porudžbine; promena izbora, podataka ili sadržaja korpe poništava prethodni pregled. Backend pri prijemu porudžbine mora ponovo proveriti lokale iz kataloga i odbiti lično preuzimanje mešovite korpe.

Trenutna verzija čuva korpu u pregledaču. Dugme za pregled ne šalje stvarnu porudžbinu niti pokreće naplatu. Prava naplata, obrada porudžbina i paneli za lokale povezuju se sa backend sistemom; GitHub Pages prikazuje statički frontend.


## Pravne informacije i privatnost — radna verzija 21.11.2026.

- Jedna stranica `/pravne-informacije/` objedinjuje prodavca, uslove, dostavu i plaćanje, reklamacije/odustanak, privatnost i kolačiće; link je u podnožjima, a uz checkout su zasebno informisanje o privatnosti i obavezna potvrda uslova. Linkovi iz obrasca otvaraju novu karticu i čuvaju unos.
- Centralni podaci: `app/legal/config.ts`. Privremeni email za privatnost je `testmail@test.com`. Email za reklamacije je takođe privremen, `testmail@test.com`. Poslovni podaci preuzeti su iz postojećeg ugovora; adresu palačinkarnice treba potvrditi.
- Potvrda obaveštenja o neophodnom lokalnom čuvanju podataka čuva se do 180 dana u zasebnom ključu `kod-smece-cookie-consent-v1`; ne menja i ne briše korpu. Nepoznate/oštećene/istekle potvrde ponovo prikazuju obaveštenje. Koriste se samo neophodne funkcije korpe i pamćenje obaveštenja. Podešavanja su dostupna u odeljku Kolačići; dijalog podržava tastaturu i Escape.
- Radni tekstovi prate Zakon o zaštiti potrošača 35/2026 (čl. 27–38, 63), Zakon o zaštiti podataka o ličnosti 87/2018 i ZEK 35/2023, čl. 160. Obrazac u TXT sadrži rubrike Pravilnika 82/2026. Konačne tekstove i obrazac mora potvrditi pravnik i vlasnik pre aktiviranja prodaje. Ova stranica sama ne predstavlja potvrdu potpune usklađenosti poslovanja.
- Pre stvarne prodaje: zameniti privremene kontakte, potvrditi identitet i kontakt prodavca, konačnu dostavu/rokove/cene, deklaracije i alergene gde su primenljivi, pravila pretplate ako se uvede, stvarne obrađivače i prenose podataka (uključujući Google Fonts), rokove čuvanja, način trajnog dostavljanja ugovora i potvrde kupcu, aktivan prijem reklamacija i povraćaje. Checkout ostaje probni, bez slanja narudžbine ili naplate.
- Provera: `npm run test:legal`; postojeći testovi i proizvodna izrada ostaju dostupni. Izmena pripremljena lokalno, bez objave.

Izvori: https://pravno-informacioni-sistem.rs/eli/rep/sgrs/skupstina/zakon/2026/35/1/reg ; https://www.parlament.gov.rs/upload/archive/files/lat/pdf/zakoni/2018/2959-18-lat.pdf ; https://www.ratel.rs/storage/upload/2024/09/Novi%20Zakon%20o%20elektronskim%20komunikacijama.pdf ; https://www.neobilten.com/pravilnik-o-obliku-i-sadrzini-obrasca-za-odustanak-od-ugovora-na-daljinu-ili-ugovora-koji-se-zakljucuje-izvan-poslovnih-prostorija/?lang=lat

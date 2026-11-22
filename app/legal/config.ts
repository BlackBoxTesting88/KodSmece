type LegalConfig = {
  brand: string; theme: 'alnera' | 'smece'; kind: 'supplements' | 'food';
  companyName: string; address: string; pib: string; mb: string;
  salesEmail: string; privacyEmail: string; phone: string; shopHref: string;
  consentKey: string; consentVersion: string;
};

// Kontakti su radni podaci. Ne uključivati prodaju bez potvrde vlasnika i pravnika.
export const legalConfig: LegalConfig = {
  "brand": "Kod Šmece",
  "theme": "smece",
  "kind": "food",
  "companyName": "CREPES PR Zorica Arsić",
  "address": "Doktora Pantića 40, 14000 Valjevo",
  "pib": "113983491",
  "mb": "67235738",
  "salesEmail": "testmail@test.com",
  "privacyEmail": "testmail@test.com",
  "phone": "064 9334 933",
  "shopHref": "/naruci/",
  "consentKey": "kod-smece-cookie-consent-v1",
  "consentVersion": "2026-11-21.2:essential-only"
};

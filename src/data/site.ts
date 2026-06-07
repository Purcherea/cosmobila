// ============================================================================
//  Configurare centrală a site-ului Cosmobila.
//  TODO (de completat de client): câmpurile marcate cu  ⚠  sunt placeholdere.
// ============================================================================

export const site = {
  name: 'Cosmobila',
  legalName: 'Future Furniture SRL',
  domain: 'https://cosmobila.ro', // ⚠ confirmă domeniul RoTLD (și public/CNAME, astro.config.mjs)
  tagline: 'Mobilier la comandă, pe gustul tău',
  intro:
    'Echipă tânără și creativă, gata să transforme orice spațiu — acasă, la birou sau în business — în ceva unic și funcțional.',
  description:
    'Cosmobila (Future Furniture SRL) proiectează și produce mobilier la comandă: bucătării, dressinguri, mobilier de living și dormitor. Design scandinav, materiale premium, execuție impecabilă.',

  // ---- Contact ----
  phone: '+40 722 298 200',
  phoneHref: '+40722298200',           // fără spații, pentru tel:
  email: 'comandacosmobila@gmail.com',
  whatsapp: '+40722298200',

  address: {
    street: '',                        // ⚠ adresă (lasă gol dacă nu ai showroom public)
    city: '',                          // ⚠
    county: '',                        // ⚠ județ (dacă e cazul)
    postcode: '',                      // ⚠
    country: 'România',
  },

  // ---- Date fiscale Future Furniture SRL ----
  fiscal: {
    cui: '43381430',                   // adaugă prefixul RO dacă firma e plătitoare de TVA
    regCom: 'J2020005745234',
  },

  // ---- Web3Forms (formular contact) ----
  web3formsKey: '840c6c9f-0c46-450e-a468-3bdc75e44932', // cererile ajung pe comandacosmobila@gmail.com

  // ---- Google Maps (embed) ----
  // ⚠ înlocuiește cu URL-ul de embed al locației tale (Google Maps → Share → Embed a map)
  mapsEmbed:
    'https://www.google.com/maps?q=Bucuresti&output=embed',
  mapsLink: 'https://maps.google.com/?q=Cosmobila', // ⚠

  // ---- Social media ----
  social: {
    facebook: 'https://www.facebook.com/cosmobila21',
    instagram: 'https://www.instagram.com/cosmobila21/',
    tiktok: '',
  },
} as const;

export type Site = typeof site;

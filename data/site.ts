export type Lang = "sq" | "en";
export type PType = "apartment" | "commercial";
export type Deal = "rent" | "sale";

// Business info — single source of truth. TODO(client): confirm name, email and domain.
export const site = {
  name: "Arena Real Estate",
  phone: "+383 44 155 700",
  whatsapp: "38344155700",
  email: "", // not supplied yet — hidden while empty
  address: "Rruga \u201cRexhep Luci\u201d Nr. 47, 10000 Prishtinë, Kosovë",
  facebook: "https://www.facebook.com/arianitirealestate",
  url: "https://arena-real-estate.vercel.app",
  map: "https://www.google.com/maps?q=Rruga+Rexhep+Luci+47+Prishtina&output=embed",
};

export interface Property {
  id: string;
  title: Record<Lang, string>;
  type: PType;
  deal: Deal;
  image: string;
  alt: string;
}

// SAMPLE listings built from the client's photos. Type/deal values are placeholders until the client sends real data.
export const properties: Property[] = [
  {
    id: "p1",
    title: {
      sq: "Banesë me kuzhinë të rinovuar",
      en: "Apartment with renovated kitchen",
    },
    type: "apartment",
    deal: "rent",
    image: "/images/kitchen.jpg",
    alt: "Bright kitchen with white cabinets and dining table",
  },
  {
    id: "p2",
    title: {
      sq: "Hapësirë zyre me dritë natyrale",
      en: "Office space with natural light",
    },
    type: "commercial",
    deal: "rent",
    image: "/images/office.jpg",
    alt: "Empty office with large windows and wooden floor",
  },
  {
    id: "p3",
    title: {
      sq: "Banesë e mobiluar me dysheme parketi",
      en: "Furnished apartment with parquet floors",
    },
    type: "apartment",
    deal: "rent",
    image: "/images/living-1.jpg",
    alt: "Living room with sofas, parquet and tall windows",
  },
  {
    id: "p4",
    title: {
      sq: "Banesë familjare në qendër",
      en: "Family apartment in the centre",
    },
    type: "apartment",
    deal: "sale",
    image: "/images/living-2.jpg",
    alt: "Cosy living room with sofas and pendant light",
  },
];

const sq = {
  nav: {
    home: "Kreu",
    projects: "Pronat",
    about: "Rreth nesh",
    process: "Procesi",
    contact: "Kontakti",
    cta: "Shkruani në WhatsApp",
  },
  hero: {
    kicker: "Agjenci imobiliare në Prishtinë",
    title:
      "Banesa dhe hapësira pune në Prishtinë, me një agjent që e njeh qytetin.",
    sub: "Me qira apo në shitje — ju tregojmë çfarë ka në treg, organizojmë shikimin dhe ju shoqërojmë deri te marrëveshja.",
    cta1: "Shiko pronat",
    cta2: "Thirr",
    search: "Çfarë po kërkoni?",
    go: "Kërko",
  },
  f: {
    all: "Të gjitha",
    apartment: "Banesë",
    commercial: "Komerciale",
    rent: "Me qira",
    sale: "Në shitje",
    type: "Lloji",
    deal: "Oferta",
  },
  pr: {
    title: "Prona të zgjedhura",
    sub: "Disa nga hapësirat që kemi treguar së fundmi. Për listën e plotë, na shkruani.",
    found: "prona",
    clear: "Pastro filtrat",
    empty:
      "Asnjë pronë nuk përputhet. Pastroni filtrat ose na tregoni çfarë kërkoni.",
    sample: "Shembull — detajet konfirmohen",
    price: "Çmimi sipas kërkesës",
    ask: "Pyet për këtë pronë",
  },
  about: {
    title: "Zyra jonë është në Rrugën Rexhep Luci — në zemër të qytetit.",
    body: "Arianiti Real Estate ndihmon familje, profesionistë dhe biznese të gjejnë banesa e hapësira komerciale në Prishtinë. Punojmë drejtpërdrejt: një telefonatë ose mesazh, dhe ju dërgojmë opsionet që i përshtaten buxhetit dhe lagjes që kërkoni.",
    points: [
      "Banesa me qira dhe në shitje",
      "Zyre dhe lokale afariste",
      "Shikime sipas orarit tuaj",
      "Komunikim në shqip dhe anglisht",
    ],
  },
  steps: {
    title: "Si funksionon",
    items: [
      [
        "Na tregoni çfarë kërkoni",
        "Lloji, lagjja, buxheti — me telefon, WhatsApp ose formular.",
      ],
      [
        "Merrni opsionet",
        "Ju dërgojmë pronat që përputhen, me foto dhe detaje.",
      ],
      ["Shikoni pronën", "Caktojmë vizitën në kohën që ju përshtatet."],
      ["Lidhni marrëveshjen", "Ju ndihmojmë me hapat deri te çelësat."],
    ],
  },
  c: {
    title: "Na tregoni çfarë kërkoni.",
    sub: "Përgjigjemi shpejt në WhatsApp dhe telefon.",
    name: "Emri",
    phone: "Telefoni",
    interest: "Interesi",
    msg: "Mesazhi",
    send: "Dërgo në WhatsApp",
    err: "Plotësoni emrin dhe telefonin.",
    ok: "WhatsApp u hap me mesazhin tuaj. Dërgojeni për të na kontaktuar.",
    note: "Formulari hap WhatsApp me mesazhin e plotësuar — asgjë nuk ruhet në këtë faqe.",
    visit: "Na vizitoni",
    follow: "Na ndiqni",
  },
  foot: {
    desc: "Agjenci imobiliare në Prishtinë për banesa dhe hapësira komerciale.",
    rights: "Të gjitha të drejtat e rezervuara.",
    top: "Kthehu lart",
  },
  wa: "Përshëndetje Arianiti Real Estate, po kërkoj një pronë.",
};
const en: typeof sq = {
  nav: {
    home: "Home",
    projects: "Properties",
    about: "About",
    process: "Process",
    contact: "Contact",
    cta: "Message on WhatsApp",
  },
  hero: {
    kicker: "Real estate agency in Pristina",
    title:
      "Apartments and workspaces in Pristina, with an agent who knows the city.",
    sub: "To rent or to buy — we show you what's on the market, arrange viewings and stay with you until the agreement is signed.",
    cta1: "View properties",
    cta2: "Call",
    search: "What are you looking for?",
    go: "Search",
  },
  f: {
    all: "All",
    apartment: "Apartment",
    commercial: "Commercial",
    rent: "For rent",
    sale: "For sale",
    type: "Type",
    deal: "Offer",
  },
  pr: {
    title: "Selected properties",
    sub: "A few of the spaces we've shown recently. Message us for the full list.",
    found: "properties",
    clear: "Clear filters",
    empty: "No property matches. Clear the filters or tell us what you need.",
    sample: "Sample — details to be confirmed",
    price: "Price on request",
    ask: "Ask about this property",
  },
  about: {
    title: "Our office is on Rexhep Luci Street, in the heart of the city.",
    body: "Arianiti Real Estate helps families, professionals and businesses find apartments and commercial spaces in Pristina. We work directly: one call or message, and we send you options that fit your budget and the neighbourhood you want.",
    points: [
      "Apartments to rent and buy",
      "Offices and retail units",
      "Viewings on your schedule",
      "Service in Albanian and English",
    ],
  },
  steps: {
    title: "How it works",
    items: [
      [
        "Tell us what you need",
        "Type, area, budget — by phone, WhatsApp or the form.",
      ],
      [
        "Get your options",
        "We send matching properties with photos and details.",
      ],
      ["View the property", "We book the visit at a time that suits you."],
      ["Close the deal", "We help with each step until you have the keys."],
    ],
  },
  c: {
    title: "Tell us what you're looking for.",
    sub: "We reply fast on WhatsApp and by phone.",
    name: "Name",
    phone: "Phone",
    interest: "Interest",
    msg: "Message",
    send: "Send via WhatsApp",
    err: "Enter your name and phone number.",
    ok: "WhatsApp opened with your message. Send it to reach us.",
    note: "The form opens WhatsApp with your message filled in — nothing is stored on this site.",
    visit: "Visit us",
    follow: "Follow us",
  },
  foot: {
    desc: "Real estate agency in Pristina for apartments and commercial spaces.",
    rights: "All rights reserved.",
    top: "Back to top",
  },
  wa: "Hello Arianiti Real Estate, I'm looking for a property.",
};
export const dict = { sq, en };
export const wa = (msg: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

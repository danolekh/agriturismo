import type {
  Homepage,
  SiteSettings,
  Room,
  Event,
  GalleryAlbum,
  NavLink,
} from "./types";

// ── Italian (default) ────────────────────────────────────────────

export const itSiteSettings: SiteSettings = {
  site_name: "Oasi Kabir",
  tagline: "Agriturismo autentico vicino Roma",
  phone: "+39 06 1234 5678",
  email: "info@oasikabir.it",
  address: "Località Oasi Kabir\n00100 Roma (RM)",
  copyright: "© 2026 Oasi Kabir. Tutti i diritti riservati.",
  footer_text: "Un agriturismo autentico nel cuore della campagna italiana.",
  book_now_label: "Prenota ora",
  open_menu_label: "Apri menu",
  close_menu_label: "Chiudi menu",
  rooms_section_title: "Le nostre camere",
  explore_nav_label: "Esplora",
  info_nav_label: "Informazioni",
};

export const itHomepage: Homepage = {
  hero_title: "Oasi Kabir",
  hero_subtitle: "Un agriturismo autentico nel cuore della campagna italiana",
  intro_heading: "Un gioiello nascosto vicino Roma",
  intro_text:
    "Immerso tra antichi uliveti e dolci colline, Oasi Kabir offre un'evasione nell'autentica campagna italiana. A soli 45 minuti da Roma, il nostro agriturismo a conduzione familiare vi invita a rallentare, respirare profondamente e riconnettervi con la terra.",
  intro_subheading: "Dalla terra alla tavola",
  intro_subtext:
    "Ogni pasto inizia nel nostro orto. Coltiviamo verdure di stagione, spremiamo il nostro olio d'oliva e alleviamo animali con cura. Quello che non coltiviamo noi, lo prendiamo dai nostri vicini.",
  catchphrase: "Dove la terra nutre l'anima e l'anima nutre la terra.",
  marquee_text: "Oasi Kabir — Agriturismo — Natura — Tranquillità — ",
  events_section_heading: "Esperienze in Natura",
  gallery_section_heading: "Galleria",
};

export const itRooms: Room[] = [
  {
    name: "Camera degli Ulivi",
    short_description:
      "Una camera inondata di sole che si affaccia sull'uliveto, con pavimenti in terracotta e una terrazza privata dove ammirare il tramonto che dipinge le colline d'oro.",
    max_guests: 2,
    sort_order: 1,
  },
  {
    name: "Suite della Vigna",
    short_description:
      "La nostra suite più grande, con pareti in pietra a vista, una vasca freestanding e finestre dal pavimento al soffitto che incorniciano il vigneto sottostante.",
    max_guests: 3,
    sort_order: 2,
  },
  {
    name: "Camera del Giardino",
    short_description:
      "Un'accogliente camera al piano terra che si apre direttamente sul giardino aromatico. Addormentatevi al suono dei grilli e svegliatevi con il profumo del rosmarino.",
    max_guests: 2,
    sort_order: 3,
  },
];

export const itEvents: Event[] = [
  {
    title: "Degustazione Olio d'Oliva",
    short_description:
      "Scoprite le sfumature degli oli spremuti a freddo dal nostro uliveto centenario, guidati dalla famiglia che li cura.",
    category: "tasting",
    sort_order: 1,
  },
  {
    title: "Passeggiata a Cavallo",
    short_description:
      "Cavalcate lungo i sentieri soleggiati della tenuta, tra prati di fiori selvatici e antichi muri in pietra.",
    category: "other",
    sort_order: 2,
  },
  {
    title: "Corso di Cucina",
    short_description:
      "Imparate a fare la pasta a mano e la focaccia nel forno a legna con ricette tramandate di generazione in generazione.",
    category: "workshop",
    sort_order: 3,
  },
  {
    title: "Vendemmia",
    short_description:
      "Partecipate alla vendemmia — raccogliete l'uva matura a mano e assaggiate il vino nato da questa stessa terra.",
    category: "seasonal",
    sort_order: 4,
  },
  {
    title: "Passeggiata nella Natura",
    short_description:
      "Passeggiate lungo sentieri forestali con un naturalista locale, scoprendo erbe selvatiche, uccelli e sorgenti nascoste.",
    category: "other",
    sort_order: 5,
  },
  {
    title: "Yoga all'Alba",
    short_description:
      "Salutate il mattino con dolce yoga sulla terrazza in collina, con vista sulla valle mentre la nebbia si alza.",
    category: "other",
    sort_order: 6,
  },
];

export const itGalleryAlbums: GalleryAlbum[] = [
  {
    title: "Oasi Kabir",
    photos: [
      { seed: "tuscan-hill", width: 600, height: 800, alt: "Colline toscane al tramonto" },
      { seed: "olive-grove", width: 600, height: 400, alt: "Uliveto baciato dal sole" },
      { seed: "stone-path", width: 600, height: 600, alt: "Sentiero in pietra nel giardino" },
      { seed: "terrace-view", width: 600, height: 900, alt: "Vista dalla terrazza in collina" },
      { seed: "farmhouse", width: 600, height: 400, alt: "La casa colonica al crepuscolo" },
      { seed: "herb-garden", width: 600, height: 700, alt: "Erbe fresche nell'orto" },
      { seed: "breakfast", width: 600, height: 400, alt: "Colazione dalla terra alla tavola" },
      { seed: "vineyard-rows", width: 600, height: 800, alt: "Filari di vigneto al mattino" },
      { seed: "pool-area", width: 600, height: 500, alt: "La piscina a sfioro sulla valle" },
      { seed: "sunset-dinner", width: 600, height: 600, alt: "Cena all'aperto al tramonto" },
    ],
    sort_order: 1,
  },
];

export const itNavLinks: NavLink[] = [
  { label: "Home", href: "/", group: "main", order: 1 },
  { label: "Camere", href: "#rooms", group: "main", order: 2 },
  { label: "Esperienze", href: "#experiences", group: "main", order: 3 },
  { label: "Contatti", href: "#contact", group: "main", order: 4 },
  { label: "Home", href: "/", group: "explore", order: 1 },
  { label: "Camere", href: "#rooms", group: "explore", order: 2 },
  { label: "Esperienze", href: "#experiences", group: "explore", order: 3 },
  { label: "Galleria", href: "#gallery", group: "explore", order: 4 },
  { label: "Contatti", href: "#contact", group: "explore", order: 5 },
  { label: "Come Arrivare", href: "#", group: "info", order: 1 },
  { label: "FAQ", href: "#", group: "info", order: 2 },
  { label: "Politica di Cancellazione", href: "#", group: "info", order: 3 },
  { label: "Accessibilità", href: "#", group: "info", order: 4 },
  { label: "Privacy Policy", href: "#", group: "legal", order: 1 },
  { label: "Termini e Condizioni", href: "#", group: "legal", order: 2 },
  { label: "Cookie Policy", href: "#", group: "legal", order: 3 },
];

// ── English ──────────────────────────────────────────────────────

export const enSiteSettings: SiteSettings = {
  site_name: "Oasi Kabir",
  tagline: "Authentic agriturismo near Rome",
  phone: "+39 06 1234 5678",
  email: "info@oasikabir.it",
  address: "Località Oasi Kabir\n00100 Roma (RM)",
  copyright: "© 2026 Oasi Kabir. All rights reserved.",
  footer_text: "An authentic agriturismo in the heart of the Italian countryside.",
  book_now_label: "Book now",
  open_menu_label: "Open menu",
  close_menu_label: "Close menu",
  rooms_section_title: "Our Rooms",
  explore_nav_label: "Explore",
  info_nav_label: "Information",
};

export const enHomepage: Homepage = {
  hero_title: "Oasi Kabir",
  hero_subtitle: "An authentic agriturismo in the heart of the Italian countryside",
  intro_heading: "A hidden gem near Rome",
  intro_text:
    "Nestled among ancient olive groves and rolling hills, Oasi Kabir offers an escape into the authentic Italian countryside. Just 45 minutes from Rome, our family-run agriturismo invites you to slow down, breathe deeply, and reconnect with the land.",
  intro_subheading: "Farm to table",
  intro_subtext:
    "Every meal begins in our garden. We grow seasonal vegetables, press our own olive oil, and raise animals with care. What we don't grow ourselves, we source from our neighbors.",
  catchphrase: "Where the land feeds the soul and the soul feeds the land.",
  marquee_text: "Oasi Kabir — Agriturismo — Nature — Tranquility — ",
  events_section_heading: "Experiences in Nature",
  gallery_section_heading: "Gallery",
};

export const enRooms: Room[] = [
  {
    name: "Camera degli Ulivi",
    short_description:
      "A sun-drenched room overlooking the olive grove, with terracotta floors and a private terrace where you can watch the sunset paint the hills in gold.",
    max_guests: 2,
    sort_order: 1,
  },
  {
    name: "Suite della Vigna",
    short_description:
      "Our largest suite, with exposed stone walls, a freestanding bathtub, and floor-to-ceiling windows framing the vineyard below.",
    max_guests: 3,
    sort_order: 2,
  },
  {
    name: "Camera del Giardino",
    short_description:
      "A cozy ground-floor room opening directly onto the herb garden. Fall asleep to the sound of crickets and wake to the scent of rosemary.",
    max_guests: 2,
    sort_order: 3,
  },
];

export const enEvents: Event[] = [
  {
    title: "Olive Oil Tasting",
    short_description:
      "Discover the nuances of cold-pressed oils from our century-old grove, guided by the family who tends them.",
    category: "tasting",
    sort_order: 1,
  },
  {
    title: "Horseback Riding",
    short_description:
      "Ride through sun-dappled trails along the estate, past wildflower meadows and ancient stone walls.",
    category: "other",
    sort_order: 2,
  },
  {
    title: "Cooking Class",
    short_description:
      "Learn to make handmade pasta and wood-fired focaccia using recipes passed down through generations.",
    category: "workshop",
    sort_order: 3,
  },
  {
    title: "Wine Harvest",
    short_description:
      "Join the vendemmia—pick ripe grapes by hand and taste the wine born from this very soil.",
    category: "seasonal",
    sort_order: 4,
  },
  {
    title: "Nature Walk",
    short_description:
      "Wander forest paths with a local naturalist, spotting wild herbs, birds, and hidden springs.",
    category: "other",
    sort_order: 5,
  },
  {
    title: "Yoga at Sunrise",
    short_description:
      "Greet the morning with gentle yoga on the hilltop terrace, overlooking the valley as mist lifts.",
    category: "other",
    sort_order: 6,
  },
];

export const enGalleryAlbums: GalleryAlbum[] = [
  {
    title: "Oasi Kabir",
    photos: [
      { seed: "tuscan-hill", width: 600, height: 800, alt: "Rolling Tuscan hills at golden hour" },
      { seed: "olive-grove", width: 600, height: 400, alt: "Sunlit olive grove" },
      { seed: "stone-path", width: 600, height: 600, alt: "Stone pathway through the garden" },
      { seed: "terrace-view", width: 600, height: 900, alt: "View from the hilltop terrace" },
      { seed: "farmhouse", width: 600, height: 400, alt: "The farmhouse at dusk" },
      { seed: "herb-garden", width: 600, height: 700, alt: "Fresh herbs in the kitchen garden" },
      { seed: "breakfast", width: 600, height: 400, alt: "Farm-to-table breakfast spread" },
      { seed: "vineyard-rows", width: 600, height: 800, alt: "Vineyard rows in morning light" },
      { seed: "pool-area", width: 600, height: 500, alt: "The infinity pool overlooking the valley" },
      { seed: "sunset-dinner", width: 600, height: 600, alt: "Outdoor dinner at sunset" },
    ],
    sort_order: 1,
  },
];

export const enNavLinks: NavLink[] = [
  { label: "Home", href: "/en/", group: "main", order: 1 },
  { label: "Rooms", href: "#rooms", group: "main", order: 2 },
  { label: "Experiences", href: "#experiences", group: "main", order: 3 },
  { label: "Contact", href: "#contact", group: "main", order: 4 },
  { label: "Home", href: "/en/", group: "explore", order: 1 },
  { label: "Rooms", href: "#rooms", group: "explore", order: 2 },
  { label: "Experiences", href: "#experiences", group: "explore", order: 3 },
  { label: "Gallery", href: "#gallery", group: "explore", order: 4 },
  { label: "Contact", href: "#contact", group: "explore", order: 5 },
  { label: "How to Get Here", href: "#", group: "info", order: 1 },
  { label: "FAQ", href: "#", group: "info", order: 2 },
  { label: "Cancellation Policy", href: "#", group: "info", order: 3 },
  { label: "Accessibility", href: "#", group: "info", order: 4 },
  { label: "Privacy Policy", href: "#", group: "legal", order: 1 },
  { label: "Terms & Conditions", href: "#", group: "legal", order: 2 },
  { label: "Cookie Policy", href: "#", group: "legal", order: 3 },
];

// ── Locale helpers ───────────────────────────────────────────────

type Locale = "it" | "en";

const defaults = {
  it: {
    siteSettings: itSiteSettings,
    homepage: itHomepage,
    rooms: itRooms,
    events: itEvents,
    galleryAlbums: itGalleryAlbums,
    navLinks: itNavLinks,
  },
  en: {
    siteSettings: enSiteSettings,
    homepage: enHomepage,
    rooms: enRooms,
    events: enEvents,
    galleryAlbums: enGalleryAlbums,
    navLinks: enNavLinks,
  },
} as const;

export function getDefaults(locale: string) {
  const key = (locale === "en" ? "en" : "it") as Locale;
  return defaults[key];
}

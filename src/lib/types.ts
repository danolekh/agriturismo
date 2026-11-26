// ── Collection types ─────────────────────────────────────────────

export interface Room {
  name: string;
  slug?: string;
  short_description: string;
  description?: string;
  price_from?: number;
  max_guests: number;
  size_sqm?: number;
  bed_type?: string;
  amenities?: Amenity[];
  cover_image?: string;
  gallery?: string[];
  is_available?: boolean;
  is_featured?: boolean;
  sort_order?: number;
}

export interface Amenity {
  name: string;
  icon?: string;
}

export interface Event {
  title: string;
  slug?: string;
  description?: string;
  short_description: string;
  date?: string;
  time_start?: string;
  time_end?: string;
  price?: number;
  price_note?: string;
  location?: string;
  cover_image?: string;
  gallery?: string[];
  is_featured?: boolean;
  is_past?: boolean;
  category?: "dinner" | "workshop" | "music" | "seasonal" | "tasting" | "other";
  booking_url?: string;
  sort_order?: number;
}

export interface GalleryAlbum {
  title: string;
  slug?: string;
  description?: string;
  cover_image?: string;
  photos: GalleryPhoto[];
  sort_order?: number;
}

export interface GalleryPhoto {
  src?: string;
  seed?: string;
  width: number;
  height: number;
  alt: string;
}

export interface Testimonial {
  guest_name: string;
  text: string;
  rating?: number;
  source?: "google" | "booking" | "tripadvisor" | "direct" | "airbnb";
  date?: string;
  is_featured?: boolean;
  relates_to?: "hotel" | "restaurant" | "events" | "general";
}

export interface FAQ {
  question: string;
  answer: string;
  category?: "hotel" | "restaurant" | "events" | "farm" | "booking" | "general";
  sort_order?: number;
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  sort_order?: number;
}

// ── Single types ─────────────────────────────────────────────────

export interface Homepage {
  hero_title: string;
  hero_subtitle: string;
  hero_image?: string;
  hero_images?: string[];
  hero_video?: string;
  intro_heading: string;
  intro_text: string;
  intro_subheading: string;
  intro_subtext: string;
  catchphrase: string;
  marquee_text: string;
  events_section_heading: string;
  gallery_section_heading: string;
  featured_rooms?: Room[];
  featured_events?: Event[];
  featured_testimonials?: Testimonial[];
  cta_text?: string;
  cta_url?: string;
}

export interface SiteSettings {
  site_name: string;
  tagline?: string;
  phone: string;
  email: string;
  address: string;
  google_maps_url?: string;
  google_maps_embed?: string;
  instagram_url?: string;
  facebook_url?: string;
  tripadvisor_url?: string;
  whatsapp_number?: string;
  booking_widget_url?: string;
  booking_phone?: string;
  default_seo_title?: string;
  default_seo_desc?: string;
  footer_text?: string;
  privacy_policy_url?: string;
  cookie_policy_url?: string;
  // UI labels (from defaults, not Strapi)
  book_now_label: string;
  open_menu_label: string;
  close_menu_label: string;
  rooms_section_title: string;
  explore_nav_label: string;
  info_nav_label: string;
  copyright: string;
}

export interface NavLink {
  label: string;
  href: string;
  group?: "main" | "explore" | "info" | "legal";
  order?: number;
}

// ── Strapi response wrappers ─────────────────────────────────────

export interface StrapiResponse<T> {
  data: T;
  meta?: Record<string, unknown>;
}

export interface StrapiCollectionResponse<T> {
  data: T[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

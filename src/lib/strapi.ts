import type {
  Homepage,
  SiteSettings,
  Room,
  Event,
  GalleryAlbum,
  GalleryPhoto,
  NavLink,
  StrapiResponse,
  StrapiCollectionResponse,
} from "./types";
import { getDefaults } from "./defaults";

const STRAPI_URL = import.meta.env.STRAPI_URL ?? "";
const STRAPI_TOKEN = import.meta.env.STRAPI_TOKEN ?? "";

async function fetchStrapi<T>(
  endpoint: string,
  params: Record<string, string> = {},
): Promise<T | null> {
  if (!STRAPI_URL) return null;

  const url = new URL(`/api/${endpoint}`, STRAPI_URL);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }

  try {
    const res = await fetch(url.toString(), {
      headers: STRAPI_TOKEN
        ? { Authorization: `Bearer ${STRAPI_TOKEN}` }
        : {},
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function prependStrapiUrl(path?: string): string | undefined {
  if (!path) return undefined;
  if (path.startsWith("http")) return path;
  return `${STRAPI_URL}${path}`;
}

function extractMediaUrl(media: unknown): string | undefined {
  if (!media || typeof media !== "object") return undefined;
  const m = media as Record<string, unknown>;
  return prependStrapiUrl(m.url as string | undefined);
}

function extractMediaUrls(media: unknown): string[] {
  if (!Array.isArray(media)) return [];
  return media
    .map((m) => extractMediaUrl(m))
    .filter((url): url is string => !!url);
}

// ── Single-type fetchers ─────────────────────────────────────────

export async function getHomepage(locale: string): Promise<Homepage> {
  const res = await fetchStrapi<StrapiResponse<Record<string, unknown>>>(
    "homepage",
    { locale, populate: "*" },
  );
  if (!res?.data) return getDefaults(locale).homepage;

  const d = res.data;
  return {
    hero_title: (d.hero_title as string) ?? getDefaults(locale).homepage.hero_title,
    hero_subtitle: (d.hero_subtitle as string) ?? getDefaults(locale).homepage.hero_subtitle,
    hero_image: extractMediaUrl(d.hero_image),
    hero_images: extractMediaUrls(d.hero_images),
    hero_video: extractMediaUrl(d.hero_video),
    intro_heading: (d.intro_heading as string) ?? getDefaults(locale).homepage.intro_heading,
    intro_text: (d.intro_text as string) ?? getDefaults(locale).homepage.intro_text,
    intro_subheading: (d.intro_subheading as string) ?? getDefaults(locale).homepage.intro_subheading,
    intro_subtext: (d.intro_subtext as string) ?? getDefaults(locale).homepage.intro_subtext,
    catchphrase: (d.catchphrase as string) ?? getDefaults(locale).homepage.catchphrase,
    marquee_text: (d.marquee_text as string) ?? getDefaults(locale).homepage.marquee_text,
    events_section_heading: (d.events_section_heading as string) ?? getDefaults(locale).homepage.events_section_heading,
    gallery_section_heading: (d.gallery_section_heading as string) ?? getDefaults(locale).homepage.gallery_section_heading,
    cta_text: d.cta_text as string | undefined,
    cta_url: d.cta_url as string | undefined,
  };
}

export async function getSiteSettings(locale: string): Promise<SiteSettings> {
  const res = await fetchStrapi<StrapiResponse<Record<string, unknown>>>(
    "site-settings",
    { locale },
  );
  const defaults = getDefaults(locale).siteSettings;
  if (!res?.data) return defaults;

  const d = res.data;
  return {
    site_name: (d.site_name as string) ?? defaults.site_name,
    tagline: d.tagline as string | undefined,
    phone: (d.phone as string) ?? defaults.phone,
    email: (d.email as string) ?? defaults.email,
    address: (d.address as string) ?? defaults.address,
    google_maps_url: d.google_maps_url as string | undefined,
    google_maps_embed: d.google_maps_embed as string | undefined,
    instagram_url: d.instagram_url as string | undefined,
    facebook_url: d.facebook_url as string | undefined,
    tripadvisor_url: d.tripadvisor_url as string | undefined,
    whatsapp_number: d.whatsapp_number as string | undefined,
    booking_widget_url: d.booking_widget_url as string | undefined,
    booking_phone: d.booking_phone as string | undefined,
    default_seo_title: d.default_seo_title as string | undefined,
    default_seo_desc: d.default_seo_desc as string | undefined,
    footer_text: (d.footer_text as string) ?? defaults.footer_text,
    privacy_policy_url: d.privacy_policy_url as string | undefined,
    cookie_policy_url: d.cookie_policy_url as string | undefined,
    // UI labels always from defaults
    book_now_label: defaults.book_now_label,
    open_menu_label: defaults.open_menu_label,
    close_menu_label: defaults.close_menu_label,
    rooms_section_title: defaults.rooms_section_title,
    explore_nav_label: defaults.explore_nav_label,
    info_nav_label: defaults.info_nav_label,
    copyright: defaults.copyright,
  };
}

// ── Collection-type fetchers ─────────────────────────────────────

export async function getRooms(locale: string): Promise<Room[]> {
  const res = await fetchStrapi<
    StrapiCollectionResponse<Record<string, unknown>>
  >("rooms", { locale, sort: "sort_order:asc", populate: "*" });
  if (!res?.data?.length) return getDefaults(locale).rooms;

  return res.data.map((r) => ({
    name: r.name as string,
    slug: r.slug as string | undefined,
    short_description: (r.short_description as string) ?? "",
    description: r.description as string | undefined,
    price_from: r.price_from as number | undefined,
    max_guests: (r.max_guests as number) ?? 2,
    size_sqm: r.size_sqm as number | undefined,
    bed_type: r.bed_type as string | undefined,
    cover_image: extractMediaUrl(r.cover_image),
    gallery: extractMediaUrls(r.gallery),
    is_available: r.is_available as boolean | undefined,
    is_featured: r.is_featured as boolean | undefined,
    sort_order: r.sort_order as number | undefined,
  }));
}

export async function getEvents(locale: string): Promise<Event[]> {
  const res = await fetchStrapi<
    StrapiCollectionResponse<Record<string, unknown>>
  >("events", { locale, sort: "sort_order:asc", populate: "*" });
  if (!res?.data?.length) return getDefaults(locale).events;

  return res.data.map((e) => ({
    title: e.title as string,
    slug: e.slug as string | undefined,
    description: e.description as string | undefined,
    short_description: (e.short_description as string) ?? "",
    date: e.date as string | undefined,
    time_start: e.time_start as string | undefined,
    time_end: e.time_end as string | undefined,
    price: e.price as number | undefined,
    price_note: e.price_note as string | undefined,
    location: e.location as string | undefined,
    cover_image: extractMediaUrl(e.cover_image),
    gallery: extractMediaUrls(e.gallery),
    is_featured: e.is_featured as boolean | undefined,
    is_past: e.is_past as boolean | undefined,
    category: e.category as Event["category"],
    booking_url: e.booking_url as string | undefined,
    sort_order: e.sort_order as number | undefined,
  }));
}

export async function getGalleryAlbums(locale: string): Promise<GalleryAlbum[]> {
  const res = await fetchStrapi<
    StrapiCollectionResponse<Record<string, unknown>>
  >("gallery-albums", { locale, sort: "sort_order:asc", populate: "*" });
  if (!res?.data?.length) return getDefaults(locale).galleryAlbums;

  return res.data.map((a) => ({
    title: a.title as string,
    slug: a.slug as string | undefined,
    description: a.description as string | undefined,
    cover_image: extractMediaUrl(a.cover_image),
    photos: Array.isArray(a.photos)
      ? (a.photos as Record<string, unknown>[]).map((p) => ({
          src: prependStrapiUrl(p.url as string),
          width: (p.width as number) ?? 600,
          height: (p.height as number) ?? 600,
          alt: (p.alternativeText as string) ?? (a.title as string),
        }))
      : [],
    sort_order: a.sort_order as number | undefined,
  }));
}

// ── Nav links (defaults only, no Strapi endpoint) ────────────────

export function getNavLinks(locale: string, group?: string): NavLink[] {
  const all = getDefaults(locale).navLinks;
  return group ? all.filter((l) => l.group === group) : all;
}

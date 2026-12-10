import localStudio from "./studio.json";

export type PriceRow = { label: string; amount: string };
export type PriceGroup = { title: string; rows: PriceRow[] };
export type PriceSection = { heading?: string; groups: PriceGroup[] };
export type Testimonial = { quote: string; isPlaceholder: boolean };
export type StudioImage = { src: string; alt: string };
export type Groomer = {
  name: string;
  role: string;
  isPlaceholder: boolean;
  paragraphs: string[];
  photo: StudioImage;
};

export type Studio = {
  name: string;
  city: string;
  eyebrow: string;
  announcement: string;
  motto: string;
  email: string;
  phone: string;
  phoneIsPlaceholder: boolean;
  location: string;
  hours: string;
  instagram: string;
  facebook: string;
  accessibility: string;
  cancellation: string;
  legalAddress: string;
  prices: PriceSection[];
  testimonials: Testimonial[];
  footer: string;
  groomer: Groomer;
  images: {
    hero: StudioImage;
    calm: StudioImage;
    rescue: StudioImage;
    hands: StudioImage;
  };
};

export const localStudioData = localStudio as Studio;

const STUDIO_URL =
  "https://raw.githubusercontent.com/kunalchandmare/prani_seva_website/main/src/content/studio.json";

function imageSrc(value: string): string {
  const trimmed = value.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  return safeWebUrl(trimmed);
}

function mergeImage(remote: StudioImage | undefined, fallback: StudioImage): StudioImage {
  const src = remote && typeof remote.src === "string" ? imageSrc(remote.src) : "";
  if (!src) return fallback;
  const alt = remote && typeof remote.alt === "string" && remote.alt.trim() ? remote.alt.trim() : fallback.alt;
  return { src, alt };
}

function mergeGroomer(remote: Partial<Groomer> | undefined): Groomer {
  const fallback = localStudioData.groomer;
  if (!remote || typeof remote !== "object") return fallback;
  const paragraphs = Array.isArray(remote.paragraphs)
    ? remote.paragraphs.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : [];
  return {
    name: typeof remote.name === "string" && remote.name.trim() ? remote.name.trim() : fallback.name,
    role: typeof remote.role === "string" && remote.role.trim() ? remote.role.trim() : fallback.role,
    isPlaceholder: typeof remote.isPlaceholder === "boolean" ? remote.isPlaceholder : fallback.isPlaceholder,
    paragraphs: paragraphs.length > 0 ? paragraphs : fallback.paragraphs,
    photo: mergeImage(remote.photo, fallback.photo),
  };
}

function mergePrices(remote: unknown): PriceSection[] {
  if (!Array.isArray(remote)) return localStudioData.prices;
  const sections = remote.flatMap((section): PriceSection[] => {
    if (!section || typeof section !== "object") return [];
    const value = section as Partial<PriceSection>;
    const heading = typeof value.heading === "string" ? value.heading.trim() : "";
    const groups = Array.isArray(value.groups)
      ? value.groups.flatMap((group): PriceGroup[] => {
          if (!group || typeof group !== "object" || typeof group.title !== "string") return [];
          const rows = Array.isArray(group.rows)
            ? group.rows.filter(
                (row): row is PriceRow =>
                  Boolean(row) &&
                  typeof row.label === "string" &&
                  row.label.trim().length > 0 &&
                  typeof row.amount === "string" &&
                  row.amount.trim().length > 0,
              )
            : [];
          return rows.length > 0 ? [{ title: group.title.trim(), rows }] : [];
        })
      : [];
    return groups.length > 0 ? [{ heading: heading || undefined, groups }] : [];
  });
  return sections.length > 0 ? sections : localStudioData.prices;
}

export function mergeStudio(remote: unknown): Studio {
  if (!remote || typeof remote !== "object") return localStudioData;
  const value = remote as Partial<Studio>;
  if (typeof value.name !== "string" || typeof value.email !== "string") return localStudioData;
  const images = value.images;
  return {
    ...localStudioData,
    ...value,
    prices: mergePrices(value.prices),
    testimonials:
      Array.isArray(value.testimonials) && value.testimonials.length > 0
        ? value.testimonials
        : localStudioData.testimonials,
    images: {
      hero: mergeImage(images?.hero, localStudioData.images.hero),
      calm: mergeImage(images?.calm, localStudioData.images.calm),
      rescue: mergeImage(images?.rescue, localStudioData.images.rescue),
      hands: mergeImage(images?.hands, localStudioData.images.hands),
    },
    groomer: mergeGroomer(value.groomer),
  };
}

export async function loadStudio(): Promise<Studio> {
  try {
    const response = await fetch(STUDIO_URL, { signal: AbortSignal.timeout(4000) });
    if (!response.ok) return localStudioData;
    return mergeStudio(await response.json());
  } catch {
    return localStudioData;
  }
}

export function safeWebUrl(value: string): string {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
  } catch {
    return "";
  }
  return "";
}

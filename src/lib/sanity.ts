import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { fallbackData } from '../data/fallback';
import type { PortfolioData } from './types';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID?.trim();
const dataset = import.meta.env.PUBLIC_SANITY_DATASET?.trim() || 'production';
const apiVersion =
  import.meta.env.PUBLIC_SANITY_API_VERSION?.trim() || '2025-02-19';

/** True bila project ID Sanity sudah diisi di .env. */
export const sanityEnabled = Boolean(projectId);

const client = sanityEnabled
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;

const builder = client ? createImageUrlBuilder(client) : null;

/** Ubah referensi gambar Sanity menjadi URL CDN. */
export function urlFor(source: unknown): string | undefined {
  if (!builder || !source) return undefined;
  try {
    return builder.image(source as never).width(1600).auto('format').url();
  } catch {
    return undefined;
  }
}

const QUERY = /* groq */ `{
  "settings": *[_type == "siteSettings"][0]{
    name, headline, roles, tagline, about, location, education,
    statusBadge, statusDetail, email,
    "photoUrl": photo.asset->url,
    "photoAlt": photo.alt,
    "cvUrl": cvFile.asset->url
  },
  "projects": *[_type == "project"] | order(order asc){
    "slug": slug.current,
    title, category, featured, order, yearLabel, statusLabel,
    summary, problem, role, process, result, technologies,
    link, linkLabel, accent,
    "cover": coverImage,
    "coverAlt": coverImage.alt
  },
  "skillGroups": *[_type == "skillGroup"] | order(order asc){
    title, description, skills, order
  },
  "certificates": *[_type == "certificate"] | order(order asc){
    title, issuer, yearLabel, description, order,
    "image": image,
    "imageAlt": image.alt,
    "gallery": gallery[]{ "image": @, alt, caption }
  },
  "timeline": *[_type == "timelineItem"] | order(order asc){
    period, title, description, order
  },
  "socials": *[_type == "socialLink"] | order(order asc){
    label, url, order
  }
}`;

type RawData = {
  settings?: Record<string, unknown> | null;
  projects?: Array<Record<string, unknown>> | null;
  skillGroups?: Array<Record<string, unknown>> | null;
  certificates?: Array<Record<string, unknown>> | null;
  timeline?: Array<Record<string, unknown>> | null;
  socials?: Array<Record<string, unknown>> | null;
};

function nonEmpty<T>(value: T[] | null | undefined): value is T[] {
  return Array.isArray(value) && value.length > 0;
}

/**
 * Ambil data portofolio.
 * - Tanpa PUBLIC_SANITY_PROJECT_ID: pakai data lokal lengkap.
 * - Dengan Sanity: ambil dari panel; bagian yang masih kosong di panel
 *   otomatis diisi data lokal, dan bila fetch gagal website tetap ter-build.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  if (!client) return fallbackData;

  try {
    const raw = await client.fetch<RawData>(QUERY);
    if (!raw) return fallbackData;

    const settings = raw.settings
      ? { ...fallbackData.settings, ...stripEmpty(raw.settings) }
      : fallbackData.settings;

    const projects = nonEmpty(raw.projects)
      ? raw.projects
          .filter((p) => p.slug && p.title)
          .map((p) => ({
            ...p,
            featured: Boolean(p.featured),
            order: Number(p.order ?? 99),
            technologies: Array.isArray(p.technologies) ? p.technologies : [],
            accent: typeof p.accent === 'string' && p.accent ? p.accent : '#4ade80',
            coverUrl: urlFor(p.cover),
          }))
      : fallbackData.projects;

    const certificates = nonEmpty(raw.certificates)
      ? raw.certificates.map((c) => ({
          ...c,
          order: Number(c.order ?? 99),
          imageUrl: urlFor(c.image),
          gallery: Array.isArray(c.gallery)
            ? (c.gallery as Array<Record<string, unknown>>)
                .map((item) => ({
                  url: urlFor(item.image),
                  alt: typeof item.alt === 'string' ? item.alt : undefined,
                  caption:
                    typeof item.caption === 'string' ? item.caption : undefined,
                }))
                .filter((item) => item.url)
            : [],
        }))
      : fallbackData.certificates;

    return {
      settings: settings as PortfolioData['settings'],
      projects: projects as PortfolioData['projects'],
      skillGroups: nonEmpty(raw.skillGroups)
        ? (raw.skillGroups as unknown as PortfolioData['skillGroups'])
        : fallbackData.skillGroups,
      certificates: certificates as PortfolioData['certificates'],
      timeline: nonEmpty(raw.timeline)
        ? (raw.timeline as unknown as PortfolioData['timeline'])
        : fallbackData.timeline,
      socials: nonEmpty(raw.socials)
        ? (raw.socials as unknown as PortfolioData['socials'])
        : fallbackData.socials,
    };
  } catch (error) {
    console.warn(
      '[sanity] Gagal mengambil data, memakai data lokal fallback.',
      error instanceof Error ? error.message : error,
    );
    return fallbackData;
  }
}

function stripEmpty(obj: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([, value]) =>
        value !== null &&
        value !== undefined &&
        value !== '' &&
        !(Array.isArray(value) && value.length === 0),
    ),
  );
}



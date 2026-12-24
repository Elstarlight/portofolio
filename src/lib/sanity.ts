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

/**
 * Ubah referensi gambar Sanity menjadi URL CDN seukuran konteksnya,
 * supaya thumbnail tidak memuat gambar raksasa.
 */
export function urlFor(
  source: unknown,
  width = 1600,
  quality = 80,
  options?: { height?: number; fit?: 'crop' },
): string | undefined {
  if (!builder || !source) return undefined;
  try {
    let image = builder.image(source as never).width(width);
    if (options?.height) image = image.height(options.height);
    if (options?.fit) image = image.fit(options.fit);
    return image.quality(quality).auto('format').url();
  } catch {
    return undefined;
  }
}

const QUERY = /* groq */ `{
  "settings": *[_type == "siteSettings"][0]{
    name, headline, roles, tagline, about, location, education,
    statusBadge, statusDetail, email, marqueeSpeed,
    headlineEn, rolesEn, taglineEn, aboutEn, locationEn, educationEn,
    statusBadgeEn, statusDetailEn,
    "photo": photo,
    "photoAlt": photo.alt,
    "cvUrl": cvFile.asset->url
  },
  "projects": *[_type == "project"] | order(order asc){
    "slug": slug.current,
    title, category, featured, order, yearLabel, statusLabel,
    summary, problem, role, process, result, technologies,
    link, linkLabel, accent,
    downloadLabel, downloadSizeLabel, downloadNote,
    "downloadUrl": downloadFile.asset->url,
    titleEn, yearLabelEn, statusLabelEn, summaryEn, problemEn, roleEn,
    processEn, resultEn, linkLabelEn, downloadLabelEn, downloadNoteEn,
    "cover": coverImage,
    "coverAlt": coverImage.alt,
    "gallery": gallery[]{
      "image": @, alt, caption,
      "rawUrl": asset->url, "mimeType": asset->mimeType
    }
  },
  "skillGroups": *[_type == "skillGroup"] | order(order asc){
    title, description, skills, order, titleEn, descriptionEn
  },
  "certificates": *[_type == "certificate"] | order(order asc){
    title, issuer, yearLabel, description, order,
    titleEn, issuerEn, descriptionEn,
    "image": image,
    "imageAlt": image.alt,
    "gallery": gallery[]{ "image": @, alt, caption, "rawUrl": asset->url, "mimeType": asset->mimeType }
  },
  "timeline": *[_type == "timelineItem"] | order(order asc){
    period, title, description, order, periodEn, titleEn, descriptionEn
  },
  "socials": *[_type == "socialLink"] | order(order asc){
    label, url, order
  }
}`;


/** Petakan galeri gambar; GIF memakai URL asli agar animasinya tidak mati. */
function mapGallery(items: unknown) {
  if (!Array.isArray(items)) return [];
  return (items as Array<Record<string, unknown>>)
    .map((item) => ({
      url:
        item.mimeType === 'image/gif' && typeof item.rawUrl === 'string'
          ? item.rawUrl
          : urlFor(item.image, 1600),
      thumbUrl: urlFor(item.image, 480, 72),
      alt: typeof item.alt === 'string' ? item.alt : undefined,
      caption: typeof item.caption === 'string' ? item.caption : undefined,
    }))
    .filter((item) => item.url);
}

/** Isi field *En yang masih kosong di panel dari data lokal Inggris. */
function withEnglishFallback<T extends Record<string, unknown>>(
  item: T,
  fallback: Record<string, unknown> | undefined,
): T {
  if (!fallback) return item;
  const merged = { ...item };
  for (const [key, value] of Object.entries(fallback)) {
    if (key.endsWith('En') && (merged[key] === null || merged[key] === undefined || merged[key] === '')) {
      merged[key] = value;
    }
  }
  return merged;
}


/**
 * Pasangkan dokumen panel dengan data lokal Inggris berdasarkan identitas
 * (judul), BUKAN nomor urut — dokumen baru yang menyisip di tengah tidak
 * akan menggeser pasangan dokumen lain.
 */
function normalizeTitle(value: unknown): string {
  return typeof value === 'string'
    ? value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
    : '';
}

const CERT_ALIASES: Array<[RegExp, string]> = [
  [/fullstack|full stack/, 'Sertifikat Fullstack Web Developer'],
  [/gametastic|game jam/, 'Sertifikat Game Jam Grafika Gametastic 2026'],
  [/kelas dicoding|dicoding course/, 'Sertifikat Kelas Dicoding'],
  [/itcc/, 'Sertifikat ITCC 2023'],
  [/codeavour/, 'Sertifikat Codeavour 5.0'],
  [/gecofest/, 'Juara 2 Gecofest Coding Adventure'],
];

function matchByTitle<T extends { title: string }>(
  list: T[],
  rawTitle: unknown,
  aliases?: Array<[RegExp, string]>,
): T | undefined {
  const wanted = normalizeTitle(rawTitle);
  if (!wanted) return undefined;
  const exact = list.find((item) => normalizeTitle(item.title) === wanted);
  if (exact) return exact;
  if (aliases) {
    for (const [pattern, title] of aliases) {
      if (pattern.test(wanted)) {
        const hit = list.find((item) => item.title === title);
        if (hit) return hit;
      }
    }
  }
  return list.find((item) => {
    const candidate = normalizeTitle(item.title);
    return candidate.includes(wanted) || wanted.includes(candidate);
  });
}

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
      ? {
          ...fallbackData.settings,
          ...stripEmpty(raw.settings),
          // Foto hero tampil besar (desktop ±432px, HP maks. 340px), jadi
          // sediakan varian 4:5 sampai 1600px agar tetap tajam di layar
          // DPR tinggi. Browser memilih sendiri lewat sizes, jadi HP tidak
          // ikut memuat varian terbesar. photoUrl persegi untuk og:image.
          ...(raw.settings.photo
            ? {
                photoUrl: urlFor(raw.settings.photo, 1200, 88),
                photoSrcSet: [480, 720, 960, 1280, 1600]
                  .map(
                    (w) =>
                      `${urlFor(raw.settings?.photo, w, 88, {
                        height: Math.round((w * 5) / 4),
                        fit: 'crop',
                      })} ${w}w`,
                  )
                  .join(', '),
              }
            : {}),
        }
      : fallbackData.settings;

    const projects = nonEmpty(raw.projects)
      ? raw.projects
          .filter((p) => p.slug && p.title)
          .map((p) => {
            const fallback = fallbackData.projects.find((f) => f.slug === p.slug);
            // Proyek KeuanganKu di panel lama masih memakai judul/deskripsi
            // generik. Selama judul panel belum diganti, pakai konten lokal
            // terbaru; setelah diedit di panel, konten panel yang menang.
            const staleKeuanganKu =
              p.slug === 'aplikasi-manajemen-keuangan' &&
              p.title === 'Aplikasi Manajemen Keuangan Pribadi' &&
              fallback;
            const base = staleKeuanganKu
              ? { ...(fallback as unknown as Record<string, unknown>), downloadUrl: p.downloadUrl }
              : withEnglishFallback(
                  p,
                  fallback as Record<string, unknown> | undefined,
                );
            const gallery = mapGallery(p.gallery);
            return {
              ...base,
              featured: staleKeuanganKu ? Boolean(fallback?.featured) : Boolean(p.featured),
              order: Number((staleKeuanganKu ? fallback?.order : p.order) ?? 99),
              technologies: Array.isArray(base.technologies) ? base.technologies : [],
              accent:
                typeof base.accent === 'string' && base.accent ? base.accent : '#4ade80',
              // Cover/galeri lokal dipakai bila panel belum mengunggah gambar.
              coverUrl: urlFor(p.cover, 1280, 86) || fallback?.coverUrl,
              coverLargeUrl: urlFor(p.cover, 1920, 86) || fallback?.coverLargeUrl,
              coverThumbUrl: urlFor(p.cover, 720, 82) || fallback?.coverThumbUrl,
              coverNavUrl: urlFor(p.cover, 320, 70) || fallback?.coverNavUrl,
              coverAlt:
                (typeof p.coverAlt === 'string' && p.coverAlt) || fallback?.coverAlt,
              gallery: gallery.length ? gallery : fallback?.gallery ?? [],
              downloadUrl:
                (typeof p.downloadUrl === 'string' && p.downloadUrl) ||
                fallback?.downloadUrl,
              downloadLabel:
                (typeof base.downloadLabel === 'string' && base.downloadLabel) ||
                fallback?.downloadLabel,
              downloadSizeLabel:
                (typeof base.downloadSizeLabel === 'string' && base.downloadSizeLabel) ||
                fallback?.downloadSizeLabel,
              downloadNote:
                (typeof base.downloadNote === 'string' && base.downloadNote) ||
                fallback?.downloadNote,
            };
          })
      : fallbackData.projects;

    const certificates = nonEmpty(raw.certificates)
      ? raw.certificates.map((c) => ({
          ...withEnglishFallback(
            c,
            matchByTitle(
              fallbackData.certificates,
              c.title,
              CERT_ALIASES,
            ) as Record<string, unknown> | undefined,
          ),
          order: Number(c.order ?? 99),
          imageUrl: urlFor(c.image, 640, 76),
          imageLargeUrl: urlFor(c.image, 1600),
          gallery: mapGallery(c.gallery),
        }))
      : fallbackData.certificates;

    return {
      settings: settings as PortfolioData['settings'],
      projects: projects as PortfolioData['projects'],
      skillGroups: nonEmpty(raw.skillGroups)
        ? (raw.skillGroups.map((g) =>
            withEnglishFallback(
              g,
              matchByTitle(fallbackData.skillGroups, g.title) as
                | Record<string, unknown>
                | undefined,
            ),
          ) as unknown as PortfolioData['skillGroups'])
        : fallbackData.skillGroups,
      certificates: certificates as PortfolioData['certificates'],
      timeline: nonEmpty(raw.timeline)
        ? (raw.timeline.map((t) =>
            withEnglishFallback(
              t,
              matchByTitle(fallbackData.timeline, t.title) as
                | Record<string, unknown>
                | undefined,
            ),
          ) as unknown as PortfolioData['timeline'])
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



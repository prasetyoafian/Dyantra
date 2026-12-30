// Konten terverifikasi dari backup WordPress (dyantra_db, 2026-12-30).
// Hanya materi berbahasa Indonesia yang nyata dimigrasi strukturnya.
// Layanan demo tema, testimoni demo, dan 22 post demo TIDAK dipublikasikan.

export type NavChild = { label: string; href: string; note?: string };

export type NavItem = { label: string; href: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Alat", href: "/alat" },
  {
    label: "Produk",
    href: "/produk",
    children: [
      {
        label: "ESG Platform",
        href: "/produk/esg-platform",
        note: "Target hosting menyusul persetujuan",
      },
    ],
  },
  { label: "Solusi", href: "/solusi" },
  { label: "Publikasi", href: "/publikasi" },
  { label: "Artikel", href: "/artikel" },
  {
    label: "Tentang",
    href: "/tentang",
    children: [
      { label: "Sejarah Dyantra", href: "/tentang/sejarah" },
      { label: "Tim Kami", href: "/tentang/tim" },
      { label: "Kontak", href: "/kontak" },
    ],
  },
];

export type PortfolioItem = { slug: string; title: string; kind: string };

export const PORTFOLIO: PortfolioItem[] = [
  { slug: "esg-strategy", title: "ESG Strategy", kind: "Portofolio" },
  {
    slug: "esg-pre-rating-and-gap-analysis",
    title: "ESG Pre-Rating & Gap Analysis",
    kind: "Portofolio",
  },
  {
    slug: "esg-rapid-assessment",
    title: "ESG Rapid Assessment",
    kind: "Portofolio",
  },
  {
    slug: "sustainability-roadmap",
    title: "Sustainability Roadmap",
    kind: "Portofolio",
  },
  {
    slug: "csr-strategis-terintegrasi-dengan-bisnis",
    title: "CSR Strategis Terintegrasi dengan Bisnis",
    kind: "Portofolio",
  },
  {
    slug: "penyusunan-sustainability-report",
    title: "Penyusunan Sustainability Report",
    kind: "Portofolio",
  },
  {
    slug: "human-rights-impact-assessment",
    title: "Human Rights Impact Assessment (HRIA)",
    kind: "Portofolio",
  },
  {
    slug: "pentingnya-esg-untuk-keberlangsungan-bisnis-masa-depan",
    title: "Pentingnya ESG Untuk Keberlangsungan Bisnis Masa Depan Anda",
    kind: "Artikel",
  },
  {
    slug: "kerugian-ekonomi-indonesia-akibat-perubahan-iklim",
    title: "Kerugian Ekonomi Indonesia akibat Perubahan Iklim",
    kind: "Artikel",
  },
  { slug: "sejarah-awal-mula-esg", title: "Sejarah awal mula ESG", kind: "Artikel" },
];

export type TeamMember = { slug: string; name: string };

export const TEAM: TeamMember[] = [
  { slug: "afian-dwi-prasetyo", name: "Afian Dwi Prasetyo" },
  { slug: "tulus-abadi", name: "Tulus Abadi" },
];

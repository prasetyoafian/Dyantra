import Link from "next/link";

export default function EsgPlatform() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>ESG Platform</h1>
        <p>
          Platform digital Dyantra untuk pengelolaan data dan penilaian ESG:
          emisi, kontrol, standar, SDG, dan pelaporan.
        </p>
        <div className="flag">
          Aplikasi ESG berjalan terpisah dari situs ini dan dijangkau lewat
          submenu ini. Target hosting dan aksesnya diumumkan setelah
          persetujuan.
        </div>
        <p>
          <Link href="/kontak" className="cta">
            Minta Akses
          </Link>
        </p>
      </div>
    </section>
  );
}

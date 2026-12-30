import Link from "next/link";
import { PORTFOLIO } from "@/data/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Tingkatkan reputasi bisnis melalui praktik berkelanjutan</h1>
          <p>
            Dyantra mendampingi perusahaan dalam strategi ESG, sustainability
            report, CSR, dan penilaian dampak — dari rapid assessment hingga
            peta jalan.
          </p>
          <p>
            <Link href="/kontak" className="cta">
              Hubungi Kami
            </Link>
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Portofolio terverifikasi</h2>
          <ul className="cards">
            {PORTFOLIO.filter((p) => p.kind === "Portofolio")
              .slice(0, 6)
              .map((p) => (
                <li key={p.slug}>
                  <Link href="/portofolio">
                    <span className="kind">{p.kind}</span>
                    <br />
                    {p.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}

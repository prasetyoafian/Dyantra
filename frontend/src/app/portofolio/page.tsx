import Link from "next/link";
import { PORTFOLIO } from "@/data/content";

export default function Portofolio() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Portofolio</h1>
        <p>
          Keterlibatan terverifikasi dari situs Dyantra sebelumnya. Rincian
          tiap studi kasus menyusul kurasi konten.
        </p>
        <ul className="cards">
          {PORTFOLIO.filter((p) => p.kind === "Portofolio").map((p) => (
            <li key={p.slug}>
              <Link href="/kontak">
                <span className="kind">{p.kind}</span>
                <br />
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

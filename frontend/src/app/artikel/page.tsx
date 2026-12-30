import Link from "next/link";
import { PORTFOLIO } from "@/data/content";

export default function Artikel() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Artikel</h1>
        <p>Artikel terverifikasi dari situs Dyantra sebelumnya.</p>
        <ul className="cards">
          {PORTFOLIO.filter((p) => p.kind === "Artikel").map((p) => (
            <li key={p.slug}>
              <Link href="/publikasi">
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

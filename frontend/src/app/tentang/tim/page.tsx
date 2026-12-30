import { TEAM } from "@/data/content";

export default function Tim() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Tim Kami</h1>
        <p>Profil terverifikasi dari situs Dyantra sebelumnya.</p>
        <ul className="cards">
          {TEAM.map((m) => (
            <li key={m.slug}>
              <span className="kind">Tim</span>
              <br />
              {m.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

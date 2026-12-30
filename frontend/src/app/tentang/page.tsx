import Link from "next/link";

export default function Tentang() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Tentang</h1>
        <ul className="cards">
          <li>
            <Link href="/tentang/sejarah">Sejarah Dyantra</Link>
          </li>
          <li>
            <Link href="/tentang/tim">Tim Kami</Link>
          </li>
          <li>
            <Link href="/kontak">Kontak</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

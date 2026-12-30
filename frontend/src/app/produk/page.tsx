import Link from "next/link";

export default function Produk() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Produk</h1>
        <p>Produk digital Dyantra.</p>
        <ul className="cards">
          <li>
            <Link href="/produk/esg-platform">
              <span className="kind">Produk</span>
              <br />
              ESG Platform
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

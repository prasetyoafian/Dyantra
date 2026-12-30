import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap cols">
        <div>
          <p className="brand">Dyantra</p>
          <p>Konsultansi keberlanjutan: ESG, sustainability report, CSR.</p>
        </div>
        <div>
          <p className="head">Navigasi</p>
          <ul>
            <li>
              <Link href="/solusi">Solusi</Link>
            </li>
            <li>
              <Link href="/portofolio">Portofolio</Link>
            </li>
            <li>
              <Link href="/publikasi">Publikasi</Link>
            </li>
            <li>
              <Link href="/kontak">Kontak</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="head">Produk</p>
          <ul>
            <li>
              <Link href="/produk/esg-platform">ESG Platform</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

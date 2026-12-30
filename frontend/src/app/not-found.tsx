"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Halaman tidak ditemukan</h1>
        <p>Alamat yang diminta tidak ada di situs Dyantra.</p>
        <p>
          <Link href="/" className="cta">
            Kembali ke Beranda
          </Link>
        </p>
      </div>
    </section>
  );
}

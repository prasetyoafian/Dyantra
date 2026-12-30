"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Terjadi gangguan</h1>
        <p>Maaf, halaman gagal dimuat. Silakan coba lagi.</p>
        {error.digest && <p className="flag">Kode: {error.digest}</p>}
        <p>
          <button type="button" className="cta" onClick={() => reset()}>
            Coba lagi
          </button>
        </p>
      </div>
    </section>
  );
}

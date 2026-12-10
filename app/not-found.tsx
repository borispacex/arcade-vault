import Link from "next/link";

export default function NotFound() {
  return (
    <div className="fade-in">
      <section className="av-hero" style={{ paddingBottom: 96 }}>
        <h1 className="flicker">404</h1>
        <div className="sub">PANTALLA NO ENCONTRADA</div>
        <p style={{ color: "var(--ink-dim)", margin: "24px 0 32px" }}>
          Esa dirección no existe en el vault.
        </p>
        <Link href="/" className="btn lg">
          VOLVER A LA BIBLIOTECA
        </Link>
      </section>
    </div>
  );
}

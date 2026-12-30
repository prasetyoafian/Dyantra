import Link from "next/link";
import { NAV } from "@/data/content";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="brand">
          Dyantra
        </Link>
        <nav aria-label="Navigasi utama">
          <ul className="menu">
            {NAV.map((item) => (
              <li key={item.href} className="menu-item">
                <Link href={item.href}>{item.label}</Link>
                {item.children && (
                  <ul className="submenu">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href}>
                          {child.label}
                          {child.note && (
                            <span className="note">{child.note}</span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/kontak" className="cta">
          Hubungi Kami
        </Link>
      </div>
    </header>
  );
}

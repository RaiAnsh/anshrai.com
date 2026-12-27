import Link from "next/link";
import { nav, site } from "../../data/profile";

export default function Header() {
  return (
    <header className="top">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap top-in">
        <Link className="top-name" href="/">{site.name}</Link>
        <nav aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.label}>
                {n.href.endsWith(".pdf") ? (
                  <a href={n.href} target="_blank" rel="noopener">
                    {n.label}<span className="sr"> (PDF, opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={n.href}>{n.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

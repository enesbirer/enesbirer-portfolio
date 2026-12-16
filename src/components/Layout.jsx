import { NavLink, Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/portfolioData';

export default function Layout({ children }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#icerik">
        İçeriğe geç
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link">
            <span className="brand-name">{SITE_CONFIG.brandName}</span>
          </Link>

          <nav className="site-nav" aria-label="Ana gezinme">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
            >
              Ana Sayfa
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
            >
              Projeler
            </NavLink>
            <a
              href={SITE_CONFIG.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link nav-link-external"
            >
              GitHub
              <span aria-hidden="true"> ↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="icerik" className="site-main">
        {children}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-copy">
            {SITE_CONFIG.brandName} · Amasya Üniversitesi Bilgisayar Mühendisliği
          </p>
          <div className="footer-links">
            <Link to="/" className="footer-link">
              Ana Sayfa
            </Link>
            <Link to="/projects" className="footer-link">
              Projeler
            </Link>
            <a
              href={SITE_CONFIG.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

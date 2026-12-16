import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CERTIFICATES,
  EVENTS_AND_DOCUMENTS,
  INITIAL_VISIBLE_CERTIFICATES,
  PROFILE_DATA,
  PROJECTS,
  SITE_CONFIG,
  SKILL_GROUPS,
} from '../data/portfolioData';

export default function HomePage() {
  const [showAllCertificates, setShowAllCertificates] = useState(false);

  useEffect(() => {
    document.title = SITE_CONFIG.seo.defaultTitle;
  }, []);

  const { phone, phoneHref, email, github, linkedin, huggingface } =
    SITE_CONFIG.contact;
  const hasPhone = Boolean(phone && phone.trim());
  const hasEmail = Boolean(email && email.trim());
  const hasGithub = Boolean(github && github.trim());
  const hasLinkedin = Boolean(linkedin && linkedin.trim());
  const hasHuggingFace = Boolean(huggingface && huggingface.trim());

  const visibleCertificates = showAllCertificates
    ? CERTIFICATES
    : CERTIFICATES.slice(0, INITIAL_VISIBLE_CERTIFICATES);
  const hasHiddenCertificates =
    CERTIFICATES.length > INITIAL_VISIBLE_CERTIFICATES;

  return (
    <div className="container page-content">
      {/* Kısa ve doğal tanıtım alanı */}
      <section className="hero-section" aria-labelledby="hero-heading">
        <p className="eyebrow">{SITE_CONFIG.availabilityNote}</p>
        <h1 id="hero-heading" className="hero-title">
          {SITE_CONFIG.brandName}
        </h1>
        <p className="hero-subtitle">{SITE_CONFIG.roleTitle}</p>
        <p className="hero-description">{PROFILE_DATA.intro}</p>

        <div className="hero-actions">
          <Link to="/projects" className="btn btn-primary">
            Projeleri İncele →
          </Link>
          {hasGithub && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              GitHub Profili ↗
            </a>
          )}
        </div>
      </section>

      {/* Hakkımda ve Eğitim */}
      <section className="section-block" aria-labelledby="about-heading">
        <div className="section-header">
          <h2 id="about-heading" className="section-title">
            Hakkımda ve Eğitim
          </h2>
        </div>

        <div className="two-col-layout">
          <div className="prose-stack">
            {PROFILE_DATA.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="body-text">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="info-panel" aria-label="Eğitim bilgisi">
            <span className="panel-kicker">Eğitim</span>
            <h3 className="panel-title">{PROFILE_DATA.education.university}</h3>
            <p className="panel-subtitle">{PROFILE_DATA.education.department}</p>
            <p className="panel-meta">{PROFILE_DATA.education.level}</p>
          </aside>
        </div>
      </section>

      {/* Yazılım Deneyimi */}
      <section className="section-block" aria-labelledby="experience-heading">
        <div className="section-header">
          <h2 id="experience-heading" className="section-title">
            Yazılım Deneyimi
          </h2>
        </div>

        {PROFILE_DATA.experience.map((exp) => (
          <article key={exp.organization} className="experience-card">
            <div className="experience-top">
              <div>
                <h3 className="experience-org">{exp.organization}</h3>
                <p className="experience-role">{exp.program}</p>
              </div>
            </div>

            <p className="body-text">{exp.summary}</p>

            <div className="experience-details">
              <div>
                <h4 className="detail-label">Çalışma Alanları</h4>
                <ul className="plain-list">
                  {exp.tracks.map((track) => (
                    <li key={track}>{track}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="detail-label">Geliştirilen Projeler</h4>
                <ul className="plain-list">
                  {exp.builtProjects.map((item) => (
                    <li key={item.name}>
                      {item.slug ? (
                        <Link
                          to={`/projects#${item.slug}`}
                          className="inline-link"
                        >
                          {item.name}
                        </Link>
                      ) : (
                        <span>{item.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Teknik Yetkinlikler */}
      <section className="section-block" aria-labelledby="skills-heading">
        <div className="section-header">
          <h2 id="skills-heading" className="section-title">
            Teknik Yetkinlikler
          </h2>
        </div>

        <div className="skills-table">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="skill-row">
              <h3 className="skill-category">{group.category}</h3>
              <ul className="tag-list" aria-label={group.category}>
                {group.items.map((item) => (
                  <li key={item} className="tech-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Sertifikalar */}
      <section className="section-block" aria-labelledby="certificates-heading">
        <div className="section-header section-header-row">
          <h2 id="certificates-heading" className="section-title">
            Sertifikalar
          </h2>
          <span className="section-count">
            {CERTIFICATES.length} tamamlanmış eğitim
          </span>
        </div>

        <ul id="certificates-list" className="certificates-list">
          {visibleCertificates.map((cert) => (
            <li key={cert.id} className="certificate-item">
              <span className="certificate-title">{cert.title}</span>
              <span className="certificate-issuer">{cert.issuer}</span>
            </li>
          ))}
        </ul>

        {hasHiddenCertificates && (
          <div className="certificates-toggle-wrap">
            <button
              type="button"
              className="certificates-toggle-btn"
              onClick={() => setShowAllCertificates((prev) => !prev)}
              aria-expanded={showAllCertificates}
              aria-controls="certificates-list"
            >
              {showAllCertificates
                ? 'Sertifika listesini daralt'
                : `Tüm sertifikaları gör (${CERTIFICATES.length})`}
            </button>
          </div>
        )}
      </section>

      {/* Belgeler ve Etkinlikler */}
      <section className="section-block" aria-labelledby="events-heading">
        <div className="section-header section-header-row">
          <h2 id="events-heading" className="section-title">
            Belgeler ve Etkinlikler
          </h2>
          <span className="section-count">Etkinlik katılım kayıtları</span>
        </div>

        <div className="events-list">
          {EVENTS_AND_DOCUMENTS.map((item) => (
            <article key={item.id} className="event-card">
              <div className="event-card-top">
                <div>
                  <h3 className="event-title">{item.title}</h3>
                  <p className="event-subtitle">
                    {item.type} · {item.organizer}
                  </p>
                </div>
                <span className="event-badge">
                  {item.documentUrl ? 'Katılım belgesi' : item.recordType}
                </span>
              </div>

              <p className="event-meta">
                {item.date} · {item.location}
              </p>

              <p className="body-text">{item.description}</p>

              {item.documentUrl && (
                <div className="event-actions">
                  <a
                    href={item.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Belgeyi Görüntüle ↗
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Projeler Yönlendirmesi ve İletişim */}
      <section className="section-block" aria-labelledby="contact-heading">
        <div className="projects-callout">
          <div>
            <h2 className="callout-title">Geliştirdiğim Projeler</h2>
            <p className="callout-text">
              Yapay zekâ, algoritmalar, web, backend ve mobil alanlarında
              geliştirdiğim {PROJECTS.length} projeyi teknik detayları ve
              README içerikleriyle birlikte inceleyebilirsiniz.
            </p>
          </div>
          <Link to="/projects" className="btn btn-primary">
            Tüm Projeleri Gör ({PROJECTS.length}) →
          </Link>
        </div>

        <div className="contact-block">
          <h2 id="contact-heading" className="section-title">
            İletişim
          </h2>
          <p className="body-text">
            2027 yaz dönemi yazılım geliştirme stajı fırsatları ve teknik
            görüşmeler için aşağıdaki kanallardan ulaşabilirsiniz.
          </p>

          <ul className="contact-links">
            {hasPhone && (
              <li>
                <a
                  href={phoneHref || `tel:${phone.replace(/\s+/g, '')}`}
                  className="contact-link"
                >
                  <span className="contact-label">Telefon</span>
                  <span className="contact-value">{phone.trim()}</span>
                </a>
              </li>
            )}

            {hasEmail && (
              <li>
                <a href={`mailto:${email.trim()}`} className="contact-link">
                  <span className="contact-label">E-posta</span>
                  <span className="contact-value">{email.trim()}</span>
                </a>
              </li>
            )}

            {hasGithub && (
              <li>
                <a
                  href={github.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">github.com/enesbirer ↗</span>
                </a>
              </li>
            )}

            {hasLinkedin && (
              <li>
                <a
                  href={linkedin.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">Enes Birer ↗</span>
                </a>
              </li>
            )}

            {hasHuggingFace && (
              <li>
                <a
                  href={huggingface.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-label">Hugging Face</span>
                  <span className="contact-value">huggingface.co/eneser ↗</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </section>
    </div>
  );
}

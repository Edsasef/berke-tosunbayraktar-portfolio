import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA, type Locale } from './data/portfolio';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  CheckIcon,
  CopyIcon,
  ExternalIcon,
} from './components/Icons';

type ProjectViewMode = 'preview' | 'architecture';

export default function App() {
  const [locale, setLocale] = useState<Locale>('tr');
  const [projectView, setProjectView] = useState<ProjectViewMode>('preview');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title =
      locale === 'tr'
        ? 'Berke Tosunbayraktar — Portföy'
        : 'Berke Tosunbayraktar — Portfolio';
  }, [locale]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
    } catch {
      const input = document.createElement('textarea');
      input.value = PORTFOLIO_DATA.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedEmail(true);
    showToast(
      locale === 'tr'
        ? `E-posta kopyalandı: ${PORTFOLIO_DATA.email}`
        : `Email copied: ${PORTFOLIO_DATA.email}`,
    );
    window.setTimeout(() => setCopiedEmail(false), 2400);
  };

  const cvButtonLabel = PORTFOLIO_DATA.cvReady
    ? locale === 'tr'
      ? 'CV İndir'
      : 'Download CV'
    : locale === 'tr'
      ? 'CV İste'
      : 'Request CV';

  const handleCvAction = () => {
    if (PORTFOLIO_DATA.cvReady) {
      const a = document.createElement('a');
      a.href = PORTFOLIO_DATA.cvPath;
      a.download = PORTFOLIO_DATA.cvFileName;
      a.click();
      return;
    }
    const subject = encodeURIComponent(
      locale === 'tr' ? 'CV Talebi — Berke Tosunbayraktar' : 'CV Request — Berke Tosunbayraktar',
    );
    window.location.href = `mailto:${PORTFOLIO_DATA.email}?subject=${subject}`;
    showToast(
      locale === 'tr'
        ? `Güncel CV için ${PORTFOLIO_DATA.email} adresine e-posta penceresi açıldı.`
        : `Opened email draft to ${PORTFOLIO_DATA.email} to request the latest CV.`,
    );
  };

  const handleProfileSlot = (label: string, url: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    showToast(
      locale === 'tr'
        ? `${label} profil bağlantısı yakında eklenecek.`
        : `${label} profile link will be added soon.`,
    );
  };

  const primaryEdu = PORTFOLIO_DATA.educationList[0];

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-name">{PORTFOLIO_DATA.fullName}</span>
          </a>

          <nav className="header-nav" aria-label={locale === 'tr' ? 'Ana gezinme' : 'Primary navigation'}>
            <a href="#projeler">{locale === 'tr' ? 'Projeler' : 'Projects'}</a>
            <a href="#egitim">{locale === 'tr' ? 'Eğitim' : 'Education'}</a>
            <a href="#iletisim">{locale === 'tr' ? 'İletişim' : 'Contact'}</a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={() => setLocale((prev) => (prev === 'tr' ? 'en' : 'tr'))}
              aria-label={locale === 'tr' ? 'Switch language to English' : 'Dili Türkçe yap'}
            >
              <span data-active={locale === 'tr'}>TR</span>
              <span className="lang-sep" aria-hidden="true">
                /
              </span>
              <span data-active={locale === 'en'}>EN</span>
            </button>

            <button type="button" className="header-cv-btn" onClick={handleCvAction}>
              <span>{cvButtonLabel}</span>
              <ArrowDownIcon width={13} height={13} />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* =======================================================
            FIRST VIEWPORT: ARCHITECTURAL PORTRAIT & IDENTITY PLATE
            ======================================================= */}
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="container hero-grid">
            <div className="hero-identity">
              <div className="hero-title-block">
                <h1 id="hero-heading" className="hero-heading">
                  {PORTFOLIO_DATA.fullName}
                </h1>
                <p className="hero-role">{PORTFOLIO_DATA.roleTitle[locale]}</p>
              </div>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-obsidian hero-primary-action"
                  data-copied={copiedEmail}
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? <CheckIcon /> : <CopyIcon />}
                  <span>
                    {copiedEmail
                      ? locale === 'tr'
                        ? 'E-posta Kopyalandı'
                        : 'Email Copied'
                      : PORTFOLIO_DATA.email}
                  </span>
                </button>

                <button type="button" className="btn-outline" onClick={handleCvAction}>
                  <span>{cvButtonLabel}</span>
                  <ArrowDownIcon width={14} height={14} />
                </button>

                <a href="#projeler" className="btn-text-link">
                  <span>{locale === 'tr' ? 'Projeleri İncele' : 'View Projects'}</span>
                  <ArrowRightIcon width={14} height={14} />
                </a>
              </div>

              <div className="hero-live-rail" aria-label={locale === 'tr' ? 'Canlı proje bağlantıları' : 'Live project links'}>
                {PORTFOLIO_DATA.projects.map((project) => (
                  <a
                    key={project.id}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-rail-item"
                  >
                    <span className="live-rail-head">
                      <span className="live-rail-title">{project.title}</span>
                      <ExternalIcon width={12} height={12} className="live-rail-icon" />
                    </span>
                    <span className="live-rail-domain">{project.domain}</span>
                  </a>
                ))}
              </div>
            </div>

            <figure className="portrait-frame">
              <div className="portrait-mat">
                <img
                  src={PORTFOLIO_DATA.portraitPath}
                  alt={PORTFOLIO_DATA.portraitAlt[locale]}
                  className="portrait-img"
                  width={768}
                  height={1024}
                  decoding="sync"
                />
              </div>
              <figcaption className="portrait-caption">
                <span>{PORTFOLIO_DATA.fullName}</span>
                <span>{primaryEdu.detail[locale]}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* =======================================================
            EXHIBITED LIVE PROJECTS ON OBSIDIAN GALLERY PLINTH
            ======================================================= */}
        <section
          className="projects-plinth"
          id="projeler"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <div className="projects-header">
              <div className="projects-header-text">
                <h2 id="projects-heading" className="plinth-heading">
                  {locale === 'tr' ? 'Projeler' : 'Projects'}
                </h2>
                <p className="plinth-sub">
                  {locale === 'tr'
                    ? 'Seçili web ve tam yığın projeler — canlı siteleri veya kaynak deposunu doğrudan açabilir, mimari notlara geçebilirsin.'
                    : 'Selected web and full-stack projects — open live deployments or source repositories directly, or switch to architectural notes.'}
                </p>
              </div>

              <div
                className="view-switcher"
                role="group"
                aria-label={locale === 'tr' ? 'Proje görünüm modu' : 'Project inspection mode'}
              >
                <button
                  type="button"
                  className="view-switch-btn"
                  aria-pressed={projectView === 'preview'}
                  onClick={() => setProjectView('preview')}
                >
                  {locale === 'tr' ? 'Canlı Önizleme' : 'Live Preview'}
                </button>
                <button
                  type="button"
                  className="view-switch-btn"
                  aria-pressed={projectView === 'architecture'}
                  onClick={() => setProjectView('architecture')}
                >
                  {locale === 'tr' ? 'Mimari Notlar' : 'Architecture'}
                </button>
              </div>
            </div>

            <div className="project-plates">
              {PORTFOLIO_DATA.projects.map((project, index) => (
                <article
                  key={project.id}
                  className="project-plate"
                  data-reverse={index % 2 === 1}
                >
                  <div className="plate-visual-col">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="plate-browser-frame"
                      aria-label={`${project.title} — ${project.domain}`}
                    >
                      <div className="plate-chrome-bar">
                        <span
                          className="plate-accent-dot"
                          style={{ backgroundColor: project.accentHex }}
                          aria-hidden="true"
                        />
                        <span className="plate-url-text">{project.domain}</span>
                        <ExternalIcon width={13} height={13} className="plate-open-icon" />
                      </div>
                      <div className="plate-image-wrap">
                        <img
                          src={project.previewImage}
                          alt={project.previewAlt[locale]}
                          className="plate-screenshot"
                          width={1280}
                          height={800}
                          decoding="sync"
                        />
                      </div>
                    </a>
                  </div>

                  <div className="plate-info-col">
                    <h3 className="plate-title">
                      <a href={project.url} target="_blank" rel="noopener noreferrer">
                        {project.title}
                      </a>
                    </h3>

                    <div className="plate-meta-row">
                      <span className="plate-category">{project.category[locale]}</span>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="plate-domain-link"
                      >
                        {project.domain}
                        <ExternalIcon width={12} height={12} />
                      </a>
                    </div>

                    <p className="plate-summary">{project.summary[locale]}</p>

                    <div className="plate-detail-body" key={projectView}>
                      {projectView === 'preview' ? (
                        <ul className="plate-highlights">
                          {project.highlights.map((item) => (
                            <li key={item.tr}>{item[locale]}</li>
                          ))}
                        </ul>
                      ) : (
                        <div className="plate-arch-box">
                          <h4>
                            {locale === 'tr' ? 'Arayüz & Yapı Yaklaşımı' : 'Interface & Architecture'}
                          </h4>
                          <p>{project.architectureNote[locale]}</p>
                        </div>
                      )}
                    </div>

                    <div className="plate-stack-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="plate-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="plate-actions">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-copper"
                      >
                        <span>{project.ctaLabel[locale]}</span>
                        <ExternalIcon width={14} height={14} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =======================================================
            EDUCATION & CORE CAPABILITIES ON WARM LIMESTONE
            ======================================================= */}
        <section
          className="about-section"
          id="egitim"
          aria-labelledby="about-heading"
        >
          <div className="container about-grid">
            <div className="about-education">
              <h2 id="about-heading" className="section-heading">
                {locale === 'tr' ? 'Eğitim' : 'Education'}
              </h2>

              <dl className="education-ledger">
                {PORTFOLIO_DATA.educationList.map((edu) => (
                  <div key={edu.id} className="ledger-row">
                    <dt>{edu.level[locale]}</dt>
                    <dd className="ledger-school">{edu.school}</dd>
                    <dd className="ledger-detail">{edu.detail[locale]}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="about-skills">
              <h3 className="skills-heading">
                {locale === 'tr' ? 'Teknik Odak Alanları' : 'Technical Focus'}
              </h3>
              <div className="skills-columns">
                {PORTFOLIO_DATA.skillGroups.map((group) => (
                  <div key={group.title.tr} className="skill-group">
                    <h4>{group.title[locale]}</h4>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item.tr}>{item[locale]}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            DIRECT CONTACT & CV HANDOFF
            ======================================================= */}
        <section
          className="contact-section"
          id="iletisim"
          aria-labelledby="contact-heading"
        >
          <div className="container">
            <div className="contact-board">
              <div className="contact-main">
                <h2 id="contact-heading" className="section-heading">
                  {locale === 'tr' ? 'İletişim' : 'Contact'}
                </h2>
                <p className="contact-lead">
                  {locale === 'tr'
                    ? 'Projeler, iş birliği veya frontend fırsatları için doğrudan e-posta üzerinden ulaşabilirsin.'
                    : 'Reach out directly by email for projects, collaborations, or frontend opportunities.'}
                </p>

                <p className="contact-email">{PORTFOLIO_DATA.email}</p>

                <div className="contact-actions">
                  <button
                    type="button"
                    className="btn-obsidian"
                    data-copied={copiedEmail}
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? <CheckIcon /> : <CopyIcon />}
                    <span>
                      {copiedEmail
                        ? locale === 'tr'
                          ? 'E-posta Kopyalandı'
                          : 'Email Copied'
                        : locale === 'tr'
                          ? 'E-postayı Kopyala'
                          : 'Copy Email'}
                    </span>
                  </button>

                  <a
                    href={`mailto:${PORTFOLIO_DATA.email}?subject=${encodeURIComponent(
                      locale === 'tr'
                        ? 'Portföy İletişim — Berke Tosunbayraktar'
                        : 'Portfolio Contact — Berke Tosunbayraktar',
                    )}`}
                    className="btn-outline"
                  >
                    <span>{locale === 'tr' ? 'E-posta Gönder' : 'Send Email'}</span>
                    <ArrowRightIcon width={14} height={14} />
                  </a>

                  <button type="button" className="btn-copper" onClick={handleCvAction}>
                    <span>{cvButtonLabel}</span>
                    <ArrowDownIcon width={14} height={14} />
                  </button>
                </div>
              </div>

              <aside
                className="contact-slots"
                aria-label={locale === 'tr' ? 'Profil bağlantıları' : 'Profile links'}
              >
                <h3>{locale === 'tr' ? 'Bağlantılar' : 'Links'}</h3>
                <div className="slot-stack">
                  <button
                    type="button"
                    className="slot-btn"
                    onClick={() => handleProfileSlot('GitHub', PORTFOLIO_DATA.githubUrl)}
                  >
                    <span>GitHub</span>
                    <span className="slot-note">
                      {PORTFOLIO_DATA.githubUrl
                        ? locale === 'tr'
                          ? 'Aç'
                          : 'Open'
                        : locale === 'tr'
                          ? 'Hazır alan'
                          : 'Ready slot'}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="slot-btn"
                    onClick={() => handleProfileSlot('LinkedIn', PORTFOLIO_DATA.linkedinUrl)}
                  >
                    <span>LinkedIn</span>
                    <span className="slot-note">
                      {PORTFOLIO_DATA.linkedinUrl
                        ? locale === 'tr'
                          ? 'Aç'
                          : 'Open'
                        : locale === 'tr'
                          ? 'Hazır alan'
                          : 'Ready slot'}
                    </span>
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <strong className="footer-brand">{PORTFOLIO_DATA.fullName}</strong>
            <span className="footer-email">{PORTFOLIO_DATA.email}</span>
          </div>

          <div className="footer-links">
            {PORTFOLIO_DATA.projects.map((p) => (
              <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer">
                {p.title}
              </a>
            ))}
            <a href="#top" className="footer-top">
              <span>{locale === 'tr' ? 'Yukarı' : 'Top'}</span>
              <ArrowUpIcon width={12} height={12} />
            </a>
          </div>
        </div>
      </footer>

      {toastMessage && (
        <div className="status-toast" role="status" aria-live="polite">
          <CheckIcon />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

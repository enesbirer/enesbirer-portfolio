import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { fetchGitHubReadme, resolveMarkdownUrl } from '../utils/githubReadme';

export default function ReadmeModal({ project, onClose }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [markdown, setMarkdown] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const isHuggingFace =
    project?.repoMeta?.provider?.startsWith('huggingface') ?? false;
  const sourcePlatformLabel = isHuggingFace ? 'Hugging Face' : 'GitHub';

  const loadReadme = useCallback(
    async (signal) => {
      if (!project) return;
      setStatus('loading');
      setErrorMessage('');

      try {
        const content = await fetchGitHubReadme(project.repoMeta, signal);
        setMarkdown(content);
        setStatus('success');
      } catch (err) {
        if (err.name === 'AbortError' && signal?.aborted) return;
        setErrorMessage(
          `README dosyası şu anda ${sourcePlatformLabel} üzerinden yüklenemedi. Ağ bağlantınızı kontrol edebilir veya dosyayı doğrudan ${sourcePlatformLabel} üzerinde açabilirsiniz.`
        );
        setStatus('error');
      }
    },
    [project, sourcePlatformLabel]
  );

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const controller = new AbortController();
    loadReadme(controller.signal);

    // Odağı modal kapatma düğmesine taşı
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      controller.abort();
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, loadReadme, onClose]);

  const markdownComponents = useMemo(() => {
    if (!project) return {};

    return {
      a: ({ href, children, ...props }) => {
        const safeHref = resolveMarkdownUrl(href, project.repoMeta, false);
        if (!safeHref) {
          return <span>{children}</span>;
        }
        const isAnchor = safeHref.startsWith('#');
        return (
          <a
            href={safeHref}
            target={isAnchor ? undefined : '_blank'}
            rel={isAnchor ? undefined : 'noopener noreferrer'}
            {...props}
          >
            {children}
          </a>
        );
      },
      img: ({ src, alt, ...props }) => {
        const safeSrc = resolveMarkdownUrl(src, project.repoMeta, true);
        if (!safeSrc) return null;
        return (
          <img
            src={safeSrc}
            alt={alt || `${project.title} ekran görüntüsü`}
            loading="lazy"
            {...props}
          />
        );
      },
      table: ({ children, ...props }) => (
        <div className="markdown-table-wrap">
          <table {...props}>{children}</table>
        </div>
      ),
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="readme-modal-title"
      >
        <header className="modal-header">
          <div className="modal-heading-group">
            <span className="modal-kicker">{sourcePlatformLabel} README</span>
            <h2 id="readme-modal-title" className="modal-title">
              {project.title}
            </h2>
          </div>

          <div className="modal-header-actions">
            <a
              href={project.readmeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              {sourcePlatformLabel}’da Aç ↗
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="README penceresini kapat"
            >
              Kapat
            </button>
          </div>
        </header>

        <div className="modal-body" aria-busy={status === 'loading'}>
          {status === 'loading' && (
            <div className="readme-state" role="status">
              <p className="state-title">README içeriği yükleniyor...</p>
              <p className="state-description">
                {project.repoMeta.owner}/{project.repoMeta.repo} deposundan
                Markdown dosyası alınıyor.
              </p>
            </div>
          )}

          {status === 'error' && (
            <div className="readme-state readme-state-error" role="alert">
              <p className="state-title">README içeriği yüklenemedi</p>
              <p className="state-description">{errorMessage}</p>
              <div className="state-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => loadReadme()}
                >
                  Tekrar Dene
                </button>
                <a
                  href={project.readmeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  {sourcePlatformLabel}’daki README Dosyasını Aç ↗
                </a>
              </div>
            </div>
          )}

          {status === 'success' && (
            <article className="markdown-body">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
                urlTransform={(url) => url}
              >
                {markdown}
              </ReactMarkdown>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}

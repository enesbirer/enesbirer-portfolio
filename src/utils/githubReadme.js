const readmeCache = new Map();
const REQUEST_TIMEOUT_MS = 10000;

function stripFrontmatter(markdown) {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '');
}

async function fetchTextWithTimeout(url, headers, externalSignal) {
  const timeoutController = new AbortController();
  const timer = setTimeout(() => timeoutController.abort(), REQUEST_TIMEOUT_MS);

  const onExternalAbort = () => timeoutController.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      clearTimeout(timer);
      throw new DOMException('Aborted', 'AbortError');
    }
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  try {
    const response = await fetch(url, {
      signal: timeoutController.signal,
      headers,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.text();
  } finally {
    clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

function buildCandidateRequests(repoMeta) {
  const {
    provider = 'github',
    owner,
    repo,
    branch = 'main',
    readmePath = 'README.md',
    fallbackRawUrl,
  } = repoMeta;

  if (provider === 'huggingface-space') {
    const candidates = [
      {
        url: `https://huggingface.co/spaces/${owner}/${repo}/raw/${branch}/${readmePath}`,
      },
    ];
    if (fallbackRawUrl) {
      candidates.push({ url: fallbackRawUrl });
    }
    return candidates;
  }

  if (provider === 'huggingface-model') {
    return [
      {
        url: `https://huggingface.co/${owner}/${repo}/raw/${branch}/${readmePath}`,
      },
    ];
  }

  return [
    {
      url: `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${readmePath}`,
    },
    {
      url: `https://api.github.com/repos/${owner}/${repo}/readme`,
      headers: { Accept: 'application/vnd.github.raw+json' },
    },
  ];
}

/**
 * GitHub veya Hugging Face deposundan README içeriğini dinamik olarak getirir.
 * Zaman aşımı durumunda her aday URL için bir kez otomatik tekrar dener.
 */
export async function fetchGitHubReadme(repoMeta, signal) {
  const {
    provider = 'github',
    owner,
    repo,
    branch = 'main',
    readmePath = 'README.md',
  } = repoMeta;
  const cacheKey = `${provider}:${owner}/${repo}@${branch}/${readmePath}`;

  if (readmeCache.has(cacheKey)) {
    return readmeCache.get(cacheKey);
  }

  const candidates = buildCandidateRequests(repoMeta);
  let lastError = null;

  for (const candidate of candidates) {
    // Her aday kaynak için 1 tekrar deneme hakkı (soğuk bağlantı zaman aşımlarına karşı)
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const rawText = await fetchTextWithTimeout(
          candidate.url,
          candidate.headers,
          signal
        );
        const cleaned = stripFrontmatter(rawText).trim();
        if (!cleaned) {
          lastError = new Error('README içeriği boş döndü.');
          break;
        }
        readmeCache.set(cacheKey, cleaned);
        return cleaned;
      } catch (err) {
        if (err.name === 'AbortError' && signal?.aborted) {
          throw err;
        }
        lastError = err;
      }
    }
  }

  throw lastError || new Error('README yüklenemedi.');
}

/**
 * README içindeki göreli görsel ve dosya bağlantılarını ilgili depoya çözümler.
 * Güvenli olmayan protokolleri (ör. javascript:, data:) engeller.
 */
export function resolveMarkdownUrl(uri, repoMeta, isImage = false) {
  if (!uri) return '';
  const trimmed = uri.trim();

  if (trimmed.startsWith('#')) {
    return trimmed;
  }

  if (/^(https?:|mailto:)/i.test(trimmed)) {
    return trimmed;
  }

  // javascript:, data:, vbscript: gibi protokolleri engelle
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
    return '';
  }

  if (!repoMeta) return trimmed;

  const { provider = 'github', owner, repo, branch = 'main' } = repoMeta;
  const normalizedPath = trimmed.replace(/^\.?\//, '');

  if (provider === 'huggingface-space') {
    const mode = isImage ? 'resolve' : 'blob';
    return `https://huggingface.co/spaces/${owner}/${repo}/${mode}/${branch}/${normalizedPath}`;
  }

  if (provider === 'huggingface-model') {
    const mode = isImage ? 'resolve' : 'blob';
    return `https://huggingface.co/${owner}/${repo}/${mode}/${branch}/${normalizedPath}`;
  }

  if (isImage) {
    return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${normalizedPath}`;
  }

  return `https://github.com/${owner}/${repo}/blob/${branch}/${normalizedPath}`;
}

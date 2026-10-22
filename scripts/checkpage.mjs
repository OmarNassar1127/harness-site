// Renders the free CLAUDE.md check page, /check/ (EN) and /nl/check/ (NL), from content/check-*.mjs. Called by scripts/pages.mjs.

const esc = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderCheck(t, other, { SITE, EMAIL, LINKEDIN_URL }) {
  const url = SITE + t.path;
  const otherUrl = SITE + other.path;
  const og = `${SITE}/og-check-${t.lang}.png`;
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(t.mail.subject)}&body=${encodeURIComponent(t.mail.body)}`;
  const cta = (extra = "") => `<a class="btn btn-primary${extra}" href="${esc(mailto)}">${esc(t.cta)}</a>`;
  const copyButton = `<button type="button" class="btn btn-quiet" data-copy="${EMAIL}" data-copied="${esc(t.copied)}"><span>${esc(t.copy)}</span></button>`;
  const [line1, lead, em] = t.hero.title;

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": `${SITE}/#omar`, name: "Omar Nassar", jobTitle: "AI engineer", email: `mailto:${EMAIL}`, sameAs: [LINKEDIN_URL] },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: t.meta.title.split(" | ")[0].split(":")[0],
        serviceType: "CLAUDE.md review",
        description: t.meta.description,
        provider: { "@id": `${SITE}/#omar` },
        areaServed: "Worldwide",
        inLanguage: t.lang,
        url,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", url, availability: "https://schema.org/InStock" },
      },
      { "@type": "WebPage", "@id": `${url}#page`, url, name: t.meta.title, description: t.meta.description, inLanguage: t.lang, about: { "@id": `${url}#service` }, primaryImageOfPage: og },
    ],
  };

  const head = `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.meta.title)}</title>
<meta name="description" content="${esc(t.meta.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="${t.lang}" href="${url}">
<link rel="alternate" hreflang="${other.lang}" href="${otherUrl}">
<link rel="alternate" hreflang="x-default" href="${SITE}/check/">
<meta name="theme-color" content="#f4f4f2">
<meta name="color-scheme" content="light">
<meta name="author" content="Omar Nassar">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/newsreader-500.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Omar Nassar">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t.meta.title)}">
<meta property="og:description" content="${esc(t.meta.description)}">
<meta property="og:image" content="${og}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.meta.ogAlt)}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${other.locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.meta.title)}">
<meta name="twitter:description" content="${esc(t.meta.description)}">
<meta name="twitter:image" content="${og}">
<meta name="twitter:image:alt" content="${esc(t.meta.ogAlt)}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`;

  const fixes = t.get.items
    .map((item, i) => `<li class="ck-fix"><span class="ck-n" aria-hidden="true">${i + 1}</span><div><p class="ck-fix-title">${esc(item.title)}</p><p class="ck-fix-line">${esc(item.line)}</p></div></li>`)
    .join("");
  const steps = t.how.steps
    .map((step, i) => `<li class="ck-step"><span class="ck-step-n" aria-hidden="true">${i + 1}</span><p class="ck-step-title">${esc(step.title)}</p><p class="ck-step-line">${esc(step.line)}</p></li>`)
    .join("");
  const mailLines = t.book.lines.map((line) => `<p class="ck-mail-line"><span>${esc(line)}</span><i class="sk"></i></p>`).join("");

  const body = `<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="nav-wrap">
<nav class="nav" aria-label="${esc(t.nav.main)}">
<a class="wordmark" translate="no" href="${t.home}" aria-label="${esc(t.nav.home)}">Omar Nassar</a>
<div class="nav-end">
<a class="lang" href="${other.path}" hreflang="${other.lang}" lang="${other.lang}" aria-label="${esc(t.nav.switchLabel)} (${esc(t.nav.switchShort)})">${esc(t.nav.switchShort)}</a>
<a class="btn btn-primary btn-small" href="${esc(mailto)}">${esc(t.navCta)}</a>
</div>
</nav>
</header>
<main id="main" class="ck">
<section class="ck-hero" aria-labelledby="ck-title">
<h1 id="ck-title" class="display-1"><span class="line">${esc(line1)}</span> <span class="line">${esc(lead)} <em>${esc(em)}</em></span></h1>
<p class="sub">${esc(t.hero.sub)}</p>
<div class="actions">${cta()}${copyButton}</div>
</section>

<section class="ck-sec" aria-labelledby="ck-get">
<h2 id="ck-get" class="ck-h2">${esc(t.get.title)}</h2>
<div class="ck-reply"><p class="ck-reply-bar"><span>${esc(t.get.label)}</span><span>48h</span></p><ol class="ck-fixes">${fixes}</ol></div>
</section>

<section class="ck-sec" aria-labelledby="ck-how">
<h2 id="ck-how" class="ck-h2">${esc(t.how.title)}</h2>
<ol class="ck-steps">${steps}</ol>
</section>

<section class="ck-sec ck-book" aria-labelledby="ck-book">
<h2 id="ck-book" class="display-2">${esc(t.book.title)}</h2>
<a class="ck-mail" href="${esc(mailto)}" aria-label="${esc(t.cta)}"><p class="ck-mail-row"><span>${esc(t.book.to)}</span>${esc(EMAIL)}</p><p class="ck-mail-row"><span>${esc(t.book.subjectLabel)}</span>${esc(t.mail.subject)}</p><div class="ck-mail-body">${mailLines}</div></a>
<div class="actions">${cta(" btn-big")}${copyButton}</div>
<p class="ck-safe">${esc(t.book.safe)}</p>
<p class="xline"><a href="${t.home}">${esc(t.book.more)}</a></p>
</section>
</main>
<footer class="footer">
<div class="footer-row">
<p>${esc(t.footer.line)}</p>
<p class="footer-links"><a href="${esc(mailto)}">${esc(t.footer.emailMe)}</a><a href="${LINKEDIN_URL}" rel="me noopener">LinkedIn</a><a href="${t.home}">${esc(t.footer.home)}</a><a href="${other.path}" hreflang="${other.lang}" lang="${other.lang}">${esc(t.nav.switchLabel)}</a></p>
</div>
</footer>
<div class="sr-only" aria-live="polite" data-copy-status></div>
<script type="module" src="/src/check.ts"></script>`;

  return `<!doctype html>
<html lang="${t.lang}">
<head>
${head}
</head>
<body>
${body}
</body>
</html>
`;
}

const BRAND = {
  name: "SOPHERVA",
  product: "SOPHERVA Intelligence",
  descriptor: "GLOBAL ECONOMIC INTELLIGENCE",
  tagline: "Knowledge Beyond Numbers."
};

const photos = {
  hero: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1600&q=75",
  study: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=75",
  library: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=75",
  discussion: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=75",
  team: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=75",
  city: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=75",
  writing: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=75"
};

const ventures = [
  {
    slug: "campus-briefing", category: "Macro", number: "01",
    title: "Macro Lens", short: "Read the forces behind the economic headlines.",
    image: photos.city, imageAlt: "Global city skyline at dusk",
    intro: "A proposed research format for placing growth, inflation, employment and policy developments in a wider global context.",
    body: "Macro Lens is a concept for connecting economic indicators to the conditions and decisions around them. It emphasizes context, source transparency and careful interpretation rather than isolated numbers.",
    format: ["Context around key economic indicators", "Clear sourcing and definitions", "Questions that surface uncertainty"],
    pillar: "academy"
  },
  {
    slug: "ideas-in-practice", category: "Markets", number: "02",
    title: "Market Context", short: "Understand market movements within the wider economy.",
    image: photos.study, imageAlt: "A computer displaying analytical charts on a desk",
    intro: "A concept for bringing market developments into conversation with economic fundamentals, policy and global events.",
    body: "Market Context is designed as a research lens, not a trading signal. It would help readers examine how different forces may relate while keeping interpretation, assumptions and sources visible.",
    format: ["Economic context for market themes", "Traceable sources and assumptions", "A clear distinction between data and interpretation"],
    pillar: "economics"
  },
  {
    slug: "the-reasoning-room", category: "Trade", number: "03",
    title: "Trade & Supply Chains", short: "Explore how goods, policy and economies connect.",
    image: photos.discussion, imageAlt: "A team reviewing information around a table",
    intro: "A proposed analytical view of the cross-border relationships that shape trade and supply networks.",
    body: "Trade & Supply Chains would bring trade patterns, policy context and economic relationships into a more connected narrative. The concept is focused on explanation, not unsupported forecasts.",
    format: ["Trade and policy context", "Connections across economies", "Plain-language explanations of complex relationships"],
    pillar: "think"
  },
  {
    slug: "future-work-studio", category: "Country Intelligence", number: "04",
    title: "Country Brief", short: "See national economies through comparable context.",
    image: photos.library, imageAlt: "Modern international business district",
    intro: "A proposed country research format for organizing economic context, key themes and source material in one concise view.",
    body: "Country Brief is a product concept for making country-level research easier to navigate. It would prioritize consistent definitions, transparent sourcing and clear notes about data limitations.",
    format: ["Country-level economic context", "Consistent, explainable indicators", "Sources, dates and limitations alongside findings"],
    pillar: "career"
  },
  {
    slug: "open-world-sessions", category: "Risk & Scenarios", number: "05",
    title: "Risk & Scenarios", short: "Explore what could change an economic outlook.",
    image: photos.team, imageAlt: "Analysts collaborating in a bright office",
    intro: "A concept for examining uncertainty, assumptions and alternative conditions around global economic developments.",
    body: "Risk & Scenarios would help users think through how changing conditions could alter an outlook. It is intended as a structured research aid, not a prediction or a substitute for professional advice.",
    format: ["Explicit assumptions and caveats", "Alternative scenarios for exploration", "Clear separation of evidence and possibility"],
    pillar: "global"
  },
  {
    slug: "student-passport", category: "AI Research", number: "06",
    title: "SOPHERVA Intelligence", short: "An AI-enabled vision for economic research with context.",
    image: photos.writing, imageAlt: "Research notes and pen on a desk",
    intro: "The product identity for SOPHERVA: a developing concept for using AI to support economic research with transparent sources and human judgment.",
    body: "SOPHERVA Intelligence represents the brand's product direction. The concept centers on helping people explore economic questions, understand evidence and see uncertainty clearly. No live AI assistant or analytical dataset is currently included in this website.",
    format: ["AI-assisted research as a product direction", "Source-aware explanations as a design principle", "Human judgment and uncertainty kept in view"],
    pillar: "passport"
  }
];

const pillars = [
  { slug: "academy", number: "01", name: "Global Economy", descriptor: "Connect indicators to the forces behind them.", detail: "Explore the relationships between economic conditions, policy and long-term change.", icon: "↗" },
  { slug: "economics", number: "02", name: "Markets & Capital", descriptor: "Read movements in their wider context.", detail: "Consider how markets, capital and economic fundamentals interact.", icon: "◎" },
  { slug: "think", number: "03", name: "Trade & Supply Chains", descriptor: "Follow the links between economies.", detail: "Understand trade relationships and the policies and networks that shape them.", icon: "⌁" },
  { slug: "career", number: "04", name: "Country Intelligence", descriptor: "Build a more complete country view.", detail: "Bring economic context, comparable indicators and transparent sourcing together.", icon: "↗" },
  { slug: "global", number: "05", name: "Risk & Scenarios", descriptor: "Make uncertainty part of the analysis.", detail: "Examine assumptions and possible conditions without presenting scenarios as predictions.", icon: "◎" },
  { slug: "passport", number: "06", name: "SOPHERVA Intelligence", descriptor: "Wisdom, truth and AI in economic research.", detail: "A developing AI-enabled product concept grounded in source transparency and human judgment.", icon: "⌁" }
];

const pages = {
  about: {
    eyebrow: "Wisdom / Truth / Intelligence", title: "Understand the world.<br><em>Look beyond the numbers.</em>",
    intro: "SOPHERVA is a global economic intelligence and AI technology brand shaped around a simple idea: better understanding begins with wisdom, truth and context.",
    image: photos.discussion, imageAlt: "A research team discussing ideas around a table",
    sections: [
      ["Soph / wisdom", "Inspired by Sophia, the Greek word for wisdom. We value careful thought, context and the curiosity to ask better questions."],
      ["Erv / truth", "Inspired by Veritas, the Latin word for truth. We believe sources, assumptions and uncertainty should be visible in economic analysis."],
      ["Intelligence, made useful", "SOPHERVA Intelligence is our product identity for a developing AI-enabled approach to economic research. The current website presents product concepts, not live analytics or an operating AI service."]
    ]
  },
  academy: {
    eyebrow: "01 / Global economy", title: "The wider picture<br><em>behind the numbers.</em>",
    intro: "Economic indicators matter most when they are understood in context. This research area explores the forces, policies and conditions behind global change.",
    image: photos.study, imageAlt: "Economic charts displayed on a computer",
    sections: [["Context before conclusions", "Consider what an indicator measures, where it comes from and what it cannot tell you on its own."], ["Connect the forces", "Explore how growth, prices, employment, policy and global events can interact."], ["Keep uncertainty visible", "Treat estimates and interpretations with care, and make room for more than one explanation."]]
  },
  economics: {
    eyebrow: "02 / Markets & capital", title: "Markets make more sense<br><em>with context.</em>",
    intro: "SOPHERVA's market research direction looks beyond isolated movements to the economic fundamentals, policies and events that may matter.",
    image: photos.city, imageAlt: "International business district at dusk",
    sections: [["Connect, don't conflate", "Explore relationships between markets and economic conditions without treating correlation as causation."], ["Make evidence legible", "A clear analysis starts with definitions, sources, dates and the limits of the information."], ["Analysis, not advice", "The concepts presented here are for research and understanding, not trading instructions or financial advice."]]
  },
  think: {
    eyebrow: "03 / Trade & supply chains", title: "Every economy is connected.<br><em>Follow the links.</em>",
    intro: "Trade, policy and supply networks connect economic decisions across borders. SOPHERVA explores how those relationships can be understood more clearly.",
    image: photos.discussion, imageAlt: "A team reviewing research in a meeting",
    sections: [["Trade in context", "Consider how policy, demand and economic conditions shape cross-border exchange."], ["Relationships across regions", "Look at how changes in one market may matter elsewhere, while avoiding unsupported cause-and-effect claims."], ["Clear language, sound sources", "Complex systems deserve explanations that are readable, traceable and honest about their limits."]]
  },
  career: {
    eyebrow: "04 / Country intelligence", title: "A country is more<br><em>than a headline.</em>",
    intro: "Country-level economic understanding depends on consistent context, comparable information and clear sourcing.",
    image: photos.library, imageAlt: "Modern office towers in an international business district",
    sections: [["Consistent context", "A country research view should make definitions, time periods and comparisons easy to understand."], ["Sources in the open", "Show where information comes from and when it was published, rather than hiding the trail behind a conclusion."], ["Respect the limits", "Indicators are not the whole story. Interpretation should account for gaps, revisions and local context."]]
  },
  global: {
    eyebrow: "05 / Risk & scenarios", title: "The future isn't certain.<br><em>Your assumptions can be.</em>",
    intro: "Economic intelligence should distinguish evidence from possibility. Scenario thinking offers a disciplined way to examine what may change an outlook.",
    image: photos.team, imageAlt: "Colleagues reviewing information in a bright office",
    sections: [["Name the assumptions", "Make the conditions behind an outlook explicit so readers can understand what the analysis depends on."], ["Explore alternatives", "Consider multiple possible conditions instead of presenting a single scenario as a prediction."], ["Communicate uncertainty", "Acknowledge what is unknown and avoid overstating confidence in complex systems."]]
  },
  passport: {
    eyebrow: "06 / SOPHERVA Intelligence", title: "Knowledge<br><em>Beyond Numbers.</em>",
    intro: "SOPHERVA Intelligence is the product identity for a developing AI-enabled economic research concept, grounded in source transparency and human judgment.",
    image: photos.writing, imageAlt: "Research notes and pen on a desk",
    sections: [["Wisdom in the workflow", "AI should help people explore questions and organize context, not replace critical thinking."], ["Truth in the sources", "Clear sourcing and visible assumptions are core product principles, not optional details."], ["Intelligence with limits", "This website does not currently include a live AI assistant, economic dataset or analytics dashboard."]]
  },
  community: {
    eyebrow: "A global perspective", title: "Complex questions<br><em>need open minds.</em>",
    intro: "SOPHERVA is built around thoughtful inquiry: respect different perspectives, ask careful questions and stay accountable to the evidence.",
    image: photos.team, imageAlt: "An international team working together",
    sections: [["More than one viewpoint", "Economic questions affect people and places differently. Consider the context behind each perspective."], ["Curiosity with rigor", "Be open to new ideas while asking what supports them and what might be missing."], ["Share understanding responsibly", "Clarity matters. Communicate evidence and uncertainty without turning complexity into false certainty."]]
  }
};

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const app = document.getElementById("app");
let turnstileScriptPromise;

function routeFromHash() {
  const path = location.hash.replace(/^#\/?/, "").split("?")[0];
  return path || "home";
}

function imageURL(src, width) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", "75");
  return url.toString();
}

function image(src, alt, className = "", eager = false) {
  const widths = eager ? [768, 1200, 1600] : [480, 800, 1200];
  const srcset = widths.map((width) => `${imageURL(src, width)} ${width}w`).join(", ");
  const sizes = eager ? "100vw" : "(max-width: 680px) 100vw, (max-width: 900px) 50vw, 40vw";
  return `<img class="${className}" src="${imageURL(src, eager ? 1600 : 1200)}" srcset="${srcset}" sizes="${sizes}" width="1200" height="800" alt="${escapeHTML(alt)}" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function ventureCard(item) {
  return `<a class="venture-card" href="#/venture/${item.slug}" data-category="${item.category}">
    <div class="venture-image">${image(item.image, item.imageAlt)}<span class="card-arrow" aria-hidden="true">↗</span></div>
    <div class="venture-meta"><span>${item.category}</span><span>${item.number} / 06</span></div>
    <h3>${item.title}</h3><p>${item.short}</p>
  </a>`;
}

function homePage() {
  return `<section class="hero">
    <div class="hero-image">${image(photos.hero, "Global city skyline at dusk", "", true)}</div>
    <div class="hero-shade"></div>
    <div class="hero-content wrap">
      <span class="eyebrow eyebrow-light"><span class="eyebrow-dot"></span> ${BRAND.descriptor}</span>
      <h1>Understand what<br><em>moves the world.</em></h1>
      <p>${BRAND.product} is being shaped to bring economic context, evidence and AI-assisted research into sharper focus.</p>
      <div class="hero-actions"><a class="button button-light" href="#/ventures">Explore intelligence <span aria-hidden="true">↗</span></a><a class="text-link text-link-light" href="#/about">Our principles <span aria-hidden="true">→</span></a></div>
      <div class="hero-caption"><span>Wisdom / truth / intelligence</span><span>${BRAND.tagline}</span></div>
    </div>
    <div class="hero-index" aria-hidden="true">S / 01</div>
  </section>
  <section class="intro-section section-pad">
    <div class="wrap intro-grid"><div><span class="eyebrow">Clarity for a complex world</span><h2>Numbers tell a story.<br><em>Context brings it into focus.</em></h2></div>
      <div class="intro-copy"><p class="lead">Economic information is everywhere. Understanding what it means — and what it leaves out — takes wisdom, evidence and perspective.</p><p>SOPHERVA is a global economic intelligence and AI technology brand. We are developing SOPHERVA Intelligence around transparent research, careful interpretation and tools designed to help people look beyond the headline.</p><a class="text-link" href="#/about">Discover SOPHERVA <span aria-hidden="true">→</span></a></div>
    </div>
  </section>
  <section class="pillars-section section-pad">
    <div class="wrap"><div class="section-heading"><div><span class="eyebrow">A connected view of the economy</span><h2>See the whole <em>picture.</em></h2></div><a class="text-link" href="#/ventures">Explore product concepts <span aria-hidden="true">→</span></a></div>
      <div class="pillar-grid">${pillars.map((p) => `<a class="pillar-card" href="#/${p.slug}"><span class="pillar-num">${p.number} <span aria-hidden="true">${p.icon}</span></span><h3>${p.name}</h3><p>${p.descriptor}</p><span class="pillar-arrow" aria-hidden="true">↗</span></a>`).join("")}</div>
    </div>
  </section>
  <section class="feature-section">
    <div class="feature-photo">${image(photos.study, "Economic charts displayed on a computer")}</div>
    <div class="feature-copy"><span class="eyebrow">Beyond the headline</span><h2>Data needs<br><em>good questions.</em></h2><p>A figure can describe a change. Understanding why it matters requires definitions, sources and context. SOPHERVA's approach starts with the evidence — and stays clear about its limits.</p><a class="button button-dark" href="#/academy">Explore global economy <span aria-hidden="true">↗</span></a></div>
  </section>
  <section class="ventures-section section-pad">
    <div class="wrap"><div class="section-heading"><div><span class="eyebrow">Ideas taking shape</span><h2>Explore the <em>intelligence.</em></h2></div><p class="heading-note">A set of product concepts for making economic research clearer, more connected and transparent about its sources.</p></div>
      <div class="venture-grid">${ventures.slice(0, 3).map(ventureCard).join("")}</div>
      <div class="center-link"><a class="button button-outline" href="#/ventures">See all concepts <span aria-hidden="true">→</span></a></div>
    </div>
  </section>
  <section class="global-section">
    <div class="global-copy"><span class="eyebrow eyebrow-light">Economies are interconnected</span><h2>One world.<br>Many forces.<br><em>Shared context.</em></h2><p>Policy, trade and markets cross borders. A global perspective helps bring their connections into view without flattening the differences between them.</p><a class="text-link text-link-light" href="#/global">Explore risk &amp; scenarios <span aria-hidden="true">→</span></a></div>
    <div class="global-photo">${image(photos.team, "An international research team collaborating")}</div>
  </section>
  <section class="passport-section section-pad">
    <div class="wrap passport-grid"><div class="passport-art" aria-label="SOPHERVA Intelligence product concept"><div class="passport-sheet"><span>SOPHERVA / INTELLIGENCE</span><strong>WISDOM.<br>TRUTH.<br>INSIGHT.</strong><i>Knowledge Beyond Numbers.</i></div><span class="passport-orbit orbit-one"></span><span class="passport-orbit orbit-two"></span></div>
      <div class="passport-copy"><span class="eyebrow">Introducing the product vision</span><h2>Intelligence<br><em>with integrity.</em></h2><p>SOPHERVA Intelligence is our developing product concept for AI-assisted economic research rooted in source transparency, human judgment and clear communication of uncertainty.</p><a class="button button-dark" href="#/passport">Explore the product vision <span aria-hidden="true">↗</span></a></div>
    </div>
  </section>
  <section class="community-banner">
    <div class="community-backdrop">${image(photos.discussion, "Researchers sharing ideas around a table")}</div><div class="community-overlay"></div>
    <div class="community-content wrap"><span class="eyebrow eyebrow-light">Wisdom begins with inquiry</span><h2>Stay curious.<br><em>Follow the evidence.</em></h2><p>Economic understanding grows through open questions, reliable sources and perspectives willing to challenge their own assumptions.</p><a class="button button-light" href="#/community">Our perspective <span aria-hidden="true">↗</span></a></div>
  </section>
  <section class="principles-section section-pad"><div class="wrap"><div class="section-heading"><div><span class="eyebrow">The SOPHERVA point of view</span><h2>Wisdom. Truth.<br><em>Intelligence.</em></h2></div><p class="heading-note">Our name reflects the standard we want our work to meet: thoughtful interpretation, honest evidence and useful understanding.</p></div><div class="principles-grid"><article><span>01 / SOPH</span><h3>Wisdom before certainty</h3><p>Look for context, ask what is missing and resist the easy answer when the evidence is complex.</p></article><article><span>02 / ERV</span><h3>Truth in the sources</h3><p>Make information traceable and assumptions visible. Be precise about what is known and what is not.</p></article><article><span>03 / INTELLIGENCE</span><h3>Technology in service of insight</h3><p>Use AI as an aid to exploration, guided by human judgment and responsibility.</p></article></div></div></section>
  <section class="closing-cta"><div class="wrap closing-inner"><span class="eyebrow eyebrow-light">SOPHERVA Intelligence</span><h2>Look beyond<br><em>the numbers.</em></h2><a class="button button-light" href="#/ventures">Explore the product concepts <span aria-hidden="true">↗</span></a></div></section>`;
}

function pageHero(page) {
  return `<section class="page-hero"><div class="wrap page-hero-grid"><div><span class="eyebrow">${page.eyebrow}</span><h1>${page.title}</h1><p class="page-lead">${page.intro}</p></div><div class="page-hero-image">${image(page.image, page.imageAlt)}</div></div></section>`;
}

function standardPage(page) {
  return `${pageHero(page)}<section class="page-content section-pad"><div class="wrap content-grid"><div class="content-aside"><span class="eyebrow">Explore intelligence</span><nav aria-label="SOPHERVA intelligence areas">${pillars.map((p) => `<a href="#/${p.slug}">${p.name}<span aria-hidden="true">↗</span></a>`).join("")}</nav></div><div class="content-sections">${page.sections.map(([title, text], i) => `<article class="content-block"><span class="content-index">0${i + 1}</span><div><h2>${title}</h2><p>${text}</p></div></article>`).join("")}<div class="content-bottom"><a class="button button-dark" href="#/ventures">Explore product concepts <span aria-hidden="true">↗</span></a></div></div></div></section>`;
}

function venturePage(item) {
  return `<section class="detail-hero"><div class="wrap"><a class="back-link" href="#/ventures">← All concepts</a><span class="eyebrow">${item.category} / Product concept</span><h1>${item.title}<em>.</em></h1><p class="page-lead">${item.intro}</p><div class="detail-image">${image(item.image, item.imageAlt)}</div></div></section>
  <section class="page-content section-pad"><div class="wrap detail-grid"><div><span class="eyebrow">The idea</span><h2>${item.short}</h2></div><div class="detail-description"><p>${item.body}</p><h3>What the concept explores</h3><ul>${item.format.map((f) => `<li>${f}</li>`).join("")}</ul><p class="concept-note">This is a product concept, not a claim that a live data service, dashboard or AI feature is currently operating.</p><a class="button button-dark" href="#/${item.pillar}">Explore ${pillars.find((p) => p.slug === item.pillar).name} <span aria-hidden="true">↗</span></a></div></div></section>
  <section class="related-section section-pad"><div class="wrap"><div class="section-heading"><div><span class="eyebrow">Keep exploring</span><h2>More ways <em>forward.</em></h2></div><a class="text-link" href="#/ventures">All ventures <span aria-hidden="true">→</span></a></div><div class="venture-grid">${ventures.filter((v) => v.slug !== item.slug).slice(0, 3).map(ventureCard).join("")}</div></div></section>`;
}

function explorePage() {
  const categories = ["All", ...new Set(ventures.map((v) => v.category))];
  return `<section class="explore-hero"><div class="wrap"><span class="eyebrow">${BRAND.product}</span><h1>Economic insight<br><em>in context.</em></h1><p class="page-lead">Explore SOPHERVA's product concepts for macroeconomic context, markets, trade, country research, scenarios and AI-assisted intelligence.</p></div></section>
  <section class="explore-list section-pad"><div class="wrap"><div class="explore-tools"><label class="search-box"><span aria-hidden="true">⌕</span><input id="venture-search" type="search" placeholder="Search product concepts" aria-label="Search product concepts"><kbd>/</kbd></label><div class="filter-row" role="group" aria-label="Filter concepts by category">${categories.map((c, i) => `<button class="filter-chip${i === 0 ? " active" : ""}" type="button" data-filter="${c}" aria-pressed="${i === 0}">${c}</button>`).join("")}</div></div><p class="results-count" id="results-count" aria-live="polite">${ventures.length} product concepts</p><div class="venture-grid explore-grid" id="venture-grid">${ventures.map(ventureCard).join("")}</div><p class="empty-state" id="empty-state" hidden>No concepts match that search. Try another word or category.</p></div></section>`;
}

function contactPage() {
  return `<section class="contact-hero"><div class="wrap"><span class="eyebrow">Contact SOPHERVA</span><h1>Start a conversation<br><em>with our team.</em></h1><p class="page-lead">Questions about SOPHERVA Intelligence or our economic research direction? Share a note with us.</p></div></section>
  <section class="contact-section section-pad"><div class="wrap contact-grid"><div class="contact-aside"><span class="eyebrow">Get in touch</span><h2>We value<br><em>good questions.</em></h2><p>Tell us what you are exploring and how SOPHERVA may be relevant to your work.</p></div><form class="contact-form" id="contact-form" novalidate>
    <label for="contact-name">Full name <span aria-hidden="true">*</span></label><input id="contact-name" name="name" autocomplete="name" required minlength="2" maxlength="100" aria-describedby="error-name" placeholder="How should we address you?"><span class="field-error" id="error-name" data-error="name"></span>
    <label for="contact-email">Email address <span class="field-optional">(optional)</span></label><input id="contact-email" name="email" type="email" autocomplete="email" maxlength="254" aria-describedby="error-email" placeholder="you@example.com"><span class="field-error" id="error-email" data-error="email"></span>
    <label for="contact-phone">Phone number <span class="field-optional">(optional)</span></label><input id="contact-phone" name="phone" type="tel" autocomplete="tel" maxlength="40" aria-describedby="error-phone" placeholder="+1 555 123 4567"><span class="field-error" id="error-phone" data-error="phone"></span>
    <p class="field-hint">Provide an email address or phone number so we can respond.</p>
    <label for="contact-message">Message <span class="field-optional">(optional)</span></label><textarea id="contact-message" name="message" rows="5" maxlength="3000" aria-describedby="error-message" placeholder="Share a few details..."></textarea><span class="field-error" id="error-message" data-error="message"></span>
    <div class="honeypot" aria-hidden="true"><label for="contact-company">Leave this field empty</label><input id="contact-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>
    <div class="turnstile-wrap"><div id="turnstile-widget"></div><p id="turnstile-status" class="field-hint" role="status" aria-live="polite">Loading secure verification…</p></div>
    <label class="consent-label" for="contact-consent"><input id="contact-consent" name="consent" type="checkbox" required aria-describedby="error-consent"><span>I consent to SOPHERVA sending the details above to its team through Telegram to respond to my inquiry.</span></label><span class="field-error" id="error-consent" data-error="consent"></span>
    <p class="form-privacy">Your information is sent to our team through Telegram only to respond to this inquiry. This website does not store submissions; Telegram’s privacy practices also apply.</p>
    <button class="button button-dark form-submit" type="submit" disabled>Send your message <span aria-hidden="true">↗</span></button>
    <p class="form-status" id="contact-status" role="status" aria-live="polite"></p>
  </form></div></section>`;
}

function render() {
  const route = routeFromHash();
  let html;
  if (route === "home") html = homePage();
  else if (route === "ventures") html = explorePage();
  else if (route === "contact") html = contactPage();
  else if (route.startsWith("venture/")) {
    const item = ventures.find((v) => v.slug === route.slice("venture/".length));
    html = item ? venturePage(item) : `<section class="not-found wrap"><span class="eyebrow">404 / Not found</span><h1>That venture<br><em>isn't here.</em></h1><a class="button button-dark" href="#/ventures">Back to ventures <span aria-hidden="true">→</span></a></section>`;
  } else if (pages[route]) html = standardPage(pages[route]);
  else html = `<section class="not-found wrap"><span class="eyebrow">404 / Not found</span><h1>Let's find<br><em>another way.</em></h1><a class="button button-dark" href="#/home">Back to SOPHERVA <span aria-hidden="true">→</span></a></section>`;

  app.innerHTML = html;
  const title = route === "home" ? `${BRAND.name} — ${BRAND.descriptor}` :
    route === "ventures" ? `Product Concepts — ${BRAND.name}` :
    route.startsWith("venture/") ? `${ventures.find((v) => v.slug === route.slice(8))?.title || "Product concept"} — ${BRAND.name}` :
    route === "contact" ? `Contact — ${BRAND.name}` : `${pages[route]?.eyebrow.split(" / ").pop() || BRAND.product} — ${BRAND.name}`;
  const description = route === "home" ? `${BRAND.name} is a global economic intelligence and AI technology brand. ${BRAND.product} is being developed around wisdom, truth, transparent research and economic context.` :
    route === "ventures" ? `Explore ${BRAND.name} product concepts for macroeconomic context, markets, trade, country research, scenarios and AI-assisted intelligence.` :
    route.startsWith("venture/") ? ventures.find((v) => v.slug === route.slice(8))?.intro || `Explore a ${BRAND.name} product concept.` :
    route === "contact" ? `Contact ${BRAND.name} with questions about ${BRAND.product} and our economic research direction.` :
    pages[route]?.intro || `Explore ${BRAND.name}, ${BRAND.descriptor.toLowerCase()}.`;
  document.title = title;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = title;
  document.querySelector('meta[property="og:description"]').content = description;
  document.querySelector('meta[name="twitter:title"]').content = title;
  document.querySelector('meta[name="twitter:description"]').content = description;
  document.querySelectorAll(".primary-nav a").forEach((link) => {
    const active = link.getAttribute("href") === `#/${route}` || (route.startsWith("venture/") && link.getAttribute("href") === "#/ventures");
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  closeMenu();
  window.scrollTo({ top: 0, behavior: "instant" });
  if (route === "ventures") setupFilters();
  if (route === "contact") setupContactForm();
}

function setupFilters() {
  const search = document.getElementById("venture-search");
  const cards = Array.from(document.querySelectorAll("#venture-grid .venture-card"));
  const count = document.getElementById("results-count");
  const empty = document.getElementById("empty-state");
  let category = "All";
  const update = () => {
    const term = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const item = ventures.find((v) => v.slug === card.getAttribute("href").split("/").pop());
      const match = (category === "All" || item.category === category) && `${item.title} ${item.short} ${item.category}`.toLowerCase().includes(term);
      card.hidden = !match;
      if (match) visible += 1;
    });
    count.textContent = `${visible} ${visible === 1 ? "venture concept" : "venture concepts"}`;
    empty.hidden = visible !== 0;
  };
  search.addEventListener("input", update);
  document.querySelectorAll(".filter-chip").forEach((button) => button.addEventListener("click", () => {
    category = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const active = chip === button;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    update();
  }));
  search.addEventListener("keydown", (event) => {
    if (event.key === "Escape") { search.value = ""; update(); }
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const submitButton = form.querySelector('[type="submit"]');
  const status = document.getElementById("contact-status");
  const turnstileStatus = document.getElementById("turnstile-status");
  let turnstileWidget;
  let turnstileToken = "";

  const setTurnstileError = (message) => {
    turnstileToken = "";
    submitButton.disabled = true;
    turnstileStatus.textContent = message;
  };
  const phoneIsValid = (value) => !value ||
    (/^\+?[0-9().\-\s]{7,40}$/.test(value) && value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 15);

  fetch("/api/turnstile-config", { headers: { Accept: "application/json" }, cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error("Turnstile configuration is unavailable.");
      return response.json();
    })
    .then((config) => {
      if (typeof config.siteKey !== "string" || !config.siteKey) throw new Error("Turnstile configuration is unavailable.");
      return loadTurnstileScript().then(() => {
        turnstileStatus.textContent = "";
        turnstileWidget = window.turnstile.render("#turnstile-widget", {
          sitekey: config.siteKey,
          callback: (token) => {
            turnstileToken = token;
            submitButton.disabled = false;
            turnstileStatus.textContent = "";
          },
          "expired-callback": () => setTurnstileError("Verification expired. Please complete it again."),
          "error-callback": () => setTurnstileError("Verification could not be completed. Please try again.")
        });
      });
    })
    .catch(() => setTurnstileError("Secure verification is not configured. Please try again later."));

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const fields = {
      name: form.elements.name,
      email: form.elements.email,
      phone: form.elements.phone,
      message: form.elements.message,
      consent: form.elements.consent
    };
    const values = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      phone: fields.phone.value.trim(),
      message: fields.message.value.trim(),
      consent: fields.consent.checked
    };
    const errors = {
      name: !values.name ? "Please enter your full name." : values.name.length < 2 || values.name.length > 100 ? "Enter a name between 2 and 100 characters." : "",
      email: values.email && (!fields.email.checkValidity() || values.email.length > 254) ? "Enter a valid email address." : "",
      phone: phoneIsValid(values.phone) ? "" : "Enter a valid phone number.",
      message: values.message.length > 3000 ? "Keep your message under 3,000 characters." : "",
      consent: values.consent ? "" : "Consent is required to send your inquiry."
    };
    if (!values.email && !values.phone) errors.email = "Provide an email address or phone number.";
    Object.keys(errors).forEach((key) => {
      const error = form.querySelector(`[data-error="${key}"]`);
      const field = fields[key];
      error.textContent = errors[key];
      field.setAttribute("aria-invalid", String(Boolean(errors[key])));
    });
    const invalidField = Object.keys(errors).find((key) => errors[key]);
    if (invalidField) {
      fields[invalidField].focus();
      return;
    }
    if (!turnstileToken) {
      status.textContent = "Complete the secure verification before sending.";
      return;
    }
    submitButton.disabled = true;
    status.textContent = "Sending your inquiry…";
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, company: form.elements.company.value, turnstileToken })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't send your inquiry. Please try again.");
      form.reset();
      Object.keys(errors).forEach((key) => {
        form.querySelector(`[data-error="${key}"]`).textContent = "";
        fields[key].setAttribute("aria-invalid", "false");
      });
      status.textContent = "Thank you. Your inquiry has been sent to the SOPHERVA team.";
    } catch (error) {
      const allowedErrors = [
        "Check the form details and try again.",
        "Too many inquiries have been sent. Please wait and try again.",
        "We can't receive inquiries right now. Please try again later.",
        "Secure verification is temporarily unavailable. Please try again.",
        "Secure verification failed. Please try again.",
        "We couldn't send your inquiry. Please try again later."
      ];
      status.textContent = allowedErrors.includes(error.message)
        ? error.message
        : "We couldn't send your inquiry. Please try again later.";
    } finally {
      turnstileToken = "";
      if (window.turnstile && turnstileWidget !== undefined) window.turnstile.reset(turnstileWidget);
    }
  });
  form.querySelectorAll("input, select, textarea").forEach((field) => field.addEventListener("input", () => {
    const error = form.querySelector(`[data-error="${field.name}"]`);
    const fieldIsValid = field.name === "phone" ? phoneIsValid(field.value.trim()) : field.checkValidity();
    if (error && fieldIsValid && (field.name !== "email" || field.value.trim() || form.elements.phone.value.trim()) && (field.name !== "phone" || field.value.trim() || form.elements.email.value.trim())) {
      error.textContent = "";
      field.setAttribute("aria-invalid", "false");
    }
    const hasValidContact = (form.elements.email.value.trim() && form.elements.email.checkValidity()) ||
      (form.elements.phone.value.trim() && phoneIsValid(form.elements.phone.value.trim()));
    if ((field.name === "email" || field.name === "phone") && hasValidContact) {
      const emailError = form.querySelector('[data-error="email"]');
      if (emailError.textContent === "Provide an email address or phone number.") {
        emailError.textContent = "";
        form.elements.email.setAttribute("aria-invalid", "false");
      }
    }
  }));
}

function loadTurnstileScript() {
  if (window.turnstile) return Promise.resolve();
  if (!turnstileScriptPromise) {
    turnstileScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = () => window.turnstile ? resolve() : reject(new Error("Turnstile did not initialize."));
      script.onerror = () => {
        turnstileScriptPromise = undefined;
        reject(new Error("Turnstile could not be loaded."));
      };
      document.head.appendChild(script);
    });
  }
  return turnstileScriptPromise;
}

function closeMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open menu");
  nav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

document.getElementById("year").textContent = new Date().getFullYear();
document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const toggle = event.currentTarget;
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  toggle.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
  document.querySelector(".primary-nav").classList.toggle("is-open", !expanded);
  document.body.classList.toggle("menu-open", !expanded);
});
document.querySelectorAll(".primary-nav a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if ((event.key === "/" || event.key === "s") && routeFromHash() === "ventures" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.getElementById("venture-search")?.focus();
  }
});
window.addEventListener("hashchange", render);
render();

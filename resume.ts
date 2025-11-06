interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
}

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  impact: string[];
  tech: string[];
}

interface ProjectItem {
  name: string;
  tagline: string;
  description: string;
  metrics: string;
  link: string;
  tags: string[];
}

interface SkillCategory {
  category: string;
  items: string[];
}

interface ResumeData {
  name: string;
  title: string;
  tagline: string;
  summary: string;
  highlights: string[];
  contact: ContactInfo;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  education: {
    school: string;
    degree: string;
    period: string;
  };
  certifications: string[];
  recognitions: string[];
  interests: string[];
}

interface AppDescriptor {
  id: string;
  label: string;
  subtitle: string;
  glyph: string;
  accent: string;
  surface: string;
  glyphGradient: string;
}

const resumeData: ResumeData = {
  name: "Jordan Lee",
  title: "Senior Android Engineer",
  tagline: "Designing cinematic Android journeys for everyday products.",
  summary:
    "Mobile-first engineer blending thoughtful product strategy with precise motion design to ship Android experiences that delight millions.",
  highlights: [
    "15+ Android launches across media, commerce, and wellness with audiences over 20M MAU.",
    "Led two enterprise teams through Jetpack Compose modernizations and modular architecture redesigns.",
    "Obsessed with accessibility, thoughtful animations, and measurable product outcomes.",
  ],
  contact: {
    email: "hello@jordanlee.dev",
    phone: "+1 (206) 555-0148",
    location: "Seattle, WA",
    website: "https://jordanlee.dev",
    linkedin: "https://www.linkedin.com/in/jordan-lee-android",
  },
  experience: [
    {
      company: "Aurora Labs",
      role: "Lead Mobile Engineer",
      period: "2022 — Present",
      impact: [
        "Scaled a subscription streaming app from zero to 5M Android MAU with a 4.8★ Play Store rating.",
        "Pioneered a Jetpack Compose design system powering 60+ reusable motion patterns and accessibility tokens.",
        "Reduced cold-start latency by 38% through Kotlin coroutines, GraphQL caching, and modular Gradle builds.",
      ],
      tech: ["Kotlin", "Jetpack Compose", "GraphQL", "Ktor", "Firebase"],
    },
    {
      company: "Northwind Collective",
      role: "Senior Android Engineer",
      period: "2018 — 2022",
      impact: [
        "Rebuilt commerce checkout with Compose Navigation, driving a 23% uplift in conversion.",
        "Introduced snapshot testing, dropping UI regressions by 40% release-over-release.",
        "Mentored six engineers across platform, architecture, and career growth tracks.",
      ],
      tech: ["Kotlin", "Compose", "Coil", "Room", "dagger/hilt"],
    },
    {
      company: "Freelance Studio",
      role: "Android Engineer & Product Partner",
      period: "2014 — 2018",
      impact: [
        "Delivered 30+ contracted Android builds for startups spanning fitness, travel, and fintech.",
        "Implemented analytics-informed roadmaps that cut churn by up to 18% for repeat clients.",
        "Shipped Wear OS companions, in-car Android Auto experiences, and Fire TV variants.",
      ],
      tech: ["Java", "Kotlin", "Wear OS", "Retrofit", "Analytics"],
    },
  ],
  projects: [
    {
      name: "PulseFit Coach",
      tagline: "Personalized wellness streaming",
      description:
        "Composable workouts synced across phone, tablet, and Wear OS, with adaptive motion design and haptics.",
      metrics: "+28% session completion / +18k reviews",
      link: "https://dribbble.com/jordanlee/pulsefit",
      tags: ["Compose", "Wear OS", "Realm", "MotionLayout"],
    },
    {
      name: "Lumen Stories",
      tagline: "Immersive news for visual learners",
      description:
        "Narrative storytelling with edge-to-edge video, offline bundles, and Material You dynamic color.",
      metrics: "Featured • Google Play Editors' Choice",
      link: "https://github.com/jordanlee/lumen-stories",
      tags: ["Material You", "Kotlin Flows", "GraphQL", "Media3"],
    },
    {
      name: "StashNest",
      tagline: "Commerce assistant for curators",
      description:
        "Built a multi-tenant storefront experience with smart recommendations and voice shopping.",
      metrics: "GMV +32% within first quarter",
      link: "https://case.study/stashnest",
      tags: ["Compose", "ML Kit", "Cloud Functions", "A/B Testing"],
    },
  ],
  skills: [
    {
      category: "Android Craft",
      items: ["Jetpack Compose", "Kotlin Coroutines", "Navigation", "KMM", "Media3"],
    },
    {
      category: "Architecture",
      items: ["Clean Architecture", "Modularization", "CI/CD", "Snapshot Testing", "GraphQL"],
    },
    {
      category: "Product & UX",
      items: ["Design Systems", "Motion Choreography", "Growth Experiments", "Accessibility", "Localization"],
    },
    {
      category: "Teamwork",
      items: ["Technical Leadership", "Mentorship", "Stakeholder Alignment", "Roadmapping", "Hiring"],
    },
  ],
  education: {
    school: "University of Washington",
    degree: "B.S. Computer Science — Human-Centered Design",
    period: "2010 — 2014",
  },
  certifications: [
    "Google Associate Android Developer",
    "Product Strategy — Northwestern Kellogg Exec Education",
  ],
  recognitions: [
    "Droidcon Global speaker 2024 — Building cinematic Compose experiences",
    "Google Play Best of 2023 — Aurora Labs, Streaming category",
  ],
  interests: [
    "Trail running",
    "Analog photography",
    "Synthwave playlists",
    "Latte art competitions",
  ],
};

const apps: AppDescriptor[] = [
  {
    id: "instagram",
    label: "Instagram",
    subtitle: "Career Stories",
    glyph: "IG",
    accent: "#F54EA2",
    surface: "rgba(245, 78, 162, 0.18)",
    glyphGradient: "linear-gradient(135deg, #F54EA2 10%, #FF7676 100%)",
  },
  {
    id: "netflix",
    label: "Netflix",
    subtitle: "Case Series",
    glyph: "N",
    accent: "#E50914",
    surface: "rgba(229, 9, 20, 0.18)",
    glyphGradient: "linear-gradient(145deg, #E50914 0%, #B81D24 100%)",
  },
  {
    id: "amazon",
    label: "Amazon",
    subtitle: "Skill Shelves",
    glyph: "a",
    accent: "#FF9900",
    surface: "rgba(255, 153, 0, 0.18)",
    glyphGradient: "linear-gradient(145deg, #FF9900 0%, #FFB347 100%)",
  },
  {
    id: "google",
    label: "Google",
    subtitle: "Search Me",
    glyph: "G",
    accent: "#34A853",
    surface: "rgba(52, 168, 83, 0.18)",
    glyphGradient: "linear-gradient(145deg, #4285F4 0%, #34A853 33%, #FBBC05 66%, #EA4335 100%)",
  },
];

const initials = resumeData.name
  .split(" ")
  .map((part) => part[0])
  .filter(Boolean)
  .join("")
  .toUpperCase();

const phoneHref = resumeData.contact.phone.replace(/[^+\d]/g, "");

const htmlEscape = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const renderList = (items: string[], className?: string): string =>
  `<ul${className ? ` class=\"${className}\"` : ""}>${items
    .map((item) => `<li>${htmlEscape(item)}</li>`)
    .join("")}</ul>`;

const renderChips = (items: string[]): string =>
  items.map((item) => `<span class=\"chip\">${htmlEscape(item)}</span>`).join("");

const instagramStories = resumeData.experience
  .map(
    (experience, index) => `
    <article class=\"story-card\" data-index=\"${index + 1}\">
      <header class=\"story-card__header\">
        <div>
          <h3>${htmlEscape(experience.role)}</h3>
          <p class=\"story-card__subhead\">${htmlEscape(experience.company)}</p>
        </div>
        <span class=\"story-card__period\">${htmlEscape(experience.period)}</span>
      </header>
      ${renderList(experience.impact, "story-card__list")}
      <footer class=\"story-card__footer\">
        ${renderChips(experience.tech)}
      </footer>
    </article>
  `,
  )
  .join("");

const netflixRows = resumeData.projects
  .map(
    (project, index) => `
    <article class=\"netflix-card\">
      <span class=\"netflix-card__rank\">S${index + 1} · E1</span>
      <div class=\"netflix-card__content\">
        <header>
          <h3>${htmlEscape(project.name)}</h3>
          <p class=\"netflix-card__tagline\">${htmlEscape(project.tagline)}</p>
        </header>
        <p class=\"netflix-card__description\">${htmlEscape(project.description)}</p>
        <p class=\"netflix-card__metrics\">${htmlEscape(project.metrics)}</p>
        <div class=\"netflix-card__tags\">
          ${renderChips(project.tags)}
        </div>
      </div>
      <a class=\"netflix-card__cta\" href=\"${htmlEscape(project.link)}\" target=\"_blank\" rel=\"noopener noreferrer\">Watch Case</a>
    </article>
  `,
  )
  .join("");

const amazonShelves = resumeData.skills
  .map(
    (skillCategory) => `
    <section class=\"amazon-card\">
      <header>
        <h3>${htmlEscape(skillCategory.category)}</h3>
        <span class=\"amazon-rating\">${(4.7 + Math.random() * 0.3).toFixed(1)} ★</span>
      </header>
      ${renderList(skillCategory.items, "amazon-card__list")}
      <button class=\"amazon-card__cta\">Add to Team</button>
    </section>
  `,
  )
  .join("");

const googleResults = `
  <article class=\"search-result\">
    <a class=\"result-title\" href=\"${htmlEscape(resumeData.contact.website)}\" target=\"_blank\" rel=\"noopener noreferrer\">${htmlEscape(
  `${resumeData.name} — ${resumeData.title}`,
)}</a>
    <p class=\"result-url\">${htmlEscape(resumeData.contact.website.replace("https://", ""))} › profile</p>
    <p class=\"result-snippet\">${htmlEscape(resumeData.summary)}</p>
  </article>
  <article class=\"search-result\">
    <h3 class=\"result-title\">Experience</h3>
    ${renderList(resumeData.experience.map((item) => `${item.role} @ ${item.company} (${item.period})`), "result-list")}
  </article>
  <article class=\"search-result\">
    <h3 class=\"result-title\">Highlights</h3>
    ${renderList(resumeData.highlights, "result-list")}
  </article>
`;

const googleAside = `
  <section class=\"knowledge-card\">
    <h3>${htmlEscape(resumeData.name)}</h3>
    <p class=\"knowledge-card__role\">${htmlEscape(resumeData.title)}</p>
      <ul class=\"knowledge-card__meta\">
        <li><span>Location</span><strong>${htmlEscape(resumeData.contact.location)}</strong></li>
        <li><span>Email</span><a href=\"mailto:${htmlEscape(resumeData.contact.email)}\">${htmlEscape(resumeData.contact.email)}</a></li>
        <li><span>Phone</span><a href=\"tel:${htmlEscape(phoneHref)}\">${htmlEscape(resumeData.contact.phone)}</a></li>
        <li><span>LinkedIn</span><a href=\"${htmlEscape(resumeData.contact.linkedin)}\" target=\"_blank\" rel=\"noopener noreferrer\">Profile</a></li>
      </ul>
    <div class=\"knowledge-card__footer\">
      <p>${htmlEscape(resumeData.education.degree)}</p>
      <p>${htmlEscape(resumeData.education.school)} · ${htmlEscape(resumeData.education.period)}</p>
    </div>
  </section>
  <section class=\"knowledge-card\">
    <h4>Certifications</h4>
    ${renderList(resumeData.certifications, "knowledge-card__list")}
    <h4>Recognitions</h4>
    ${renderList(resumeData.recognitions, "knowledge-card__list")}
    <h4>Interests</h4>
    ${renderList(resumeData.interests, "knowledge-card__list")}
  </section>
`;

const appIcons = apps
  .map(
    (app) => `
    <button
      class=\"app-icon\"
      data-app=\"${app.id}\"
      style=\"--accent:${app.accent}; --surface:${app.surface}; --glyph:${app.glyphGradient};\"
      aria-controls=\"app-${app.id}\"
      aria-expanded=\"false\"
    >
      <span class=\"app-icon__glyph\">${htmlEscape(app.glyph)}</span>
      <span class=\"app-icon__label\">${htmlEscape(app.label)}</span>
      <span class=\"app-icon__subtitle\">${htmlEscape(app.subtitle)}</span>
    </button>
  `,
  )
  .join("");

const appPanels = `
  <section class=\"app-panel\" id=\"app-instagram\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"app-instagram-title\" style=\"--panel-accent:${apps[0].accent};\">
    <header class=\"app-panel__header\">
      <div>
        <p class=\"app-panel__eyebrow\">Portfolio Stories</p>
        <h2 id=\"app-instagram-title\">${htmlEscape(resumeData.name)} — ${htmlEscape(resumeData.title)}</h2>
      </div>
      <button class=\"app-panel__close\" data-close-panel aria-label=\"Close Instagram view\">✕</button>
    </header>
    <div class=\"app-panel__body instagram\">
        <section class=\"instagram-hero\">
          <div class=\"instagram-avatar\">${htmlEscape(initials)}</div>
        <div>
          <p class=\"instagram-handle\">@${htmlEscape(resumeData.name.toLowerCase().replace(/\s+/g, ""))}</p>
          <p class=\"instagram-tagline\">${htmlEscape(resumeData.tagline)}</p>
        </div>
      </section>
      <div class=\"instagram-stories\">
        ${instagramStories}
      </div>
    </div>
  </section>
  <section class=\"app-panel\" id=\"app-netflix\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"app-netflix-title\" style=\"--panel-accent:${apps[1].accent};\">
    <header class=\"app-panel__header\">
      <div>
        <p class=\"app-panel__eyebrow\">Now Streaming</p>
        <h2 id=\"app-netflix-title\">${htmlEscape(resumeData.name)} Originals</h2>
      </div>
      <button class=\"app-panel__close\" data-close-panel aria-label=\"Close Netflix view\">✕</button>
    </header>
    <div class=\"app-panel__body netflix\">
      <p class=\"netflix-intro\">Mini-series of shipped experiences and impact metrics.</p>
      <div class=\"netflix-rows\">
        ${netflixRows}
      </div>
    </div>
  </section>
  <section class=\"app-panel\" id=\"app-amazon\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"app-amazon-title\" style=\"--panel-accent:${apps[2].accent};\">
    <header class=\"app-panel__header\">
      <div>
        <p class=\"app-panel__eyebrow\">Prime Skills</p>
        <h2 id=\"app-amazon-title\">${htmlEscape(resumeData.name)} Storefront</h2>
      </div>
      <button class=\"app-panel__close\" data-close-panel aria-label=\"Close Amazon view\">✕</button>
    </header>
    <div class=\"app-panel__body amazon\">
      <div class=\"amazon-grid\">
        ${amazonShelves}
      </div>
    </div>
  </section>
  <section class=\"app-panel\" id=\"app-google\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"app-google-title\" style=\"--panel-accent:${apps[3].accent};\">
    <header class=\"app-panel__header\">
      <div>
        <p class=\"app-panel__eyebrow\">Search Results</p>
        <h2 id=\"app-google-title\">${htmlEscape(resumeData.name)}</h2>
      </div>
      <button class=\"app-panel__close\" data-close-panel aria-label=\"Close Google view\">✕</button>
    </header>
    <div class=\"app-panel__body google\">
      <div class=\"google-layout\">
        <div>
          ${googleResults}
        </div>
        <aside>
          ${googleAside}
        </aside>
      </div>
    </div>
  </section>
`;

const portfolioPage = `<!doctype html>
<html lang=\"en\">
  <head>
    <meta charset=\"utf-8\" />
    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />
    <title>${htmlEscape(resumeData.name)} · Mobile Portfolio</title>
    <style>
      :root {
        color-scheme: dark;
        font-family: 'Inter', 'Roboto', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
        --bg: #030712;
        --surface: rgba(15, 23, 42, 0.65);
        --surface-strong: rgba(15, 23, 42, 0.85);
        --border: rgba(148, 163, 184, 0.14);
        --text: #f1f5f9;
        --muted: #94a3b8;
      }

      *,
      *::before,
      *::after {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 32px 16px;
        background: radial-gradient(circle at top, #0f172a, #020617 65%);
        color: var(--text);
      }

      .android-shell {
        width: min(360px, 100%);
        border-radius: 36px;
        background: rgba(8, 15, 33, 0.92);
        border: 1px solid rgba(148, 163, 184, 0.25);
        box-shadow: 0 24px 60px rgba(15, 23, 42, 0.45);
        overflow: hidden;
        position: relative;
        backdrop-filter: blur(18px);
      }

      .status-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 20px;
        font-size: 0.72rem;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--muted);
        border-bottom: 1px solid rgba(148, 163, 184, 0.1);
        background: rgba(8, 15, 33, 0.9);
      }

      .profile-banner {
        padding: 24px 24px 16px;
        display: flex;
        align-items: center;
        gap: 16px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.12);
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.18), rgba(45, 212, 191, 0.08));
      }

      .profile-banner__avatar {
        width: 64px;
        height: 64px;
        border-radius: 20px;
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.8), rgba(45, 212, 191, 0.6));
        display: grid;
        place-items: center;
        font-weight: 700;
        font-size: 1.4rem;
        color: #0f172a;
        box-shadow: 0 8px 24px rgba(14, 165, 233, 0.35);
      }

      .profile-banner__meta {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .profile-banner__meta h1 {
        margin: 0;
        font-size: 1.25rem;
      }

      .profile-banner__meta p {
        margin: 0;
        font-size: 0.85rem;
        color: #cbd5f5;
      }

      .home-screen {
        padding: 24px;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 18px;
      }

      .app-icon {
        display: flex;
        flex-direction: column;
        gap: 10px;
        background: var(--surface);
        border-radius: 22px;
        border: 1px solid var(--border);
        padding: 18px 16px;
        color: inherit;
        text-align: left;
        cursor: pointer;
        transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        position: relative;
        isolation: isolate;
      }

      .app-icon::before {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--surface);
        border-radius: inherit;
        mix-blend-mode: screen;
        opacity: 0.35;
        z-index: -1;
      }

      .app-icon::after {
        content: "";
        position: absolute;
        inset: 1px;
        border-radius: 20px;
        border: 1px solid transparent;
        background: linear-gradient(var(--surface), var(--surface)) padding-box, var(--glyph) border-box;
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .app-icon:focus-visible,
      .app-icon:hover {
        transform: translateY(-4px);
        border-color: rgba(255, 255, 255, 0.22);
        box-shadow: 0 12px 30px rgba(15, 23, 42, 0.45);
      }

      .app-icon:hover::after,
      .app-icon:focus-visible::after {
        opacity: 1;
      }

      .app-icon__glyph {
        width: 44px;
        height: 44px;
        border-radius: 16px;
        background: var(--glyph);
        display: grid;
        place-items: center;
        font-weight: 700;
        letter-spacing: 0.08em;
        font-size: 1rem;
      }

      .app-icon__label {
        font-size: 0.95rem;
        font-weight: 600;
      }

      .app-icon__subtitle {
        font-size: 0.78rem;
        color: var(--muted);
      }

      .taskbar {
        padding: 14px 32px 22px;
        display: flex;
        justify-content: center;
        gap: 28px;
        border-top: 1px solid rgba(148, 163, 184, 0.1);
        background: rgba(8, 15, 33, 0.95);
      }

      .taskbar span {
        width: 48px;
        height: 4px;
        background: rgba(148, 163, 184, 0.45);
        border-radius: 999px;
      }

      .panel-overlay {
        position: absolute;
        inset: 0;
        background: rgba(2, 6, 23, 0.88);
        backdrop-filter: blur(14px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.28s ease;
        display: flex;
        align-items: stretch;
        justify-content: center;
      }

      .panel-overlay.is-active {
        opacity: 1;
        pointer-events: auto;
      }

      .app-panel {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        background: rgba(8, 15, 33, 0.94);
        padding-bottom: 18px;
        opacity: 0;
        pointer-events: none;
        transform: translateY(28px);
        transition: opacity 0.32s ease, transform 0.32s ease;
        border-radius: 32px;
        position: absolute;
        inset: 14px;
        border: 1px solid rgba(148, 163, 184, 0.22);
      }

      .app-panel.is-active {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(0);
      }

      .app-panel__header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        padding: 24px 24px 16px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
        background: linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(4, 18, 43, 0.92));
      }

      .app-panel__eyebrow {
        margin: 0 0 6px;
        font-size: 0.7rem;
        text-transform: uppercase;
        letter-spacing: 0.22em;
        color: rgba(226, 232, 240, 0.58);
      }

      .app-panel__header h2 {
        margin: 0;
        font-size: 1.1rem;
      }

      .app-panel__close {
        background: rgba(15, 23, 42, 0.7);
        border: 1px solid rgba(148, 163, 184, 0.24);
        border-radius: 50%;
        width: 36px;
        height: 36px;
        color: rgba(226, 232, 240, 0.88);
        font-size: 0.95rem;
        cursor: pointer;
      }

      .app-panel__body {
        flex: 1;
        overflow-y: auto;
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      .app-panel__body::-webkit-scrollbar {
        width: 6px;
      }

      .app-panel__body::-webkit-scrollbar-thumb {
        background: rgba(148, 163, 184, 0.22);
        border-radius: 999px;
      }

      .instagram-hero {
        display: flex;
        align-items: center;
        gap: 16px;
      }

      .instagram-avatar {
        width: 56px;
        height: 56px;
        border-radius: 20px;
        background: linear-gradient(135deg, #f54ea2, #ff7676, #fbc7d4);
        display: grid;
        place-items: center;
        font-weight: 700;
        color: #0f172a;
      }

      .instagram-handle {
        margin: 0;
        font-weight: 600;
      }

      .instagram-tagline {
        margin: 4px 0 0;
        color: rgba(226, 232, 240, 0.7);
        font-size: 0.82rem;
      }

      .instagram-stories {
        display: flex;
        flex-direction: column;
        gap: 18px;
      }

      .story-card {
        background: rgba(15, 23, 42, 0.78);
        border-radius: 22px;
        border: 1px solid rgba(245, 78, 162, 0.24);
        padding: 18px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        position: relative;
        overflow: hidden;
      }

      .story-card::before {
        content: attr(data-index);
        position: absolute;
        top: -14px;
        right: -4px;
        font-size: 3rem;
        font-weight: 700;
        color: rgba(245, 78, 162, 0.08);
      }

      .story-card__header {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        align-items: flex-start;
      }

      .story-card__subhead {
        margin: 4px 0 0;
        color: rgba(226, 232, 240, 0.7);
        font-size: 0.82rem;
      }

      .story-card__period {
        font-size: 0.75rem;
        color: rgba(226, 232, 240, 0.65);
      }

      .story-card__list {
        margin: 0;
        padding-left: 20px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        color: rgba(226, 232, 240, 0.82);
        font-size: 0.84rem;
      }

      .story-card__footer {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .chip {
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 0.72rem;
        background: rgba(148, 163, 184, 0.18);
        color: rgba(226, 232, 240, 0.9);
      }

      .netflix-intro {
        margin: 0;
        color: rgba(226, 232, 240, 0.72);
        font-size: 0.88rem;
      }

      .netflix-rows {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .netflix-card {
        display: grid;
        grid-template-columns: auto 1fr auto;
        gap: 16px;
        align-items: center;
        background: radial-gradient(circle at top left, rgba(229, 9, 20, 0.25), rgba(8, 15, 33, 0.92));
        border-radius: 20px;
        padding: 18px;
        border: 1px solid rgba(229, 9, 20, 0.32);
      }

      .netflix-card__rank {
        font-size: 0.78rem;
        letter-spacing: 0.12em;
        color: rgba(229, 231, 235, 0.65);
      }

      .netflix-card__tagline {
        margin: 6px 0 0;
        color: rgba(226, 232, 240, 0.76);
        font-size: 0.85rem;
      }

      .netflix-card__description {
        margin: 8px 0;
        font-size: 0.85rem;
        color: rgba(226, 232, 240, 0.82);
      }

      .netflix-card__metrics {
        margin: 0 0 12px;
        font-size: 0.78rem;
        color: rgba(248, 250, 252, 0.58);
        letter-spacing: 0.04em;
      }

      .netflix-card__tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .netflix-card__cta {
        padding: 10px 14px;
        background: rgba(229, 9, 20, 0.82);
        border-radius: 14px;
        color: #f8fafc;
        text-decoration: none;
        font-size: 0.78rem;
        font-weight: 600;
        transition: background 0.2s ease;
      }

      .netflix-card__cta:hover {
        background: rgba(229, 9, 20, 1);
      }

      .amazon-grid {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .amazon-card {
        background: linear-gradient(135deg, rgba(255, 153, 0, 0.12), rgba(8, 15, 33, 0.95));
        border-radius: 20px;
        padding: 18px;
        border: 1px solid rgba(255, 153, 0, 0.28);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .amazon-card header {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
      }

      .amazon-rating {
        font-size: 0.8rem;
        color: rgba(255, 255, 255, 0.72);
      }

      .amazon-card__list {
        margin: 0;
        padding-left: 18px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        color: rgba(226, 232, 240, 0.85);
        font-size: 0.85rem;
      }

      .amazon-card__cta {
        align-self: flex-start;
        background: rgba(255, 153, 0, 0.95);
        border: none;
        color: #0f172a;
        font-weight: 600;
        font-size: 0.78rem;
        padding: 10px 16px;
        border-radius: 999px;
        cursor: pointer;
      }

      .google-layout {
        display: grid;
        gap: 18px;
      }

      .search-result {
        background: rgba(15, 23, 42, 0.76);
        border-radius: 18px;
        border: 1px solid rgba(52, 168, 83, 0.24);
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .result-title {
        color: #8ab4f8;
        font-weight: 600;
        text-decoration: none;
        font-size: 0.88rem;
      }

      .result-title:hover {
        text-decoration: underline;
      }

      .result-url {
        margin: 0;
        font-size: 0.72rem;
        color: rgba(148, 163, 184, 0.78);
      }

      .result-snippet {
        margin: 0;
        font-size: 0.82rem;
        color: rgba(226, 232, 240, 0.82);
      }

      .result-list {
        margin: 0;
        padding-left: 18px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        font-size: 0.82rem;
        color: rgba(226, 232, 240, 0.82);
      }

      .knowledge-card {
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid rgba(52, 168, 83, 0.28);
        border-radius: 18px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .knowledge-card__role {
        margin: 0;
        color: rgba(226, 232, 240, 0.78);
        font-size: 0.85rem;
      }

      .knowledge-card__meta {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 0.82rem;
        color: rgba(226, 232, 240, 0.82);
      }

      .knowledge-card__meta span {
        display: block;
        font-size: 0.7rem;
        color: rgba(148, 163, 184, 0.75);
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      .knowledge-card__meta a {
        color: #8ab4f8;
        text-decoration: none;
      }

      .knowledge-card__meta a:hover {
        text-decoration: underline;
      }

      .knowledge-card__footer {
        font-size: 0.78rem;
        color: rgba(226, 232, 240, 0.7);
      }

      .knowledge-card__list {
        margin: 0;
        padding-left: 18px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        font-size: 0.78rem;
        color: rgba(226, 232, 240, 0.82);
      }

      @media (max-width: 420px) {
        body {
          padding: 12px;
        }

        .android-shell {
          border-radius: 28px;
        }

        .home-screen {
          padding: 20px;
          gap: 14px;
        }

        .app-panel {
          inset: 8px;
        }
      }
    </style>
  </head>
  <body>
    <div class=\"android-shell\">
      <div class=\"status-bar\">
        <span data-clock>11:45</span>
        <span>5G · 98%</span>
      </div>
      <header class=\"profile-banner\">
        <div class=\"profile-banner__avatar\">${htmlEscape(initials)}</div>
        <div class=\"profile-banner__meta\">
          <h1>${htmlEscape(resumeData.name)}</h1>
          <p>${htmlEscape(resumeData.title)}</p>
          <p>${htmlEscape(resumeData.tagline)}</p>
        </div>
      </header>
      <main class=\"home-screen\">
        ${appIcons}
      </main>
      <footer class=\"taskbar\">
        <span></span>
      </footer>
      <div class=\"panel-overlay\" aria-hidden=\"true\">
        ${appPanels}
      </div>
    </div>
    <script>
      (() => {
        const overlay = document.querySelector('.panel-overlay');
        if (!overlay) return;
        const panels = Array.from(overlay.querySelectorAll('.app-panel'));
        const icons = Array.from(document.querySelectorAll('.app-icon'));
        const updateClock = () => {
          const clock = document.querySelector('[data-clock]');
          if (!clock) return;
          const now = new Date();
          const hours = now.getHours();
          const minutes = now.getMinutes().toString().padStart(2, '0');
          const displayHour = hours % 12 || 12;
          const meridiem = hours >= 12 ? 'PM' : 'AM';
          const formatted = displayHour + ':' + minutes + ' ' + meridiem;
          clock.textContent = formatted;
        };
        updateClock();
        setInterval(updateClock, 60000);

        const closePanels = () => {
          overlay.classList.remove('is-active');
          panels.forEach((panel) => panel.classList.remove('is-active'));
          icons.forEach((icon) => icon.setAttribute('aria-expanded', 'false'));
        };

        icons.forEach((icon) => {
          icon.addEventListener('click', () => {
            const appId = icon.getAttribute('data-app');
            const target = appId ? overlay.querySelector('#app-' + appId) : null;
            if (!target) return;
            panels.forEach((panel) => panel.classList.remove('is-active'));
            target.classList.add('is-active');
            overlay.classList.add('is-active');
            icons.forEach((btn) => btn.setAttribute('aria-expanded', btn === icon ? 'true' : 'false'));
          });
        });

        overlay.addEventListener('click', (event) => {
          if (event.target === overlay) {
            closePanels();
          }
        });

        overlay.querySelectorAll('[data-close-panel]').forEach((button) => {
          button.addEventListener('click', closePanels);
        });

        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape') {
            closePanels();
          }
        });
      })();
    </script>
  </body>
</html>`;

export default portfolioPage;

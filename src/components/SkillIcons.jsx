// Crisp inline SVG brand/tech marks for all 35 skills in portfolioData.skills

function GlyphBadge({ text, bg = '#0E0E0E', fg = '#FFFFFF', size = 'text-[10px]' }) {
  return (
    <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="9" fill={bg} />
      <text
        x="18"
        y="21.5"
        textAnchor="middle"
        fill={fg}
        fontFamily="JetBrains Mono, monospace"
        fontWeight="700"
        fontSize={size === 'sm' ? '9' : size === 'xs' ? '7.5' : '11'}
      >
        {text}
      </text>
    </svg>
  )
}

function HexBadge({ text, fill, fg = '#FFFFFF' }) {
  return (
    <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
      <polygon points="18,2 32,10 32,26 18,34 4,26 4,10" fill={fill} />
      <text
        x="18"
        y="21.5"
        textAnchor="middle"
        fill={fg}
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize={text.length > 2 ? '10' : '12.5'}
      >
        {text}
      </text>
    </svg>
  )
}

export const SKILL_META = {
  Java: {
    shortLabel: 'Java',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <path d="M14 9c1.5-2-1-3.8.5-5.5M19 8.5c1.6-1.8-.8-3.4.6-5.2" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M10 15h13v7a6.5 6.5 0 0 1-13 0v-7z" fill="#2563EB" />
        <path d="M23 16.5h2.5a2.5 2.5 0 0 1 0 5H23" stroke="#2563EB" strokeWidth="2" fill="none" />
        <ellipse cx="16.5" cy="29.5" rx="9" ry="2.2" fill="#EA580C" opacity="0.9" />
      </svg>
    ),
  },
  C: {
    shortLabel: 'C',
    render: () => <HexBadge text="C" fill="#1D4ED8" />,
  },
  'C++': {
    shortLabel: 'C++',
    render: () => <HexBadge text="C++" fill="#0369A1" />,
  },
  'JavaScript (ES6+)': {
    shortLabel: 'JavaScript',
    render: () => <GlyphBadge text="JS" bg="#F7DF1E" fg="#111111" />,
  },
  SQL: {
    shortLabel: 'SQL',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <ellipse cx="18" cy="9" rx="11" ry="4" fill="#3B82F6" />
        <path d="M7 9v7c0 2.2 4.9 4 11 4s11-1.8 11-4V9" fill="#2563EB" />
        <path d="M7 16v7c0 2.2 4.9 4 11 4s11-1.8 11-4v-7" fill="#1D4ED8" />
        <path d="M7 23v4c0 2.2 4.9 4 11 4s11-1.8 11-4v-4" fill="#1E40AF" />
        <ellipse cx="18" cy="9" rx="11" ry="4" fill="#60A5FA" />
      </svg>
    ),
  },
  'Spring Boot': {
    shortLabel: 'Spring Boot',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <polygon points="18,2 32,10 32,26 18,34 4,26 4,10" fill="#6DB33F" />
        <circle cx="18" cy="18" r="6.5" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
        <line x1="18" y1="9.5" x2="18" y2="17.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  'Spring MVC': {
    shortLabel: 'Spring MVC',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#6DB33F" />
        <path d="M11 23c2-9 9-12 14-12-1 8-6 13-14 12z" fill="#FFFFFF" />
        <circle cx="13" cy="23" r="1.5" fill="#6DB33F" />
      </svg>
    ),
  },
  'Spring Security': {
    shortLabel: 'Spring Security',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <path d="M18 3L6 8v9c0 8 5.2 13.8 12 16 6.8-2.2 12-8 12-16V8L18 3z" fill="#5FA134" />
        <path d="M14.5 18.5l2.5 2.5 5-5.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  'RESTful Web Services': {
    shortLabel: 'REST APIs',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="2" y="2" width="32" height="32" rx="9" fill="#0F172A" />
        <circle cx="11" cy="18" r="3" fill="#38BDF8" />
        <circle cx="25" cy="11" r="3" fill="#22C55E" />
        <circle cx="25" cy="25" r="3" fill="#818CF8" />
        <line x1="13.5" y1="16.8" x2="22.5" y2="12.2" stroke="#94A3B8" strokeWidth="1.6" />
        <line x1="13.5" y1="19.2" x2="22.5" y2="23.8" stroke="#94A3B8" strokeWidth="1.6" />
      </svg>
    ),
  },
  'Hibernate (JPA)': {
    shortLabel: 'Hibernate',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <polygon points="8,6 18,6 14,16 4,16" fill="#59666C" />
        <polygon points="22,20 32,20 28,30 18,30" fill="#59666C" />
        <polygon points="18,6 28,16 18,30 14,16" fill="#BCAE79" />
      </svg>
    ),
  },
  JWT: {
    shortLabel: 'JWT',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#111111" />
        <g strokeWidth="2.4" strokeLinecap="round">
          <line x1="18" y1="7" x2="18" y2="13" stroke="#FFFFFF" />
          <line x1="18" y1="23" x2="18" y2="29" stroke="#FFFFFF" />
          <line x1="8.5" y1="12.5" x2="13.5" y2="15.5" stroke="#FB015B" />
          <line x1="22.5" y1="20.5" x2="27.5" y2="23.5" stroke="#FB015B" />
          <line x1="27.5" y1="12.5" x2="22.5" y2="15.5" stroke="#00B9F1" />
          <line x1="13.5" y1="20.5" x2="8.5" y2="23.5" stroke="#D63AFF" />
        </g>
      </svg>
    ),
  },
  'Swagger (OpenAPI)': {
    shortLabel: 'Swagger',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#85EA2D" />
        <text x="18" y="22.5" textAnchor="middle" fill="#173647" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="12">
          {'{ }'}
        </text>
      </svg>
    ),
  },
  'Java Servlets': {
    shortLabel: 'Servlets',
    render: () => <GlyphBadge text="SRV" bg="#EA580C" size="sm" />,
  },
  JSP: {
    shortLabel: 'JSP',
    render: () => <GlyphBadge text="JSP" bg="#C2410C" size="sm" />,
  },
  JDBC: {
    shortLabel: 'JDBC',
    render: () => <GlyphBadge text="JDBC" bg="#1E40AF" size="xs" />,
  },
  'React.js': {
    shortLabel: 'React',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="2.8" fill="#06B6D4" />
        <ellipse cx="18" cy="18" rx="14" ry="5.5" fill="none" stroke="#06B6D4" strokeWidth="1.7" />
        <ellipse cx="18" cy="18" rx="14" ry="5.5" fill="none" stroke="#06B6D4" strokeWidth="1.7" transform="rotate(60 18 18)" />
        <ellipse cx="18" cy="18" rx="14" ry="5.5" fill="none" stroke="#06B6D4" strokeWidth="1.7" transform="rotate(120 18 18)" />
      </svg>
    ),
  },
  HTML5: {
    shortLabel: 'HTML5',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <polygon points="6,4 30,4 28,28 18,32 8,28" fill="#E34F26" />
        <text x="18" y="22" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="13">
          5
        </text>
      </svg>
    ),
  },
  CSS3: {
    shortLabel: 'CSS3',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <polygon points="6,4 30,4 28,28 18,32 8,28" fill="#1572B6" />
        <text x="18" y="22" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="13">
          3
        </text>
      </svg>
    ),
  },
  'Bootstrap 5': {
    shortLabel: 'Bootstrap',
    render: () => <GlyphBadge text="B" bg="#7952B3" />,
  },
  MySQL: {
    shortLabel: 'MySQL',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="2" y="2" width="32" height="32" rx="9" fill="#00758F" />
        <path d="M9 24c2-8 7-13 14-12 2.5.4 4.5 2.5 5 5-3-1.5-6-1.2-8.5 1.2-2.2 2.2-2.8 4.8-2.5 5.8" stroke="#F29111" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <circle cx="22.5" cy="14.5" r="1.4" fill="#FFFFFF" />
      </svg>
    ),
  },
  TiDB: {
    shortLabel: 'TiDB',
    render: () => <HexBadge text="Ti" fill="#E30C34" />,
  },
  'Firebase Cloud Messaging (FCM)': {
    shortLabel: 'Firebase',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <polygon points="8,27 12,6 19,17" fill="#FFA000" />
        <polygon points="8,27 25,11 28,27 18,32" fill="#FFCA28" />
        <polygon points="8,27 18,16 25,11" fill="#F57C00" />
      </svg>
    ),
  },
  Brevo: {
    shortLabel: 'Brevo',
    render: () => <GlyphBadge text="Br" bg="#0B996E" />,
  },
  Flyway: {
    shortLabel: 'Flyway',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="2" y="2" width="32" height="32" rx="9" fill="#CC0200" />
        <path d="M9 22l9-10 9 10-9-3.5z" fill="#FFFFFF" />
      </svg>
    ),
  },
  Docker: {
    shortLabel: 'Docker',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <g fill="#2496ED">
          <rect x="10" y="13" width="4" height="4" rx="0.6" />
          <rect x="15" y="13" width="4" height="4" rx="0.6" />
          <rect x="20" y="13" width="4" height="4" rx="0.6" />
          <rect x="15" y="8" width="4" height="4" rx="0.6" />
          <path d="M5 19h23c1.5 0 2.8-1 3.3-2.3 1.2.4 2 .2 2.4-.5-.7-.9-2-.9-3-.5-.4-1.3-1-2.2-1.8-2.6-.5 1-.2 2.5.4 3.4-.7.4-1.8.6-3 .6H5c0 6.5 4.8 11 11.5 11 7.2 0 12.2-3.5 14-9.1H5z" />
        </g>
      </svg>
    ),
  },
  Git: {
    shortLabel: 'Git',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="6" y="6" width="24" height="24" rx="5" fill="#F05032" transform="rotate(45 18 18)" />
        <circle cx="15" cy="14" r="2.1" fill="#FFFFFF" />
        <circle cx="22" cy="18" r="2.1" fill="#FFFFFF" />
        <circle cx="15" cy="23" r="2.1" fill="#FFFFFF" />
        <path d="M15 14v9M15 14l7 4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  GitHub: {
    shortLabel: 'GitHub',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#181717" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18 8.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.5-1.1-4.5-4.8 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.5 1 2.6 0 3.7-2.3 4.6-4.5 4.8.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5a9.5 9.5 0 0 0-3-18.5z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  'GitHub Actions': {
    shortLabel: 'Actions',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="2" y="2" width="32" height="32" rx="9" fill="#2088FF" />
        <polygon points="15,11 25,18 15,25" fill="#FFFFFF" />
      </svg>
    ),
  },
  'Apache Maven': {
    shortLabel: 'Maven',
    render: () => <GlyphBadge text="Mvn" bg="#C71A36" size="sm" />,
  },
  'JUnit 5': {
    shortLabel: 'JUnit 5',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="2" y="2" width="32" height="32" rx="9" fill="#25A162" />
        <path d="M11 19l4.5 4.5 9.5-10" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  k6: {
    shortLabel: 'k6',
    render: () => <GlyphBadge text="k6" bg="#7D64FF" />,
  },
  Postman: {
    shortLabel: 'Postman',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#FF6C37" />
        <path d="M12 22l11-11-3 9-8 2z" fill="#FFFFFF" />
      </svg>
    ),
  },
  Render: {
    shortLabel: 'Render',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect x="2" y="2" width="32" height="32" rx="9" fill="#0E0E0E" />
        <path d="M11 24V12h7.5a4.5 4.5 0 0 1 0 9H15l6 3" stroke="#46E3B7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  Railway: {
    shortLabel: 'Railway',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#13111C" />
        <path d="M10 21h16M12 16h12a4 4 0 0 1 4 4v1H10a4 4 0 0 1 2-5z" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  Linux: {
    shortLabel: 'Linux',
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#FDE047" />
        <ellipse cx="18" cy="19" rx="7" ry="10" fill="#18181B" />
        <ellipse cx="18" cy="21" rx="4.5" ry="6.5" fill="#FFFFFF" />
        <circle cx="15.8" cy="13.5" r="1.2" fill="#FFFFFF" />
        <circle cx="20.2" cy="13.5" r="1.2" fill="#FFFFFF" />
        <polygon points="15.5,16 20.5,16 18,18.2" fill="#F97316" />
      </svg>
    ),
  },
}

export function SkillLogo({ name, className = 'w-9 h-9' }) {
  const entry = SKILL_META[name]
  return (
    <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
      {entry ? entry.render() : <GlyphBadge text={name.slice(0, 3).toUpperCase()} />}
    </span>
  )
}

export function getShortSkillLabel(name) {
  return SKILL_META[name]?.shortLabel || name
}

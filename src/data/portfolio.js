export const portfolioData = {
  brand: 'Ankit Kumar',
  resumeUrl: '/resume.pdf',

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ],

  socialLinks: {
    github: 'https://github.com/Ankit-KDs',
    linkedin: 'https://www.linkedin.com/in/ankitkumar0917/',
    leetcode: 'https://leetcode.com/u/ankit9884/',
    email: 'ak30kr02@gmail.com',
    mailto: 'mailto:ak30kr02@gmail.com',
  },

  hero: {
    status: 'Open to SDE & Java Backend Roles',
    name: 'Ankit Kumar',
    roles: [
      'Java Backend Developer',
      'Spring Boot & REST API Engineer',
      'DSA & Problem-Solving Enthusiast',
      'Full-Stack Developer',
    ],
    subtitle:
      'Building secure, scalable backend systems with Java, Spring Boot, and MySQL—focused on clean architecture and algorithmic problem solving.',
    location: 'India (Open to Relocation & Remote)',
    profileImage: '/profile.png',
    ctas: {
      primary: { label: 'View Projects', href: '#projects' },
      secondary: { label: 'Download Resume', href: '/resume.pdf' },
      tertiary: { label: 'Get in Touch', href: '#contact' },
    },
  },

  stats: [
    {
      id: 'leetcode',
      value: 150,
      suffix: '+',
      label: 'LeetCode Problems Solved',
      href: 'https://leetcode.com/u/ankit9884/',
    },
    {
      id: 'projects',
      value: 4,
      suffix: '',
      label: 'Full-Stack Projects',
    },
    {
      id: 'deployments',
      value: 2,
      suffix: '',
      label: 'Live Cloud Deployments',
    },
  ],

  about: {
    heading: 'About Me',
    paragraphs: [
      "I'm Ankit Kumar, a Java Backend and Full-Stack Developer focused on building reliable, scalable web applications. I enjoy breaking down complex problems into structured software—working through algorithmic logic and edge cases on pen and paper before writing code.",
      "My core stack centers on Java, Spring Boot, Spring Security, JWT, Hibernate (JPA), RESTful APIs, and MySQL, backed by hands-on deployment experience with Docker, Render, and Railway. I'm currently targeting entry-level Software Engineer (SDE) and Java Backend Developer roles.",
    ],
  },

  projects: [
    {
      id: 'pricematrix',
      featured: true,
      title: 'PriceMatrix — B2B Pricing & Quotation Engine',
      shortTitle: 'PriceMatrix',
      statusBadge: 'Live on Render & TiDB',
      isLive: true,
      liveUrl: 'https://pricematrix-lx7v.onrender.com',
      githubUrl: 'https://github.com/Ankit-KDs/PriceMatrix',
      flow: ['Quote rules', '15% margin cap', 'Row lock', 'Checkout'],
      previews: [
        { src: '/projects/PriceMatrix.png', label: 'Dashboard' },
      ],
      techStack: [
        'Java 17+',
        'Spring Boot',
        'MySQL / TiDB',
        'Flyway',
        'HikariCP',
        'Docker',
        'k6',
      ],
      summary:
        'A Spring Boot B2B pricing and checkout engine built for deterministic multi-rule quoting, strict financial precision, and safe high-concurrency promo redemptions.',
      highlights: [
        'Built a stacked rule engine (bulk, customer tier, and promo codes) with an enforced 15% margin protection cap and BigDecimal (HALF_UP) precision.',
        'Prevented coupon overselling under concurrent checkouts using native SQL pessimistic row locking (SELECT ... FOR UPDATE), verified with a live 50-request concurrency test (0 oversells).',
        'Load-tested with k6 (30 VUs, 11,379 requests) and tuned HikariCP pooling (10 → 30), cutting p95 latency from 432.68ms to 74.56ms and doubling throughput to 162.37 req/s at 0% error rate.',
        'Automated Flyway migrations, GitHub Actions CI, Swagger docs, and Docker deployment on Render + TiDB Cloud.',
      ],
    },
    {
      id: 'red404',
      featured: false,
      title: 'RED404 (BloodRed404)',
      shortTitle: 'RED404',
      statusBadge: 'Live on Render & Railway',
      isLive: true,
      liveUrl: 'https://bloodred404.onrender.com/',
      githubUrl: null,
      flow: ['Request', 'Nearby donors', 'Alerts'],
      previews: [
        { src: '/projects/red4041.png', label: 'Home' },
        { src: '/projects/red4042.png', label: 'Donor Dashboard' },
        { src: '/projects/red4043.png', label: 'Hospital Dashboard' },
      ],
      techStack: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'JWT',
        'Hibernate (JPA)',
        'MySQL',
        'TiDB',
        'Firebase Cloud Messaging (FCM)',
        'Brevo',
      ],
      summary:
        'A full-stack emergency donor-matching platform that connects blood requesters with nearby eligible donors in real time using geolocation filtering and automated multi-channel alerts.',
      highlights: [
        'Designed stateless, role-based authentication and API protection using Spring Security and JWT.',
        'Implemented proximity-based donor matching using the Haversine distance formula to surface nearby matches quickly.',
        'Built automated SOS outreach combining Firebase Cloud Messaging (FCM) push notifications and Brevo email alerts.',
        'Deployed and maintained live cloud builds on Render and Railway backed by MySQL/TiDB.',
      ],
    },
    {
      id: 'collaborative-learning-platform',
      featured: false,
      title: 'Collaborative Learning Platform',
      shortTitle: 'Learning Platform',
      statusBadge: 'Open Source on GitHub',
      isLive: false,
      liveUrl: null,
      githubUrl: 'https://github.com/Ankit-KDs/Collaborative-Learning-Platform',
      flow: ['Student needs help', 'Peer match', 'Study group', 'AI quiz'],
      previews: [
        { src: '/projects/collab1.png', label: 'Home' },
        { src: '/projects/collab2.png', label: 'Admin Console' },
        { src: '/projects/collab3.png', label: 'Faculty Portal' },
      ],
      techStack: [
        'Python',
        'Flask',
        'Flask-SQLAlchemy',
        'Flask-Login',
        'Flask-WTF',
        'SQLite',
        'PostgreSQL',
        'Bootstrap 5',
        'scikit-learn',
        'Chart.js',
        'pytest',
      ],
      summary:
        'AI-powered peer learning platform for college students, built with Flask. It matches weak students with strong classmates, enables consent-based private chats and study groups, and resolves doubts through ranked peer answers, teacher verification, duplicate detection, and personalized study quizzes and learning paths.',
      highlights: [
        'Built with Flask App Factory architecture, Flask-Login authentication, PBKDF2 password hashing, and Flask-WTF CSRF protection.',
        'Implemented Greedy Bipartite Matching with dynamic load balancing to pair weak students with strong classmates, alongside consent-based 1-to-1 chats and study groups.',
        'Built a doubt resolution forum featuring Merge-Sort answer ranking, faculty verification, KMP pattern search, and duplicate detection using normalized SHA-256 and TF-IDF cosine similarity (scikit-learn).',
        'Built Socratic study hints, dynamic 5-question multiple-choice quizzes, and personalized learning paths.',
        'Added Aho-Corasick content moderation, sliding-window login rate limiting, security headers, and an audited /admin analytics center backed by SQLite/PostgreSQL and Chart.js.',
      ],
    },
    {
      id: 'smart-city-complaints',
      featured: false,
      title: 'Smart-City Complaint Management System',
      shortTitle: 'Smart-City Portal',
      statusBadge: 'Refining for GitHub Release',
      isLive: false,
      liveUrl: null,
      githubUrl: null,
      flow: ['Submit complaint', 'Track', 'Manage'],
      previews: [
        { src: '/projects/smart1.png', label: 'Home' },
        { src: '/projects/smart2.png', label: 'Dashboard' },
        { src: '/projects/smart3.png', label: 'Register Complaint' },
      ],
      techStack: [
        'Java Servlets',
        'JSP',
        'JDBC',
        'MySQL',
        'HTML5',
        'CSS3',
        'Bootstrap 5',
        'JavaScript',
      ],
      summary:
        'A full-stack civic grievance portal allowing citizens to submit, track, and manage municipal complaints through a structured database-backed workflow.',
      highlights: [
        'Built server-side request handling and MySQL persistence using Java Servlets, JSP, and JDBC.',
        'Created a responsive interface with Bootstrap 5 and JavaScript for complaint submission and status tracking.',
        'Designed clean database-backed workflows for organizing and updating municipal grievances.',
      ],
    },
  ],

  skills: [
    {
      id: 'languages',
      category: 'Languages',
      items: ['Java', 'C', 'C++', 'Python', 'JavaScript (ES6+)', 'SQL'],
    },
    {
      id: 'backend-security',
      category: 'Backend & Security',
      items: [
        'Spring Boot',
        'Spring MVC',
        'Spring Security',
        'RESTful Web Services',
        'Hibernate (JPA)',
        'JWT',
        'Flask',
        'Java Servlets',
        'JSP',
        'JDBC',
      ],
    },
    {
      id: 'frontend',
      category: 'Frontend',
      items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap 5'],
    },
    {
      id: 'databases-messaging',
      category: 'Databases & Messaging',
      items: ['MySQL', 'TiDB', 'Firebase Cloud Messaging (FCM)', 'Brevo'],
    },
    {
      id: 'cloud-tools',
      category: 'Cloud, Build & Tools',
      items: [
        'Docker',
        'Git',
        'GitHub',
        'Apache Maven',
        'Postman',
        'Render',
        'Railway',
        'Linux',
        'VS Code',
      ],
    },
  ],

  achievements: [
    {
      id: 'nptel-java',
      title: 'NPTEL — Programming in Java',
      badges: ['Elite', 'Silver'],
      meta: 'IIT Kharagpur · Jan–Apr 2026',
      description:
        'Earned the NPTEL Elite & Silver certification from IIT Kharagpur upon completing the 12-week Programming in Java course.',
      certificateUrl: '/JAVA%20certificate%20NPTEL.pdf',
    },
    {
      id: 'saylor-python',
      title: 'CS105: Introduction to Python',
      badges: ['Saylor University', 'IACET Accredited'],
      meta: 'June 2026 · 41 Hours',
      description:
        'Completed Saylor University’s CS105: Introduction to Python certification course covering core Python programming.',
      certificateUrl: '/Python_certificate_86%25.pdf',
    },
    {
      id: 'codequest',
      title: 'HackerRank CodeQuest 2026',
      badges: ['Completed'],
      meta: 'May 2026',
      description: 'Completed the coding challenge (May 2026).',
      certificateUrl: null,
    },
    {
      id: 'red404-deployment',
      title: 'Live Production Deployment',
      badges: ['Live Cloud Build'],
      meta: 'Render & Railway',
      description:
        'Independently built and deployed the RED404 emergency donor-matching platform live on Render and Railway.',
      certificateUrl: null,
    },
  ],

  contact: {
    heading: 'Get in Touch',
    copy: 'Open to Software Engineer (SDE) and Java Backend Developer roles, technical internships, and engineering collaborations. Feel free to reach out via email or LinkedIn—I typically reply within a day.',
    email: 'ak30kr02@gmail.com',
  },

  footer: {
    text: '© 2026 Ankit Kumar.',
  },
}

/* ==========================================================================
   Praveen Nagarajan — Associate Software Engineer Portfolio Interactivity
   ========================================================================== */

(() => {
  'use strict';

  // --- Resume-Backed API Data (sensitive PII like Passport No. & DOB omitted) ---
  const API_DATA = {
    profile: {
      name: 'Praveen Nagarajan',
      displayName: 'Praveen N',
      role: 'Associate Software Engineer',
      experience: '2 Years (Incl. Internship)',
      location: 'Dubai, United Arab Emirates',
      availability: 'Immediate Joiner',
      visaStatus: 'UAE Visit Visa',
      languages: ['English', 'Tamil'],
      contact: {
        email: 'm.n.praveen389@gmail.com',
        phone: '+971 558302685',
        github: 'https://github.com/mnpraveen05',
        linkedin: 'https://linkedin.com/in/praveen-nagarajan-b56581231'
      }
    },
    skills: {
      languages: ['Java 8', 'Java 11', 'Java 17', 'Java 21', 'SQL'],
      coreJava: ['OOP', 'Collections', 'Streams API', 'Multithreading', 'Virtual Threads'],
      frameworks: [
        'Spring Boot',
        'Spring MVC',
        'Spring Data JPA',
        'Hibernate',
        'Spring Security',
        'Spring Cloud'
      ],
      databasesAndMessaging: ['PostgreSQL', 'MySQL', 'MariaDB', 'Redis', 'RabbitMQ'],
      toolsAndTesting: ['Git', 'GitHub', 'Maven', 'Gradle', 'Docker', 'Postman', 'JUnit', 'Mockito', 'Agile/Scrum']
    },
    experience: [
      {
        company: 'Zunoulabs Private Limited',
        role: 'Associate Software Engineer',
        period: '03/2026 - 08/2026',
        location: 'Chennai, TN',
        highlights: [
          'Built scalable REST APIs and microservices using Java 17 & Spring Boot',
          'Optimized SQL queries & DTO projections in JPA/Hibernate to reduce API latency',
          'Implemented Spring Security, JWT auth, @ControllerAdvice validation & SLF4J logging'
        ]
      },
      {
        company: 'Bautomate',
        role: 'Associate Software Engineer',
        period: '09/2024 - 07/2025',
        location: 'Madurai, TN',
        highlights: [
          'Developed backend APIs for a Document Management System in Spring Boot',
          'Secured endpoints using JWT & Role-Based Access Control (RBAC)',
          'Designed PostgreSQL schemas; fixed bugs & added JUnit/Mockito unit tests'
        ]
      },
      {
        company: 'RealSports.AI',
        role: 'Java Developer Intern',
        period: '09/2023 - 04/2024',
        location: 'Chennai, TN',
        highlights: [
          'Supported backend modules & bug fixes using Core Java, Spring Boot & Hibernate',
          'Handled user data validation, DB scripts, JUnit tests, Postman & Git'
        ]
      }
    ],
    projects: [
      {
        name: 'MailSenseAI — Email Classifier',
        stack: ['Spring Boot', 'Java 17', 'Virtual Threads', 'LLM APIs'],
        categories: ['Support', 'Billing', 'Sales', 'Spam'],
        summary: 'Auto-categorizes incoming emails via LLM APIs and lightweight Java Virtual Threads.'
      },
      {
        name: 'E-Commerce Backend System',
        stack: ['Spring Boot', 'Hibernate', 'JWT', 'PostgreSQL'],
        modules: ['Auth', 'Product Catalog', 'Cart', 'Orders'],
        summary: 'Built REST APIs with JWT authentication and transactional JPA persistence.'
      }
    ],
    education: [
      {
        degree: 'B.E. in Computer Science & Engineering',
        institution: 'CCET, Anna University',
        year: 2021
      },
      {
        certification: 'Core Java & Web Technologies',
        institution: 'QSpiders Institute, Chennai',
        year: 2023
      }
    ],
    health: {
      status: 'UP',
      service: 'praveen-portfolio-api',
      javaVersion: '21 (LTS)',
      framework: 'Spring Boot 3.x (Simulated Console)',
      availability: 'IMMEDIATE_JOINER',
      location: 'Dubai, UAE',
      components: {
        coreJava: { status: 'UP' },
        springBoot: { status: 'UP' },
        postgresql: { status: 'UP' },
        docker: { status: 'UP' }
      }
    }
  };

  const ENDPOINT_URLS = {
    profile: 'https://praveen.java/api/v1/profile',
    skills: 'https://praveen.java/api/v1/skills',
    experience: 'https://praveen.java/api/v1/experience',
    projects: 'https://praveen.java/api/v1/projects',
    education: 'https://praveen.java/api/v1/education',
    health: 'https://praveen.java/actuator/health'
  };

  const HERO_JSON_OBJ = {
    name: 'Praveen N',
    role: 'Associate Software Engineer',
    experience: '2 years (incl. internship)',
    stack: ['Java 17/21', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker'],
    security: ['Spring Security', 'JWT', 'RBAC'],
    location: 'Dubai, UAE',
    available: true
  };

  const HERO_CURL_TEXT = `# Fetch developer profile
curl -X GET https://praveen.java/api/v1/developer/profile \\
  -H "Accept: application/json"

# Response: HTTP/1.1 200 OK
# Content-Type: application/json
# Status: Immediate Joiner (Dubai, UAE)

# Quick ping
curl -s https://praveen.java/actuator/health
# -> {"status":"UP","availability":"IMMEDIATE_JOINER"}`;

  // --- Project Modal Architecture Details ---
  const PROJECT_DETAILS = {
    mailsense: {
      type: 'Key Project · AI & Concurrency',
      title: 'MailSenseAI — Email Classifier',
      overview:
        'A Spring Boot email classification backend that routes incoming emails into Support, Billing, Sales, or Spam categories by integrating external LLM APIs with Java Virtual Threads for high-concurrency I/O handling.',
      architecture: ['Email Ingestion API', 'Virtual Thread Executor', 'LLM Classifier Client', 'Structured Category Response'],
      highlights: [
        'Uses lightweight Virtual Threads to handle concurrent blocking LLM HTTP calls efficiently without exhausting platform thread pools.',
        'Cleanly categorizes messages into four operational buckets: Support, Billing, Sales, and Spam.',
        'Separates REST controller validation, classification orchestration, and external API client concerns.'
      ],
      endpoints: [
        { method: 'POST', path: '/api/v1/emails/classify', desc: 'Classify a single email payload (illustrative)' },
        { method: 'POST', path: '/api/v1/emails/classify/batch', desc: 'Concurrent batch classification via Virtual Threads (illustrative)' },
        { method: 'GET', path: '/actuator/health', desc: 'Service liveness & readiness probe' }
      ],
      stack: ['Spring Boot', 'Java 17', 'Virtual Threads', 'LLM APIs', 'REST API'],
      link: 'https://github.com/mnpraveen05',
      linkLabel: 'View GitHub Profile ↗'
    },
    ecommerce: {
      type: 'Key Project · Core Backend & JPA',
      title: 'E-Commerce Backend System',
      overview:
        'A relational backend system built with Spring Boot, Hibernate/JPA, PostgreSQL, and JWT authentication covering user auth, product catalog browsing, shopping cart management, and transactional order placement.',
      architecture: ['REST Client', 'Spring Security + JWT', 'Transactional Service Layer', 'PostgreSQL + Hibernate'],
      highlights: [
        'Stateless JWT authentication protecting cart, checkout, and order endpoints.',
        'Transactional JPA boundaries ensuring consistent order creation and data integrity.',
        'Normalized relational modeling in PostgreSQL for users, products, carts, and orders.'
      ],
      endpoints: [
        { method: 'POST', path: '/api/v1/auth/login', desc: 'Authenticate user and issue JWT token (illustrative)' },
        { method: 'GET', path: '/api/v1/products', desc: 'Browse product catalog (illustrative)' },
        { method: 'POST', path: '/api/v1/cart/items', desc: 'Add/update items in authenticated cart (illustrative)' },
        { method: 'POST', path: '/api/v1/orders', desc: 'Create order within @Transactional scope (illustrative)' }
      ],
      stack: ['Spring Boot', 'Hibernate', 'Spring Data JPA', 'JWT', 'PostgreSQL'],
      link: 'https://github.com/mnpraveen05',
      linkLabel: 'View GitHub Profile ↗'
    },
    dms: {
      type: 'Work Highlight · Bautomate (09/2024 – 07/2025)',
      title: 'Document Management System API',
      overview:
        'Backend engineering contributions during my Associate Software Engineer role at Bautomate — building REST APIs for a Document Management System with JWT & Role-Based Access Control (RBAC), PostgreSQL schema design, bug fixing, and JUnit/Mockito testing.',
      architecture: ['Web Application', 'JWT + RBAC Filter', 'Spring Boot DMS APIs', 'PostgreSQL Schema'],
      highlights: [
        'Enforced Role-Based Access Control (RBAC) alongside stateless JWT validation across protected endpoints.',
        'Designed PostgreSQL relational schemas tailored for document metadata and access workflows.',
        'Improved reliability by fixing defects and expanding automated test coverage with JUnit & Mockito.'
      ],
      endpoints: [
        { method: 'POST', path: '/api/v1/auth/token', desc: 'Stateless JWT login flow (illustrative)' },
        { method: 'GET', path: '/api/v1/documents', desc: 'Role-scoped document listing (illustrative)' },
        { method: 'POST', path: '/api/v1/documents', desc: 'Upload/register document metadata (illustrative)' }
      ],
      stack: ['Spring Boot', 'Spring Security', 'JWT', 'RBAC', 'PostgreSQL', 'JUnit', 'Mockito'],
      link: '#experience',
      linkLabel: 'Back to Experience ↓'
    }
  };

  // --- Helpers ---
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightJson(obj) {
    const raw = JSON.stringify(obj, null, 2);
    const escaped = escapeHtml(raw);
    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      (match) => {
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            return `<span class="syn-key">${match}</span>`;
          }
          return `<span class="syn-str">${match}</span>`;
        }
        if (/true|false|null/.test(match)) {
          return `<span class="syn-bool">${match}</span>`;
        }
        return `<span class="syn-num">${match}</span>`;
      }
    );
  }

  function highlightCurl(text) {
    return escapeHtml(text)
      .split('\n')
      .map((line) => {
        if (line.trim().startsWith('#')) {
          return `<span class="syn-punc">${line}</span>`;
        }
        return line
          .replace(/\b(curl)\b/g, '<span class="syn-cmd">$1</span>')
          .replace(/(-X\s+GET|-H|-s)/g, '<span class="syn-num">$1</span>')
          .replace(/(".*?")/g, '<span class="syn-str">$1</span>');
      })
      .join('\n');
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  async function copyToClipboard(text, message = 'Copied to clipboard') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(message);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast(message);
    }
  }

  // --- Theme Toggle ---
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('pn-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('pn-theme', next);
    showToast(`Theme switched to ${next} mode`);
    window.PortfolioLogger?.info('c.p.ui.ThemeManager', `Color theme changed -> ${next}`);
  });

  // --- Mobile Navigation ---
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  function closeMobileNav() {
    navMenu?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }

  menuToggle?.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });

  // --- Hero Console Tabs ---
  const heroCodeBlock = document.querySelector('#heroCodeBlock code');
  const heroCopyBtn = document.getElementById('heroCopyBtn');
  const heroTabs = document.querySelectorAll('[data-hero-tab]');
  let activeHeroTab = 'json';

  function renderHeroConsole(tab) {
    activeHeroTab = tab;
    if (!heroCodeBlock) return;
    if (tab === 'json') {
      heroCodeBlock.innerHTML = highlightJson(HERO_JSON_OBJ);
    } else {
      heroCodeBlock.innerHTML = highlightCurl(HERO_CURL_TEXT);
    }
    heroTabs.forEach((btn) => {
      const selected = btn.dataset.heroTab === tab;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
    });
  }

  heroTabs.forEach((btn) => {
    btn.addEventListener('click', () => renderHeroConsole(btn.dataset.heroTab));
  });

  heroCopyBtn?.addEventListener('click', () => {
    const text = activeHeroTab === 'json' ? JSON.stringify(HERO_JSON_OBJ, null, 2) : HERO_CURL_TEXT;
    copyToClipboard(text, `Copied ${activeHeroTab.toUpperCase()} snippet`);
  });

  renderHeroConsole('json');

  // --- Generic Copy Buttons ---
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyToClipboard(btn.dataset.copy, btn.dataset.copyLabel || 'Copied');
    });
  });

  // --- Project Filter Tabs ---
  const filterTabs = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // --- Project Architecture Modal ---
  const modalBackdrop = document.getElementById('projectModal');
  const modalType = document.getElementById('modalType');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function openProjectModal(key) {
    const data = PROJECT_DETAILS[key];
    if (!data || !modalBackdrop) return;

    modalType.textContent = data.type;
    modalTitle.textContent = data.title;

    const flowHtml = data.architecture
      .map(
        (node, i) => `
          <div class="arch-node ${i === 1 ? 'arch-node--accent' : i === 2 ? 'arch-node--amber' : ''}">
            <span class="arch-node__label">${escapeHtml(node)}</span>
          </div>
          ${i < data.architecture.length - 1 ? '<span class="arch-arrow" aria-hidden="true">&rarr;</span>' : ''}
        `
      )
      .join('');

    const highlightsHtml = data.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const endpointsHtml = data.endpoints
      .map((ep) => {
        const cls = ep.method === 'POST' ? 'http-badge--post' : 'http-badge--get';
        return `
          <tr>
            <td><span class="http-badge ${cls}">${escapeHtml(ep.method)}</span></td>
            <td><code>${escapeHtml(ep.path)}</code></td>
            <td>${escapeHtml(ep.desc)}</td>
          </tr>
        `;
      })
      .join('');

    const stackHtml = data.stack
      .map((s) => `<span class="tech-chip tech-chip--highlight">${escapeHtml(s)}</span>`)
      .join('');

    const isExternal = data.link.startsWith('http');
    modalBody.innerHTML = `
      <div>
        <h4 class="modal-section-title">Overview</h4>
        <p class="modal-text">${escapeHtml(data.overview)}</p>
      </div>
      <div>
        <h4 class="modal-section-title">System Flow</h4>
        <div class="arch-flow">${flowHtml}</div>
      </div>
      <div>
        <h4 class="modal-section-title">Key Engineering Details</h4>
        <ul class="bullet-list">${highlightsHtml}</ul>
      </div>
      <div>
        <h4 class="modal-section-title">API Contract Snapshot</h4>
        <div style="overflow-x:auto;">
          <table class="endpoint-table">
            <thead>
              <tr><th>Method</th><th>Endpoint</th><th>Purpose</th></tr>
            </thead>
            <tbody>${endpointsHtml}</tbody>
          </table>
        </div>
      </div>
      <div>
        <h4 class="modal-section-title">Stack</h4>
        <div class="chip-list">${stackHtml}</div>
      </div>
      <div>
        <a href="${escapeHtml(data.link)}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn btn--primary btn--sm" data-modal-link>
          ${escapeHtml(data.linkLabel)}
        </a>
      </div>
    `;

    const inlineLink = modalBody.querySelector('[data-modal-link]');
    if (inlineLink && !isExternal) {
      inlineLink.addEventListener('click', closeModal);
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
    window.PortfolioLogger?.info('c.p.ui.ArchitectureModal', `Opened blueprint view -> [${data.title}]`);
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.openModal));
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop?.hidden) {
      closeModal();
    }
  });

  // --- Interactive API Playground ---
  const endpointButtons = document.querySelectorAll('[data-endpoint]');
  const activeEndpointUrl = document.getElementById('activeEndpointUrl');
  const executeBtn = document.getElementById('executeBtn');
  const responseStatus = document.getElementById('responseStatus');
  const responseTime = document.getElementById('responseTime');
  const responseSize = document.getElementById('responseSize');
  const playgroundPre = document.getElementById('playgroundOutput');
  const playgroundCode = playgroundPre?.querySelector('code');
  const responseCopyBtn = document.getElementById('responseCopyBtn');
  const curlPreview = document.getElementById('curlPreview');
  const curlCopyBtn = document.getElementById('curlCopyBtn');

  let currentEndpoint = 'profile';

  function renderEndpointResponse(key, simulateLatency = false) {
    const payload = API_DATA[key];
    const url = ENDPOINT_URLS[key];
    if (!payload || !playgroundCode) return;

    currentEndpoint = key;
    activeEndpointUrl.textContent = url;
    curlPreview.textContent = `curl -X GET ${url} -H "Accept: application/json"`;

    endpointButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.endpoint === key);
    });

    const jsonString = JSON.stringify(payload, null, 2);
    const byteSize = new Blob([jsonString]).size;

    const applyOutput = () => {
      playgroundCode.innerHTML = highlightJson(payload);
      responseStatus.textContent = '200 OK';
      responseTime.textContent = `${Math.floor(Math.random() * 18) + 8} ms`;
      responseSize.textContent = `${byteSize} B`;
      playgroundPre.classList.remove('is-loading');
    };

    if (simulateLatency) {
      playgroundPre.classList.add('is-loading');
      responseStatus.textContent = 'FETCHING...';
      setTimeout(applyOutput, 180);
    } else {
      applyOutput();
    }
  }

  endpointButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      renderEndpointResponse(btn.dataset.endpoint, true);
      window.PortfolioLogger?.info('c.p.api.PortfolioController', `GET ${ENDPOINT_URLS[btn.dataset.endpoint].replace('https://praveen.java', '')} -> 200 OK`);
    });
  });

  executeBtn?.addEventListener('click', () => {
    renderEndpointResponse(currentEndpoint, true);
    showToast(`GET ${ENDPOINT_URLS[currentEndpoint].replace('https://praveen.java', '')} -> 200 OK`);
    window.PortfolioLogger?.info('c.p.api.PortfolioController', `Manual execute GET ${ENDPOINT_URLS[currentEndpoint].replace('https://praveen.java', '')} -> 200 OK`);
  });

  responseCopyBtn?.addEventListener('click', () => {
    copyToClipboard(JSON.stringify(API_DATA[currentEndpoint], null, 2), 'Response JSON copied');
  });

  curlCopyBtn?.addEventListener('click', () => {
    copyToClipboard(curlPreview.textContent, 'cURL command copied');
  });

  renderEndpointResponse('profile', false);

  // --- Experience Proof Pill: Open Live SLF4J Logs ---
  document.getElementById('expOpenLogsBtn')?.addEventListener('click', () => {
    window.PortfolioLogger?.open();
    window.PortfolioLogger?.info('c.p.logging.Slf4jDemo', 'Opened live SLF4J log drawer — interact with any Lab tab to watch MDC traceIds stream in!');
  });

  // --- Resume Download Feedback ---
  ['navResumeBtn', 'contactResumeBtn'].forEach((id) => {
    const el = document.getElementById(id);
    el?.addEventListener('click', () => {
      showToast('Downloading Praveen_Resume.pdf');
      window.PortfolioLogger?.info('c.p.api.ResumeController', 'Served GET /assets/Praveen_Resume.pdf -> 200 OK');
    });
  });

  // --- Contact Form (Mailto) ---
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const message = document.getElementById('senderMessage').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in your name, email, and message');
      window.PortfolioLogger?.warn('c.p.contact.ContactValidator', 'Contact submission rejected — missing required fields');
      return;
    }

    const subject = encodeURIComponent(`Associate Software Engineer Opportunity — ${name}`);
    const body = encodeURIComponent(`Hi Praveen,\n\n${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:m.n.praveen389@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email client...');
    window.PortfolioLogger?.info('c.p.contact.MailDispatcher', `Prepared mailto draft from <${email}>`);
    contactForm.reset();
  });

  // --- Scroll Reveal & Active Nav Highlight ---
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    revealItems.forEach((item) => revealObserver.observe(item));

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // --- Minimal Scroll Progress Hairline ---
  const scrollProgress = document.getElementById('scrollProgress');
  if (scrollProgress) {
    const updateScrollProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      scrollProgress.style.width = `${pct.toFixed(2)}%`;
    };
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  // --- Clean URLs: Smooth scroll without appending #section to address bar ---
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || link.hasAttribute('data-goto-lab')) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;

    const targetId = href.slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;

    e.preventDefault();
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  });

  if (window.location.hash) {
    const initialTarget = document.getElementById(window.location.hash.slice(1));
    if (initialTarget) {
      setTimeout(() => {
        initialTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  // --- Footer Year ---
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

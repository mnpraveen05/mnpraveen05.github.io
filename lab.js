/* ==========================================================================
   Praveen N — Interactive Spring Boot Engineering Lab & Live SLF4J Logger
   Client-side simulation modeling real backend patterns from work experience.
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Live SLF4J / Logback Runtime Console Engine
  // --------------------------------------------------------------------------
  const MAX_LOGS = 80;
  const logs = [];
  let activeLogFilter = 'ALL';
  let logDrawerOpen = false;

  const logBadgeCount = document.getElementById('logBadgeCount');
  const logDrawer = document.getElementById('logDrawer');
  const logToggleBtn = document.getElementById('logToggleBtn');
  const logCloseBtn = document.getElementById('logCloseBtn');
  const logClearBtn = document.getElementById('logClearBtn');
  const logBody = document.getElementById('logBody');
  const logFilterBtns = document.querySelectorAll('[data-log-filter]');
  const logSearchInput = document.getElementById('logSearchInput');
  const navLogBtn = document.getElementById('navLogBtn');
  const navLogCount = document.getElementById('navLogCount');
  const logLastPreview = document.getElementById('logLastPreview');

  function pad(n, len = 2) {
    return String(n).padStart(len, '0');
  }

  function nowTimestamp() {
    const d = new Date();
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`;
  }

  function randomTraceId() {
    return Math.random().toString(16).slice(2, 10);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function updateLogCounts() {
    const total = logs.length;
    if (logBadgeCount) logBadgeCount.textContent = String(total);
    if (navLogCount) navLogCount.textContent = String(total);
  }

  function renderLogs() {
    if (!logBody) return;
    const query = (logSearchInput?.value || '').trim().toLowerCase();
    const filtered = logs.filter((entry) => {
      const levelOk = activeLogFilter === 'ALL' || entry.level === activeLogFilter;
      const queryOk =
        !query ||
        entry.message.toLowerCase().includes(query) ||
        entry.logger.toLowerCase().includes(query) ||
        entry.traceId.toLowerCase().includes(query) ||
        entry.thread.toLowerCase().includes(query);
      return levelOk && queryOk;
    });

    if (filtered.length === 0) {
      logBody.innerHTML = `<div class="log-empty">No log lines match the current filter.</div>`;
      return;
    }

    logBody.innerHTML = filtered
      .map(
        (entry) => `
      <div class="log-line log-line--${entry.level.toLowerCase()}">
        <span class="log-ts">${escapeHtml(entry.ts)}</span>
        <span class="log-lvl log-lvl--${entry.level.toLowerCase()}">${entry.level.padEnd(5, ' ')}</span>
        <span class="log-trace">[${escapeHtml(entry.traceId)}]</span>
        <span class="log-thread">[${escapeHtml(entry.thread)}]</span>
        <span class="log-logger">${escapeHtml(entry.logger)}</span>
        <span class="log-msg">: ${escapeHtml(entry.message)}</span>
      </div>`
      )
      .join('');

    logBody.scrollTop = logBody.scrollHeight;
  }

  function emitLog(level, logger, message, opts = {}) {
    const entry = {
      ts: nowTimestamp(),
      level: level.toUpperCase(),
      logger,
      message,
      thread: opts.thread || `http-nio-8080-exec-${(logs.length % 6) + 1}`,
      traceId: opts.traceId || randomTraceId()
    };

    logs.push(entry);
    if (logs.length > MAX_LOGS) {
      logs.shift();
    }

    updateLogCounts();
    if (logLastPreview) {
      logLastPreview.textContent = `${entry.level} ${entry.logger.split('.').pop()}: ${entry.message}`;
    }
    renderLogs();
    return entry.traceId;
  }

  function setLogDrawerOpen(open) {
    logDrawerOpen = open;
    if (!logDrawer) return;
    logDrawer.classList.toggle('is-open', open);
    logToggleBtn?.setAttribute('aria-expanded', String(open));
    navLogBtn?.setAttribute('aria-expanded', String(open));
    if (open) {
      renderLogs();
    }
  }

  logToggleBtn?.addEventListener('click', () => setLogDrawerOpen(!logDrawerOpen));
  navLogBtn?.addEventListener('click', () => setLogDrawerOpen(!logDrawerOpen));
  logCloseBtn?.addEventListener('click', () => setLogDrawerOpen(false));
  logClearBtn?.addEventListener('click', () => {
    logs.length = 0;
    updateLogCounts();
    if (logLastPreview) logLastPreview.textContent = 'Logs cleared — interact with any feature to emit events.';
    renderLogs();
  });

  logFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLogFilter = btn.dataset.logFilter;
      logFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderLogs();
    });
  });

  logSearchInput?.addEventListener('input', renderLogs);

  window.PortfolioLogger = {
    info: (logger, msg, opts) => emitLog('INFO', logger, msg, opts),
    debug: (logger, msg, opts) => emitLog('DEBUG', logger, msg, opts),
    warn: (logger, msg, opts) => emitLog('WARN', logger, msg, opts),
    error: (logger, msg, opts) => emitLog('ERROR', logger, msg, opts),
    open: () => setLogDrawerOpen(true),
    newTrace: randomTraceId
  };

  // Boot sequence logs (authentic Spring Boot startup flavor)
  emitLog('INFO', 'c.p.PortfolioApplication', 'Starting PortfolioApplication using Java 21 (simulated browser runtime)', { thread: 'main', traceId: 'boot0001' });
  emitLog('INFO', 'c.p.s.SecurityConfig', 'Initialized JwtAuthFilter + RBAC SecurityFilterChain (stateless)', { thread: 'main', traceId: 'boot0001' });
  emitLog('INFO', 'c.p.PortfolioApplication', 'Started PortfolioApplication in 0.42 seconds — Interactive Lab ready', { thread: 'main', traceId: 'boot0001' });

  // --------------------------------------------------------------------------
  // 2. Lab Tab Switching & Deep-Link Helper
  // --------------------------------------------------------------------------
  const labTabBtns = document.querySelectorAll('[data-lab-tab]');
  const labPanels = document.querySelectorAll('[data-lab-panel]');

  function activateLabTab(tabName, shouldScroll = false) {
    let found = false;
    labTabBtns.forEach((btn) => {
      const active = btn.dataset.labTab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      if (active) found = true;
    });
    if (!found) return;

    labPanels.forEach((panel) => {
      const active = panel.dataset.labPanel === tabName;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    emitLog('DEBUG', 'c.p.ui.LabRouter', `Switched Engineering Lab module -> [${tabName}]`);

    if (shouldScroll) {
      document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  labTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => activateLabTab(btn.dataset.labTab, false));
  });

  document.querySelectorAll('[data-goto-lab]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      activateLabTab(el.dataset.gotoLab, true);
    });
  });

  window.openLabTab = (name) => activateLabTab(name, true);

  // --------------------------------------------------------------------------
  // 3. Helper: Syntax Highlight JSON
  // --------------------------------------------------------------------------
  function highlightJson(obj) {
    const raw = JSON.stringify(obj, null, 2);
    return escapeHtml(raw).replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      (match) => {
        if (/^"/.test(match)) {
          return /:$/.test(match)
            ? `<span class="syn-key">${match}</span>`
            : `<span class="syn-str">${match}</span>`;
        }
        if (/true|false|null/.test(match)) {
          return `<span class="syn-bool">${match}</span>`;
        }
        return `<span class="syn-num">${match}</span>`;
      }
    );
  }

  // --------------------------------------------------------------------------
  // 4. LAB 1: Spring Security + JWT & RBAC Live Simulator
  // --------------------------------------------------------------------------
  const jwtRoleBtns = document.querySelectorAll('[data-jwt-role]');
  const jwtTamperBtn = document.getElementById('jwtTamperBtn');
  const jwtExpireBtn = document.getElementById('jwtExpireBtn');
  const jwtTokenDisplay = document.getElementById('jwtTokenDisplay');
  const jwtPayloadPreview = document.getElementById('jwtPayloadPreview');
  const jwtStateBadge = document.getElementById('jwtStateBadge');
  const rbacEndpointBtns = document.querySelectorAll('[data-rbac-endpoint]');
  const rbacPipeline = document.getElementById('rbacPipeline');
  const rbacStatusBadge = document.getElementById('rbacStatusBadge');
  const rbacResponseCode = document.getElementById('rbacResponseCode');

  const jwtState = {
    role: 'USER',
    tampered: false,
    expired: false,
    headerB64: '',
    payloadB64: '',
    sigB64: '',
    payloadObj: null
  };

  const RBAC_ROUTES = {
    listDocs: {
      method: 'GET',
      path: '/api/v1/documents',
      rule: 'hasAnyRole("USER","MANAGER","ADMIN")',
      allowed: ['USER', 'MANAGER', 'ADMIN'],
      okBody: {
        status: 200,
        count: 3,
        documents: [
          { id: 'DOC-1042', name: 'Architecture_Spec.pdf', owner: 'engineering', access: 'READ' },
          { id: 'DOC-1043', name: 'API_Contract_v2.yaml', owner: 'backend', access: 'READ' },
          { id: 'DOC-1044', name: 'Q4_Release_Notes.md', owner: 'product', access: 'READ' }
        ]
      }
    },
    uploadDoc: {
      method: 'POST',
      path: '/api/v1/documents',
      rule: 'hasAnyRole("MANAGER","ADMIN")',
      allowed: ['MANAGER', 'ADMIN'],
      okBody: {
        status: 201,
        message: 'Document metadata persisted to PostgreSQL',
        documentId: 'DOC-1045',
        createdByRole: null
      }
    },
    deleteDoc: {
      method: 'DELETE',
      path: '/api/v1/documents/DOC-1042',
      rule: 'hasRole("ADMIN")',
      allowed: ['ADMIN'],
      okBody: {
        status: 200,
        deletedId: 'DOC-1042',
        auditAction: 'RBAC_ADMIN_DELETE',
        message: 'Document archived and removed from active index'
      }
    }
  };

  function toBase64Url(str) {
    return btoa(unescape(encodeURIComponent(str)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  }

  function mockSignature(input) {
    // Deterministic non-cryptographic visual signature strictly for browser demo
    let h = 2166136261;
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const hex = (h >>> 0).toString(16).padStart(8, '0');
    return toBase64Url(`sim_hs256_${hex}_${input.length}`);
  }

  function rebuildJwt() {
    const nowSec = Math.floor(Date.now() / 1000);
    const header = { alg: 'HS256', typ: 'JWT' };

    if (jwtState.role === 'ANONYMOUS') {
      jwtState.payloadObj = null;
      jwtState.headerB64 = '';
      jwtState.payloadB64 = '';
      jwtState.sigB64 = '';
      if (jwtTokenDisplay) jwtTokenDisplay.innerHTML = `<span class="syn-punc">// No Authorization header attached (Anonymous request)</span>`;
      if (jwtPayloadPreview) jwtPayloadPreview.innerHTML = `<span class="syn-punc">// SecurityContextHolder: anonymousUser</span>`;
      if (jwtStateBadge) {
        jwtStateBadge.textContent = 'NO TOKEN';
        jwtStateBadge.className = 'lab-status lab-status--neutral';
      }
      if (jwtTamperBtn) jwtTamperBtn.disabled = true;
      if (jwtExpireBtn) jwtExpireBtn.disabled = true;
      return;
    }

    if (jwtTamperBtn) jwtTamperBtn.disabled = false;
    if (jwtExpireBtn) jwtExpireBtn.disabled = false;

    const iat = jwtState.expired ? nowSec - 7200 : nowSec;
    const exp = jwtState.expired ? nowSec - 3600 : nowSec + 3600;
    const signedPayload = {
      sub: jwtState.role === 'ADMIN' ? 'praveen.admin' : jwtState.role === 'MANAGER' ? 'tech.manager' : 'recruiter.guest',
      roles: [`ROLE_${jwtState.role}`],
      iss: 'praveen.java-dms',
      iat,
      exp
    };

    const hB64 = toBase64Url(JSON.stringify(header));
    const originalPayloadB64 = toBase64Url(JSON.stringify(signedPayload));
    const validSig = mockSignature(`${hB64}.${originalPayloadB64}`);

    const displayPayload = jwtState.tampered
      ? { ...signedPayload, roles: ['ROLE_ADMIN'], _tampered: true }
      : signedPayload;

    jwtState.headerB64 = hB64;
    jwtState.payloadB64 = toBase64Url(JSON.stringify(displayPayload));
    jwtState.sigB64 = validSig; // intentionally mismatched when tampered
    jwtState.payloadObj = displayPayload;

    if (jwtTokenDisplay) {
      jwtTokenDisplay.innerHTML = `<span class="jwt-part jwt-part--h">${escapeHtml(jwtState.headerB64)}</span><span class="syn-punc">.</span><span class="jwt-part jwt-part--p">${escapeHtml(jwtState.payloadB64)}</span><span class="syn-punc">.</span><span class="jwt-part jwt-part--s">${escapeHtml(jwtState.sigB64)}</span>`;
    }
    if (jwtPayloadPreview) {
      jwtPayloadPreview.innerHTML = highlightJson(displayPayload);
    }

    if (jwtStateBadge) {
      if (jwtState.tampered) {
        jwtStateBadge.textContent = 'TAMPERED SIG';
        jwtStateBadge.className = 'lab-status lab-status--err';
      } else if (jwtState.expired) {
        jwtStateBadge.textContent = 'EXPIRED TOKEN';
        jwtStateBadge.className = 'lab-status lab-status--warn';
      } else {
        jwtStateBadge.textContent = `VALID · ROLE_${jwtState.role}`;
        jwtStateBadge.className = 'lab-status lab-status--ok';
      }
    }
  }

  function renderFilterPipeline(steps) {
    if (!rbacPipeline) return;
    rbacPipeline.innerHTML = steps
      .map(
        (s, idx) => `
      <div class="pipe-step pipe-step--${s.status}">
        <span class="pipe-step__icon">${s.status === 'pass' ? '✓' : s.status === 'fail' ? '✕' : '—'}</span>
        <div>
          <div class="pipe-step__name">${escapeHtml(s.name)}</div>
          <div class="pipe-step__detail">${escapeHtml(s.detail)}</div>
        </div>
      </div>
      ${idx < steps.length - 1 ? '<span class="pipe-arrow" aria-hidden="true">→</span>' : ''}`
      )
      .join('');
  }

  function testRbacEndpoint(routeKey) {
    const route = RBAC_ROUTES[routeKey];
    if (!route) return;
    const traceId = randomTraceId();

    let status = '200 OK';
    let badgeCls = 'lab-status lab-status--ok';
    let responseObj = null;
    let steps = [];

    if (jwtState.role === 'ANONYMOUS') {
      status = '401 Unauthorized';
      badgeCls = 'lab-status lab-status--err';
      steps = [
        { name: 'JwtAuthFilter', detail: 'Missing Bearer token', status: 'fail' },
        { name: 'RBAC @PreAuthorize', detail: 'Skipped', status: 'skip' },
        { name: 'DMS Controller', detail: 'Blocked', status: 'skip' }
      ];
      responseObj = {
        type: 'https://praveen.java/errors/unauthorized',
        title: 'Unauthorized',
        status: 401,
        detail: 'Full authentication is required to access this resource.',
        instance: route.path,
        traceId
      };
      emitLog('WARN', 'c.p.s.JwtAuthFilter', `${route.method} ${route.path} rejected (401) — Missing Authorization header`, { traceId });
    } else if (jwtState.tampered) {
      status = '401 Unauthorized';
      badgeCls = 'lab-status lab-status--err';
      steps = [
        { name: 'JwtAuthFilter', detail: 'SignatureException!', status: 'fail' },
        { name: 'RBAC @PreAuthorize', detail: 'Skipped', status: 'skip' },
        { name: 'DMS Controller', detail: 'Blocked', status: 'skip' }
      ];
      responseObj = {
        type: 'https://praveen.java/errors/invalid-token',
        title: 'Invalid JWT Signature',
        status: 401,
        detail: 'Token payload was modified after signing (simulated SignatureException).',
        instance: route.path,
        traceId
      };
      emitLog('ERROR', 'c.p.s.JwtAuthFilter', `SignatureException detected for ${route.method} ${route.path} — Tampered claim rejected!`, { traceId });
    } else if (jwtState.expired) {
      status = '401 Unauthorized';
      badgeCls = 'lab-status lab-status--warn';
      steps = [
        { name: 'JwtAuthFilter', detail: 'ExpiredJwtException', status: 'fail' },
        { name: 'RBAC @PreAuthorize', detail: 'Skipped', status: 'skip' },
        { name: 'DMS Controller', detail: 'Blocked', status: 'skip' }
      ];
      responseObj = {
        type: 'https://praveen.java/errors/token-expired',
        title: 'Token Expired',
        status: 401,
        detail: 'JWT exp claim is in the past. Issue a fresh token.',
        instance: route.path,
        traceId
      };
      emitLog('WARN', 'c.p.s.JwtAuthFilter', `ExpiredJwtException on ${route.method} ${route.path} — re-authentication required`, { traceId });
    } else if (!route.allowed.includes(jwtState.role)) {
      status = '403 Forbidden';
      badgeCls = 'lab-status lab-status--warn';
      steps = [
        { name: 'JwtAuthFilter', detail: `ROLE_${jwtState.role} valid`, status: 'pass' },
        { name: 'RBAC @PreAuthorize', detail: `Needs ${route.allowed.join('|')}`, status: 'fail' },
        { name: 'DMS Controller', detail: 'AccessDenied', status: 'skip' }
      ];
      responseObj = {
        type: 'https://praveen.java/errors/forbidden',
        title: 'Access Denied',
        status: 403,
        detail: `ROLE_${jwtState.role} does not satisfy ${route.rule}.`,
        instance: route.path,
        traceId
      };
      emitLog('WARN', 'c.p.s.AccessDeniedHandler', `403 Forbidden on ${route.method} ${route.path} for ROLE_${jwtState.role} (rule: ${route.rule})`, { traceId });
    } else {
      const ok = structuredClone(route.okBody);
      if (ok.createdByRole === null) ok.createdByRole = `ROLE_${jwtState.role}`;
      status = ok.status === 201 ? '201 Created' : '200 OK';
      badgeCls = 'lab-status lab-status--ok';
      steps = [
        { name: 'JwtAuthFilter', detail: `ROLE_${jwtState.role} valid`, status: 'pass' },
        { name: 'RBAC @PreAuthorize', detail: 'Authorized', status: 'pass' },
        { name: 'DMS Controller', detail: status, status: 'pass' }
      ];
      responseObj = { ...ok, traceId };
      emitLog('INFO', 'c.p.dms.DocumentController', `${route.method} ${route.path} -> ${status} (ROLE_${jwtState.role})`, { traceId });
    }

    renderFilterPipeline(steps);
    if (rbacStatusBadge) {
      rbacStatusBadge.textContent = status;
      rbacStatusBadge.className = badgeCls;
    }
    if (rbacResponseCode) {
      rbacResponseCode.innerHTML = highlightJson(responseObj);
    }
  }

  function markRbacStale() {
    if (rbacStatusBadge) {
      rbacStatusBadge.textContent = 'TOKEN CHANGED';
      rbacStatusBadge.className = 'lab-status lab-status--neutral';
    }
    renderFilterPipeline([
      { name: 'JwtAuthFilter', detail: 'Token updated', status: 'skip' },
      { name: 'RBAC @PreAuthorize', detail: 'Click endpoint', status: 'skip' },
      { name: 'DMS Controller', detail: 'Awaiting call', status: 'skip' }
    ]);
    if (rbacResponseCode) {
      rbacResponseCode.innerHTML = `<span class="syn-punc">// Token changed — click any DMS endpoint above to re-run SecurityFilterChain.</span>`;
    }
  }

  jwtRoleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      jwtState.role = btn.dataset.jwtRole;
      jwtState.tampered = false;
      jwtState.expired = false;
      jwtTamperBtn?.classList.remove('is-active');
      jwtExpireBtn?.classList.remove('is-active');
      jwtRoleBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      rebuildJwt();
      markRbacStale();
      emitLog('INFO', 'c.p.auth.TokenService', jwtState.role === 'ANONYMOUS' ? 'Cleared session token (anonymous mode)' : `Issued signed HS256 JWT for ROLE_${jwtState.role}`);
    });
  });

  jwtTamperBtn?.addEventListener('click', () => {
    jwtState.tampered = !jwtState.tampered;
    jwtTamperBtn.classList.toggle('is-active', jwtState.tampered);
    rebuildJwt();
    markRbacStale();
    emitLog(jwtState.tampered ? 'WARN' : 'INFO', 'c.p.s.JwtDemo', jwtState.tampered ? 'Simulated payload tamper: role changed to ROLE_ADMIN without re-signing' : 'Restored intact JWT payload');
  });

  jwtExpireBtn?.addEventListener('click', () => {
    jwtState.expired = !jwtState.expired;
    jwtExpireBtn.classList.toggle('is-active', jwtState.expired);
    rebuildJwt();
    markRbacStale();
    emitLog(jwtState.expired ? 'WARN' : 'INFO', 'c.p.s.JwtDemo', jwtState.expired ? 'Set JWT exp claim to -1h (expired)' : 'Restored active JWT exp claim (+1h)');
  });

  rbacEndpointBtns.forEach((btn) => {
    btn.addEventListener('click', () => testRbacEndpoint(btn.dataset.rbacEndpoint));
  });

  rebuildJwt();
  renderFilterPipeline([
    { name: 'JwtAuthFilter', detail: 'Ready to validate', status: 'skip' },
    { name: 'RBAC @PreAuthorize', detail: 'Role check pending', status: 'skip' },
    { name: 'DMS Controller', detail: 'Click an endpoint', status: 'skip' }
  ]);
  if (rbacResponseCode) {
    rbacResponseCode.innerHTML = `<span class="syn-punc">// Pick a role &amp; click any protected DMS endpoint above to execute FilterChain.</span>`;
  }

  // --------------------------------------------------------------------------
  // 5. LAB 2: JPA / SQL Query Optimizer — N+1 vs JOIN FETCH + DTO Projection
  // --------------------------------------------------------------------------
  const jpaModeBtns = document.querySelectorAll('[data-jpa-mode]');
  const jpaSqlView = document.getElementById('jpaSqlView');
  const jpaJsonView = document.getElementById('jpaJsonView');
  const jpaQueryCount = document.getElementById('jpaQueryCount');
  const jpaLatencyVal = document.getElementById('jpaLatencyVal');
  const jpaPayloadVal = document.getElementById('jpaPayloadVal');
  const jpaLatencyBar = document.getElementById('jpaLatencyBar');
  const jpaPayloadBar = document.getElementById('jpaPayloadBar');

  const JPA_MODES = {
    nplus1: {
      queries: '6 queries (1 + 5 N+1)',
      latency: '~186 ms (illustrative)',
      payload: '4.2 KB (full entities)',
      latencyPct: 92,
      payloadPct: 88,
      sql: `-- Query 1: Load Orders
SELECT * FROM orders LIMIT 5;

-- N+1 Triggered by LAZY entity serialization:
SELECT * FROM customers WHERE id = 11;
SELECT * FROM customers WHERE id = 14;
SELECT * FROM customers WHERE id = 19;
SELECT * FROM customers WHERE id = 23;
SELECT * FROM customers WHERE id = 27;`,
      json: {
        id: 101,
        status: 'CONFIRMED',
        createdAt: '2026-06-14T09:12:00Z',
        internalAuditNotes: '...',
        billingSnapshotBlob: '{ ... unnecessary columns ... }',
        customer: {
          id: 11,
          name: 'Aarav K',
          passwordHash: '[SHOULD NOT LEAK]',
          addressEntity: '{ ... nested lazy proxies ... }'
        }
      }
    },
    dto: {
      queries: '1 query (single JOIN)',
      latency: '~18 ms (illustrative)',
      payload: '0.6 KB (projected DTO)',
      latencyPct: 16,
      payloadPct: 20,
      sql: `-- Spring Data JPA Interface / Record DTO Projection
SELECT o.id,
       o.status,
       o.total_amount,
       c.name AS customer_name
FROM orders o
JOIN customers c ON c.id = o.customer_id
ORDER BY o.created_at DESC
LIMIT 5;`,
      json: {
        orderId: 101,
        status: 'CONFIRMED',
        totalAmount: 249.0,
        customerName: 'Aarav K'
      }
    }
  };

  function renderJpaMode(mode) {
    const data = JPA_MODES[mode];
    if (!data) return;

    jpaModeBtns.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.jpaMode === mode));
    if (jpaQueryCount) jpaQueryCount.textContent = data.queries;
    if (jpaLatencyVal) jpaLatencyVal.textContent = data.latency;
    if (jpaPayloadVal) jpaPayloadVal.textContent = data.payload;
    if (jpaLatencyBar) {
      jpaLatencyBar.style.width = `${data.latencyPct}%`;
      jpaLatencyBar.className = `meter-fill ${mode === 'dto' ? 'meter-fill--ok' : 'meter-fill--err'}`;
    }
    if (jpaPayloadBar) {
      jpaPayloadBar.style.width = `${data.payloadPct}%`;
      jpaPayloadBar.className = `meter-fill ${mode === 'dto' ? 'meter-fill--ok' : 'meter-fill--warn'}`;
    }
    if (jpaSqlView) {
      jpaSqlView.textContent = data.sql;
    }
    if (jpaJsonView) {
      jpaJsonView.innerHTML = highlightJson(data.json);
    }

    emitLog(
      mode === 'dto' ? 'INFO' : 'WARN',
      'o.h.SQL',
      mode === 'dto'
        ? 'Executed single DTO projection query (1 SQL, 0.6 KB lean payload)'
        : 'N+1 lazy fetch detected: executed 6 SQL queries & over-fetched nested entity fields'
    );
  }

  jpaModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderJpaMode(btn.dataset.jpaMode));
  });
  renderJpaMode('nplus1');

  // --------------------------------------------------------------------------
  // 6. LAB 3: Redis Cache-Aside + RabbitMQ Async Queue Simulator
  // --------------------------------------------------------------------------
  const redisGetBtn = document.getElementById('redisGetBtn');
  const redisEvictBtn = document.getElementById('redisEvictBtn');
  const redisStatusChip = document.getElementById('redisStatusChip');
  const redisTtlText = document.getElementById('redisTtlText');
  const redisTtlBar = document.getElementById('redisTtlBar');
  const redisMetrics = document.getElementById('redisMetrics');

  const REDIS_TTL_MAX = 15;
  let redisRemaining = 0;
  let redisTimer = null;
  let redisHits = 0;
  let redisMisses = 0;

  function updateRedisUi(lastEvent = 'COLD') {
    if (redisTtlText) {
      redisTtlText.textContent = redisRemaining > 0 ? `TTL: ${redisRemaining}s` : 'TTL: Empty / Expired';
    }
    if (redisTtlBar) {
      const pct = Math.max(0, (redisRemaining / REDIS_TTL_MAX) * 100);
      redisTtlBar.style.width = `${pct}%`;
    }
    if (redisMetrics) {
      redisMetrics.textContent = `Hits: ${redisHits} · Misses: ${redisMisses}`;
    }
    if (redisStatusChip) {
      if (lastEvent === 'HIT') {
        redisStatusChip.textContent = 'CACHE HIT · ~2ms';
        redisStatusChip.className = 'lab-status lab-status--ok';
      } else if (lastEvent === 'MISS') {
        redisStatusChip.textContent = 'CACHE MISS · DB ~118ms';
        redisStatusChip.className = 'lab-status lab-status--warn';
      } else {
        redisStatusChip.textContent = 'KEY EVICTED / COLD';
        redisStatusChip.className = 'lab-status lab-status--neutral';
      }
    }
  }

  function startRedisCountdown() {
    clearInterval(redisTimer);
    redisTimer = setInterval(() => {
      redisRemaining -= 1;
      if (redisRemaining <= 0) {
        redisRemaining = 0;
        clearInterval(redisTimer);
        updateRedisUi('COLD');
        emitLog('DEBUG', 'c.p.cache.RedisCache', 'Key [product::42] expired (TTL reached 0s)');
      } else {
        if (redisTtlText) redisTtlText.textContent = `TTL: ${redisRemaining}s`;
        if (redisTtlBar) redisTtlBar.style.width = `${(redisRemaining / REDIS_TTL_MAX) * 100}%`;
      }
    }, 1000);
  }

  redisGetBtn?.addEventListener('click', () => {
    const traceId = randomTraceId();
    if (redisRemaining > 0) {
      redisHits += 1;
      updateRedisUi('HIT');
      emitLog('INFO', 'c.p.cache.ProductCache', 'GET product::42 -> CACHE HIT (Redis, 2ms, DB bypassed)', { traceId });
    } else {
      redisMisses += 1;
      redisRemaining = REDIS_TTL_MAX;
      updateRedisUi('MISS');
      startRedisCountdown();
      emitLog('WARN', 'c.p.cache.ProductCache', 'GET product::42 -> CACHE MISS -> queried PostgreSQL (118ms) -> SETEX 15s', { traceId });
    }
  });

  redisEvictBtn?.addEventListener('click', () => {
    redisRemaining = 0;
    clearInterval(redisTimer);
    updateRedisUi('COLD');
    emitLog('INFO', 'c.p.cache.ProductCache', 'EVICT product::42 (@CacheEvict triggered on product update)');
  });

  updateRedisUi('COLD');

  // RabbitMQ Producer/Consumer
  const mqPublishBtn = document.getElementById('mqPublishBtn');
  const mqQueueBadge = document.getElementById('mqQueueBadge');
  const mqEventLog = document.getElementById('mqEventLog');
  const mqAckCount = document.getElementById('mqAckCount');
  let mqSeq = 100;
  let mqPending = 0;
  let mqAcked = 0;

  function renderMqBadge() {
    if (mqQueueBadge) mqQueueBadge.textContent = `Queue Depth: ${mqPending}`;
    if (mqAckCount) mqAckCount.textContent = `ACKed: ${mqAcked}`;
  }

  function addMqItem(text, cls = '') {
    if (!mqEventLog) return;
    const item = document.createElement('div');
    item.className = `mq-item ${cls}`;
    item.textContent = text;
    mqEventLog.prepend(item);
    while (mqEventLog.children.length > 5) {
      mqEventLog.removeChild(mqEventLog.lastChild);
    }
  }

  mqPublishBtn?.addEventListener('click', () => {
    mqSeq += 1;
    const orderId = `ORD-${mqSeq}`;
    const traceId = randomTraceId();
    mqPending += 1;
    renderMqBadge();
    addMqItem(`202 Accepted → ${orderId} published to order.exchange`, 'mq-item--pub');
    emitLog('INFO', 'c.p.mq.OrderProducer', `Published ${orderId} to [order.exchange -> order.created.q] — API returned 202`, { traceId });

    setTimeout(() => {
      addMqItem(`InventoryWorker reserved stock for ${orderId}`, 'mq-item--work');
      emitLog('DEBUG', 'c.p.mq.InventoryConsumer', `Consumed ${orderId} — stock reserved`, { thread: 'rabbit-listener-1', traceId });
    }, 650);

    setTimeout(() => {
      mqPending = Math.max(0, mqPending - 1);
      mqAcked += 1;
      renderMqBadge();
      addMqItem(`NotificationWorker sent email & ACKed ${orderId}`, 'mq-item--ack');
      emitLog('INFO', 'c.p.mq.NotificationConsumer', `Email queued & basicAck sent for ${orderId}`, { thread: 'rabbit-listener-2', traceId });
    }, 1350);
  });

  renderMqBadge();

  // --------------------------------------------------------------------------
  // 7. LAB 4: MailSenseAI Classifier + Virtual Threads Concurrency Race
  // --------------------------------------------------------------------------
  const emailInput = document.getElementById('mailInput');
  const classifyBtn = document.getElementById('classifyBtn');
  const mailResultBox = document.getElementById('mailResultBox');
  const mailPresetBtns = document.querySelectorAll('[data-mail-preset]');

  const MAIL_PRESETS = {
    support: 'Hi team, my API key keeps throwing a 500 error after updating the webhook URL. Can support help debug ASAP?',
    billing: 'Please resend the invoice receipt for our March subscription payment. We were charged twice on our card.',
    sales: 'We are evaluating your enterprise plan for 120 backend engineers. Could we schedule a pricing demo this week?',
    spam: 'CONGRATULATIONS!! You won a FREE $10,000 crypto giveaway — click this urgent link right now to claim!'
  };

  const MAIL_RULES = {
    Support: { words: ['error', 'bug', '500', 'crash', 'help', 'issue', 'broken', 'debug', 'webhook', 'api', 'support', 'login', 'down'], priority: 'HIGH', queue: 'support.tier2.q', badge: 'lab-status--warn' },
    Billing: { words: ['invoice', 'payment', 'charged', 'refund', 'receipt', 'billing', 'card', 'subscription', 'renew', 'gst', 'tax'], priority: 'MEDIUM', queue: 'billing.finance.q', badge: 'lab-status--ok' },
    Sales: { words: ['demo', 'pricing', 'enterprise', 'quote', 'trial', 'plan', 'evaluate', 'seats', 'partnership', 'schedule'], priority: 'MEDIUM', queue: 'sales.inbound.q', badge: 'lab-status--ok' },
    Spam: { words: ['congratulations', 'free', 'giveaway', 'crypto', 'winner', 'urgent link', 'claim', 'lottery', 'million', 'click now'], priority: 'LOW', queue: 'spam.quarantine.q', badge: 'lab-status--err' }
  };

  function classifyEmail(text) {
    const clean = text.trim().toLowerCase();
    if (!clean) return;
    const scores = { Support: 0, Billing: 0, Sales: 0, Spam: 0 };
    const matched = { Support: [], Billing: [], Sales: [], Spam: [] };

    Object.entries(MAIL_RULES).forEach(([cat, cfg]) => {
      cfg.words.forEach((w) => {
        if (clean.includes(w)) {
          scores[cat] += 1;
          matched[cat].push(w);
        }
      });
    });

    let winner = 'Support';
    let maxScore = -1;
    Object.entries(scores).forEach(([cat, s]) => {
      if (s > maxScore) {
        maxScore = s;
        winner = cat;
      }
    });

    const totalHits = Object.values(scores).reduce((a, b) => a + b, 0);
    const confidence = maxScore === 0 ? 0.54 : Math.min(0.98, +(0.66 + (maxScore / Math.max(1, totalHits)) * 0.3).toFixed(2));
    const meta = MAIL_RULES[winner];
    const traceId = randomTraceId();

    const payload = {
      category: winner.toUpperCase(),
      confidence,
      priority: meta.priority,
      routedQueue: meta.queue,
      matchedSignals: matched[winner].length ? matched[winner] : ['fallback_intent_heuristic'],
      threadModel: 'Java Virtual Thread (simulated)',
      traceId
    };

    if (mailResultBox) {
      mailResultBox.innerHTML = `
        <div class="mail-result__head">
          <span class="lab-status ${meta.badge}">${winner.toUpperCase()} · ${Math.round(confidence * 100)}%</span>
          <span class="mono-muted">queue: ${meta.queue}</span>
        </div>
        <pre class="mini-code"><code>${highlightJson(payload)}</code></pre>
      `;
    }

    emitLog('INFO', 'c.p.mailsense.ClassifierService', `Email classified -> ${winner.toUpperCase()} (${Math.round(confidence * 100)}%) via Virtual Thread`, {
      thread: `vt-mail-${Math.floor(Math.random() * 90) + 10}`,
      traceId
    });
  }

  mailPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const txt = MAIL_PRESETS[btn.dataset.mailPreset];
      if (emailInput && txt) {
        emailInput.value = txt;
        classifyEmail(txt);
      }
    });
  });

  classifyBtn?.addEventListener('click', () => classifyEmail(emailInput?.value || ''));

  // Initial example classification
  if (emailInput) {
    emailInput.value = MAIL_PRESETS.support;
    classifyEmail(MAIL_PRESETS.support);
  }

  // Virtual Threads vs Platform Thread Pool Race
  const raceBtn = document.getElementById('raceBtn');
  const vtBar = document.getElementById('vtBar');
  const ptBar = document.getElementById('ptBar');
  const vtStats = document.getElementById('vtStats');
  const ptStats = document.getElementById('ptStats');
  let raceRunning = false;

  raceBtn?.addEventListener('click', () => {
    if (raceRunning) return;
    raceRunning = true;
    const tasks = 20;
    let vtDone = 0;
    let ptDone = 0;
    const traceId = randomTraceId();

    if (vtBar) vtBar.style.width = '0%';
    if (ptBar) ptBar.style.width = '0%';
    if (vtStats) vtStats.textContent = `0 / ${tasks} done`;
    if (ptStats) ptStats.textContent = `0 / ${tasks} done (pool size: 4)`;

    emitLog('INFO', 'c.p.mailsense.ConcurrencyDemo', `Starting ${tasks} blocking LLM calls: Platform Pool (4) vs Virtual Threads`, { traceId });

    const vtTimer = setInterval(() => {
      vtDone = Math.min(tasks, vtDone + 5);
      if (vtBar) vtBar.style.width = `${(vtDone / tasks) * 100}%`;
      if (vtStats) vtStats.textContent = vtDone === tasks ? `${tasks}/${tasks} done (~0.45s sim)` : `${vtDone} / ${tasks} done`;
      if (vtDone === tasks) {
        clearInterval(vtTimer);
        emitLog('INFO', 'c.p.mailsense.VirtualExecutor', `Virtual Threads completed all ${tasks} I/O tasks in 1 concurrent wave!`, { thread: 'vt-batch-0', traceId });
      }
    }, 110);

    const ptTimer = setInterval(() => {
      ptDone = Math.min(tasks, ptDone + 2);
      if (ptBar) ptBar.style.width = `${(ptDone / tasks) * 100}%`;
      if (ptStats) ptStats.textContent = ptDone === tasks ? `${tasks}/${tasks} done (~2.1s sim)` : `${ptDone} / ${tasks} done (queuing...)`;
      if (ptDone === tasks) {
        clearInterval(ptTimer);
        raceRunning = false;
        emitLog('INFO', 'c.p.mailsense.PlatformPool', `Platform Pool (4 threads) finished ${tasks} tasks across 5 queued waves`, { thread: 'pool-1-thread-4', traceId });
      }
    }, 210);
  });

  // --------------------------------------------------------------------------
  // 8. LAB 5: @Transactional Rollback & @ControllerAdvice Validation Sandbox
  // --------------------------------------------------------------------------
  const txFailToggle = document.getElementById('txFailToggle');
  const txRunBtn = document.getElementById('txRunBtn');
  const txStepsEl = document.getElementById('txSteps');
  const txStockVal = document.getElementById('txStockVal');
  const txStatusBadge = document.getElementById('txStatusBadge');
  let stock = 10;

  function renderTxSteps(list) {
    if (!txStepsEl) return;
    txStepsEl.innerHTML = list
      .map(
        (s) => `
      <div class="tx-step tx-step--${s.status}">
        <span class="tx-step__dot">${s.status === 'ok' ? '✓' : s.status === 'err' ? '✕' : s.status === 'undo' ? '↺' : '•'}</span>
        <span>${escapeHtml(s.text)}</span>
      </div>`
      )
      .join('');
  }

  txRunBtn?.addEventListener('click', () => {
    const shouldFail = Boolean(txFailToggle?.checked);
    const traceId = randomTraceId();
    if (stock <= 0) stock = 10;
    const beforeStock = stock;

    if (!shouldFail) {
      stock -= 1;
      if (txStockVal) txStockVal.textContent = String(stock);
      if (txStatusBadge) {
        txStatusBadge.textContent = 'COMMITTED';
        txStatusBadge.className = 'lab-status lab-status--ok';
      }
      renderTxSteps([
        { status: 'ok', text: 'BEGIN TRANSACTION (PostgreSQL READ_COMMITTED)' },
        { status: 'ok', text: `Reserve stock: ${beforeStock} -> ${stock} units` },
        { status: 'ok', text: 'Insert order record into orders table' },
        { status: 'ok', text: 'Payment gateway authorized ($149.00)' },
        { status: 'ok', text: 'COMMIT — All changes persisted atomically' }
      ]);
      emitLog('INFO', 'c.p.ecommerce.OrderService', `@Transactional COMMIT — Order persisted, stock updated ${beforeStock} -> ${stock}`, { traceId });
    } else {
      if (txStockVal) txStockVal.textContent = String(beforeStock);
      if (txStatusBadge) {
        txStatusBadge.textContent = 'ROLLED BACK';
        txStatusBadge.className = 'lab-status lab-status--err';
      }
      renderTxSteps([
        { status: 'ok', text: 'BEGIN TRANSACTION (PostgreSQL READ_COMMITTED)' },
        { status: 'ok', text: `Reserve stock (uncommitted): ${beforeStock} -> ${beforeStock - 1}` },
        { status: 'ok', text: 'Insert order record (uncommitted)' },
        { status: 'err', text: 'PaymentException: Gateway timeout / declined!' },
        { status: 'undo', text: `ROLLBACK — Stock safely reverted to ${beforeStock}, no orphan order!` }
      ]);
      emitLog('ERROR', 'c.p.ecommerce.OrderService', `PaymentException thrown — @Transactional ROLLBACK executed! Stock preserved at ${beforeStock}`, { traceId });
    }
  });

  renderTxSteps([
    { status: 'idle', text: 'Click "Place Order (@Transactional)" to observe atomic commit or rollback.' }
  ]);

  // @ControllerAdvice Error Sandbox
  const adviceBtns = document.querySelectorAll('[data-advice-case]');
  const adviceBadge = document.getElementById('adviceBadge');
  const adviceOutput = document.getElementById('adviceOutput');

  const ADVICE_CASES = {
    valid: {
      status: '201 Created',
      cls: 'lab-status--ok',
      level: 'INFO',
      msg: 'POST /api/v1/users validated successfully -> 201 Created',
      body: { id: 'usr_9081', name: 'Praveen N', email: 'm.n.praveen389@gmail.com', role: 'BACKEND_DEV', status: 'ACTIVE' }
    },
    validation: {
      status: '400 Bad Request',
      cls: 'lab-status--warn',
      level: 'WARN',
      msg: '@ControllerAdvice handled MethodArgumentNotValidException (2 field errors)',
      body: {
        type: 'https://praveen.java/errors/validation-failed',
        title: 'Validation Failed',
        status: 400,
        errors: {
          email: 'must be a well-formed email address',
          quantity: 'must be greater than or equal to 1'
        }
      }
    },
    notfound: {
      status: '404 Not Found',
      cls: 'lab-status--err',
      level: 'WARN',
      msg: '@ControllerAdvice handled ResourceNotFoundException for Order #9999',
      body: {
        type: 'https://praveen.java/errors/not-found',
        title: 'Resource Not Found',
        status: 404,
        detail: "Order with id '9999' was not found",
        instance: '/api/v1/orders/9999'
      }
    }
  };

  adviceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = ADVICE_CASES[btn.dataset.adviceCase];
      if (!c) return;
      const traceId = randomTraceId();
      if (adviceBadge) {
        adviceBadge.textContent = c.status;
        adviceBadge.className = `lab-status ${c.cls}`;
      }
      if (adviceOutput) {
        adviceOutput.innerHTML = highlightJson({ ...c.body, traceId });
      }
      emitLog(c.level, 'c.p.exception.GlobalExceptionHandler', c.msg, { traceId });
    });
  });

  if (adviceOutput) {
    adviceOutput.innerHTML = `<span class="syn-punc">// Test @Valid &amp; @ControllerAdvice responses above</span>`;
  }
})();

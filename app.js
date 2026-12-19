const TRANSLATIONS = {
  en: {
    navWork: 'Work',
    navApproach: 'Approach',
    navContact: 'Contact',
    heroBadge: 'Buenos Aires, AR · AI Workflows, Fintech & Edge Systems',
    heroTitle: 'I build production AI workflows, fintech tools & edge APIs.',
    heroSubtitle:
      'Focused on practical software that ships and runs cleanly in production: Cloudflare Workers, TypeScript + PostgreSQL bots, deterministic financial engines, and Streamable HTTP MCP servers.',
    ctaWork: 'View projects ↓',
    statSystems: 'Shipped systems',
    statChains: 'Live retail APIs',
    statTools: 'Production MCP tools',
    statWorkers: 'Edge Workers live',
    workEyebrow: 'SELECTED WORK',
    workTitle: 'Shipped systems you can inspect right now',
    workDesc:
      'Use <strong>Ping /mcp</strong> on any edge service to query the live Cloudflare Worker directly from your browser.',
    p1Domain: 'Fintech · Retail PWA + MCP',
    p1Summary:
      'Live Argentine supermarket scanner and payment optimizer computing real checkout cost across shelf promos, bank/wallet reintegros, caps, and legal exclusions.',
    p1Bullet1:
      '<strong>11 live chains:</strong> 7 national + 4 regional VTEX/Endeca APIs with full-cart comparison, top-seller search ranking, and 4h Cloudflare Edge cache.',
    p1Bullet2:
      '<strong>Deterministic rules:</strong> auto-classifies legal exclusions (meat, oils, electro, non-stackable deals) plus an offline auto-checking smart shopping list.',
    p1Bullet3:
      '<strong>Multi-surface edge:</strong> React PWA, 54 Edge SSR SEO/GEO routes + <code>/llms.txt</code>, and a public Streamable HTTP MCP server (5 tools).',
    btnOpenApp: 'Open App ↗',
    p4Domain: 'Conversational Fintech · Telegram Bot',
    p4Title: 'Bot Gastos — AI Expense Tracker',
    p4Summary:
      'Multimodal Telegram assistant for personal finance that logs expenses from text, voice notes, or receipt photos with strict financial guardrails and natural-language queries.',
    p4Bullet1:
      '<strong>Multimodal &amp; multi-intent:</strong> transcribes audio (Groq Whisper), parses receipts (Vision), and splits up to 5 instructions per message with Zod validation.',
    p4Bullet2:
      '<strong>Safe human-in-the-loop:</strong> low-confidence parses and receipts require inline button confirmation; destructive commands never run blindly from voice.',
    p4Bullet3:
      '<strong>Production backend:</strong> strict TypeScript, typed PostgreSQL (<code>pg</code>), idempotent ISO-week cron summaries, es-AR Excel-safe CSV export, and DB-free <code>node:test</code> suite.',
    btnTryTelegram: 'Try on Telegram ↗',
    btnViewCode: 'GitHub Repo ↗',
    p2Domain: 'RegTech · x402 Paid MCP + Apify',
    p2Title: 'BCRA Credit Risk & Bounced Checks',
    p2Summary:
      'KYB/KYC credit risk API and MCP server connected directly to Argentina’s Central Bank (BCRA v1.0) with CUIT validation, 24-month debtor history, and a 0–100 risk score.',
    p2Bullet1:
      '<strong>HTTP 402 paywall (<code>x402</code>):</strong> settles $0.02 USDC micropayments on Base per report with OpenAPI 3.1 + Bazaar discovery metadata.',
    p2Bullet2:
      '<strong>Deterministic scoring:</strong> Modulo-11 CUIT checksums, BCRA Situación 1–5 evaluation, unpaid bounced checks totals, and 1h Edge caching.',
    p2Bullet3:
      '<strong>Multi-rail distribution:</strong> live on Cloudflare Workers, Apify Store (Pay-Per-Event), and a ready-to-import n8n screening workflow.',
    p3Domain: 'B2B Data · x402 Paid MCP + Apify',
    p3Title: 'US Federal EHS Compliance Leads',
    p3Summary:
      'Lead-intelligence MCP server and Apify Actor querying US federal environmental &amp; safety enforcement registries (EPA ECHO + OSHA) to score urgent B2B compliance prospects.',
    p3Bullet1:
      '<strong>Urgency scoring (0–100):</strong> normalizes federal penalties, serious violations, and NAICS industry codes into clean CRM-ready B2B records.',
    p3Bullet2:
      '<strong>Dual monetization:</strong> HTTP <code>402</code> USDC on Base ($0.03/query) for autonomous agents + Pay-Per-Event billing on Apify Store.',
    p3Bullet3:
      '<strong>Automation-ready:</strong> OpenAPI 3.1, <code>/.well-known/x402</code>, Streamable HTTP MCP (2 tools), and scheduled n8n alert template.',
    approachEyebrow: 'ENGINEERING APPROACH',
    approachTitle: 'How I build',
    pillar1Title: 'Deterministic logic where accuracy matters',
    pillar1Body:
      'AI handles language, voice, and vision; deterministic code handles money, tax IDs, Zod schemas, exclusion rules, and human-in-the-loop confirmations.',
    pillar2Title: 'Lean edge & backend reliability',
    pillar2Body:
      'Cloudflare Workers, PostgreSQL, versioned Edge caching, idempotent scheduled jobs, rate limiting, and automated unit tests without heavy bloat.',
    pillar3Title: 'Shipped end-to-end',
    pillar3Body:
      'From schema and external API integration to clean mobile UX, Edge SSR indexing, Docker deployment, and machine-readable MCP / OpenAPI endpoints.',
    contactTitle: 'Let’s talk.',
    contactDesc:
      'Open to AI Operations, automation, fintech product, or backend builder roles — and happy to walk through any system above.',
  },
  es: {
    navWork: 'Proyectos',
    navApproach: 'Enfoque',
    navContact: 'Contacto',
    heroBadge: 'Buenos Aires, AR · Flujos de IA, Fintech y Sistemas Edge',
    heroTitle: 'Construyo flujos de IA, herramientas fintech y APIs en producción.',
    heroSubtitle:
      'Enfocado en software práctico que corre limpio en producción: Cloudflare Workers, bots en TypeScript + PostgreSQL, motores financieros determinísticos y servidores MCP.',
    ctaWork: 'Ver proyectos ↓',
    statSystems: 'Sistemas publicados',
    statChains: 'Cadenas retail en vivo',
    statTools: 'Tools MCP activas',
    statWorkers: 'Edge Workers en vivo',
    workEyebrow: 'PROYECTOS SELECCIONADOS',
    workTitle: 'Sistemas reales que podés probar ahora mismo',
    workDesc:
      'Tocá <strong>Ping /mcp</strong> en cualquier servicio edge para consultar el Cloudflare Worker real desde tu navegador.',
    p1Domain: 'Fintech · PWA Retail + MCP',
    p1Summary:
      'Escáner de supermercados en vivo y optimizador de pagos en Argentina que calcula el costo real final cruzando promos de góndola, reintegros bancarios, topes y exclusiones legales.',
    p1Bullet1:
      '<strong>11 cadenas en vivo:</strong> 7 nacionales + 4 regionales (APIs VTEX/Endeca) con comparador de changuito completo, ranking por más vendidos y caché Edge de 4 hs.',
    p1Bullet2:
      '<strong>Reglas determinísticas:</strong> clasifica exclusiones legales (carne, aceite, electro, ofertas no acumulables) y suma lista de compras inteligente que se tacha sola offline.',
    p1Bullet3:
      '<strong>Arquitectura multicanal:</strong> PWA en React, 54 rutas SSR de SEO/GEO + <code>/llms.txt</code> y servidor MCP público Streamable HTTP (5 tools).',
    btnOpenApp: 'Abrir App ↗',
    p4Domain: 'Fintech Conversacional · Bot Telegram',
    p4Title: 'Bot Gastos — Anotador Inteligente',
    p4Summary:
      'Asistente financiero multimodal para Telegram que registra gastos desde texto, audios o fotos de tickets con confirmaciones seguras, topes por categoría y consultas en lenguaje natural.',
    p4Bullet1:
      '<strong>Pipeline multimodal y multi-orden:</strong> transcribe audios (Groq Whisper), lee tickets (Visión) y separa hasta 5 instrucciones por mensaje validadas con Zod.',
    p4Bullet2:
      '<strong>Guardrails financieros:</strong> lecturas dudosas y tickets requieren confirmación con botones inline; ninguna acción destructiva se ejecuta a ciegas por voz.',
    p4Bullet3:
      '<strong>Backend sólido:</strong> TypeScript estricto, PostgreSQL tipado (<code>pg</code>), resúmenes semanales idempotentes por zona horaria, CSV compatible con Excel es-AR y tests <code>node:test</code> sin DB.',
    btnTryTelegram: 'Probar en Telegram ↗',
    btnViewCode: 'Ver Código ↗',
    p2Domain: 'RegTech · MCP Pago x402 + Apify',
    p2Title: 'Riesgo Crediticio BCRA y Cheques',
    p2Summary:
      'API y servidor MCP de evaluación KYB/KYC conectado directo a la Central de Deudores oficial del BCRA (v1.0) con validación de CUIT, historial de 24 meses y score de riesgo 0–100.',
    p2Bullet1:
      '<strong>Paywall HTTP 402 (<code>x402</code>):</strong> cobra US$0.02 en USDC sobre Base por reporte, con OpenAPI 3.1 y metadatos de descubrimiento Bazaar.',
    p2Bullet2:
      '<strong>Scoring determinístico:</strong> validación de CUIT módulo 11, análisis de Situación 1–5, cheques impagos y caché Edge de 1 hora.',
    p2Bullet3:
      '<strong>Distribución multicanal:</strong> productivo en Cloudflare Workers, publicado en Apify Store (Pay-Per-Event) + template listo para n8n.',
    p3Domain: 'Datos B2B · MCP Pago x402 + Apify',
    p3Title: 'US Federal EHS Compliance Leads',
    p3Summary:
      'Servidor MCP y Apify Actor que consulta registros federales oficiales de EE.UU. (EPA ECHO + OSHA) para rankear empresas B2B con multas recientes según urgencia comercial.',
    p3Bullet1:
      '<strong>Scoring de urgencia (0–100):</strong> normaliza multas federales, infracciones prioritarias y códigos NAICS en leads B2B listos para CRM.',
    p3Bullet2:
      '<strong>Doble monetización:</strong> micropagos HTTP <code>402</code> en USDC sobre Base (US$0.03/consulta) para agentes autónomos + facturación Pay-Per-Event en Apify.',
    p3Bullet3:
      '<strong>Listo para automatizar:</strong> OpenAPI 3.1, <code>/.well-known/x402</code>, MCP Streamable HTTP (2 tools) y monitor programado en n8n.',
    approachEyebrow: 'ENFOQUE DE INGENIERÍA',
    approachTitle: 'Cómo trabajo',
    pillar1Title: 'Lógica determinística donde importan los números',
    pillar1Body:
      'La IA resuelve lenguaje, voz y visión; el código determinístico resuelve plata, CUITs, esquemas Zod, exclusiones legales y confirmaciones con el usuario.',
    pillar2Title: 'Confiabilidad en Edge y Backend',
    pillar2Body:
      'Cloudflare Workers, PostgreSQL, caché Edge versionado, jobs programados idempotentes, rate limiting y tests unitarios limpios sin sobre-ingeniería.',
    pillar3Title: 'Entrega punta a punta',
    pillar3Body:
      'Desde el modelo de datos e integraciones externas hasta UX móvil limpia, SSR indexable, deploy con Docker y endpoints MCP / OpenAPI listos para agentes.',
    contactTitle: 'Hablemos.',
    contactDesc:
      'Abierto a roles de AI Operations, automatización, producto fintech o backend — y con gusto te muestro cualquiera de estos sistemas en vivo.',
  },
};

function applyLanguage(lang) {
  const safeLang = lang === 'es' ? 'es' : 'en';
  const dict = TRANSLATIONS[safeLang];
  document.documentElement.lang = safeLang === 'es' ? 'es-AR' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-lang') === safeLang);
  });

  try {
    localStorage.setItem('romeagus_portfolio_lang', safeLang);
  } catch {}
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function pingMcpEndpoint(endpoint, drawerEl, buttonEl) {
  if (!drawerEl.hidden && drawerEl.dataset.loaded === '1') {
    drawerEl.hidden = true;
    return;
  }

  const originalText = buttonEl.textContent;
  buttonEl.disabled = true;
  buttonEl.textContent = 'Pinging...';
  drawerEl.hidden = false;
  drawerEl.innerHTML = `
    <div class="inspector-bar">
      <div class="inspector-meta"><span>GET ${escapeHtml(endpoint)}</span></div>
      <button type="button" class="inspector-close">Close ×</button>
    </div>
    <pre class="inspector-pre">Connecting to Cloudflare Edge Worker...</pre>
  `;

  const startedAt = performance.now();
  try {
    const res = await fetch(endpoint, { method: 'GET', headers: { Accept: 'application/json' } });
    const elapsedMs = Math.round(performance.now() - startedAt);
    const data = await res.json();
    const pretty = JSON.stringify(data, null, 2);

    drawerEl.dataset.loaded = '1';
    drawerEl.innerHTML = `
      <div class="inspector-bar">
        <div class="inspector-meta">
          <span class="${res.ok ? 'badge-ok' : 'badge-err'}">HTTP ${res.status}</span>
          <span>${elapsedMs} ms</span>
          <span>GET ${escapeHtml(endpoint)}</span>
        </div>
        <button type="button" class="inspector-close">Close ×</button>
      </div>
      <pre class="inspector-pre">${escapeHtml(pretty)}</pre>
    `;
  } catch (err) {
    drawerEl.dataset.loaded = '0';
    drawerEl.innerHTML = `
      <div class="inspector-bar">
        <div class="inspector-meta">
          <span class="badge-err">NETWORK ERROR</span>
          <span>GET ${escapeHtml(endpoint)}</span>
        </div>
        <button type="button" class="inspector-close">Close ×</button>
      </div>
      <pre class="inspector-pre">${escapeHtml(err instanceof Error ? err.message : String(err))}</pre>
    `;
  } finally {
    buttonEl.disabled = false;
    buttonEl.textContent = originalText;
    const closeBtn = drawerEl.querySelector('.inspector-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        drawerEl.hidden = true;
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  let initialLang = 'en';
  if (urlLang === 'es' || urlLang === 'en') {
    initialLang = urlLang;
  } else {
    try {
      const saved = localStorage.getItem('romeagus_portfolio_lang');
      if (saved === 'es' || saved === 'en') {
        initialLang = saved;
      } else if (navigator.language && navigator.language.toLowerCase().startsWith('es')) {
        initialLang = 'es';
      }
    } catch {}
  }
  applyLanguage(initialLang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  document.querySelectorAll('.js-ping-mcp').forEach((btn) => {
    btn.addEventListener('click', () => {
      const endpoint = btn.getAttribute('data-endpoint');
      const targetId = btn.getAttribute('data-target');
      const drawer = document.getElementById(targetId);
      if (endpoint && drawer) {
        pingMcpEndpoint(endpoint, drawer, btn);
      }
    });
  });
});

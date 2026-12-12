const TRANSLATIONS = {
  en: {
    navProjects: 'Projects',
    navStack: 'Architecture',
    navContact: 'Contact',
    heroBadge: 'Buenos Aires, Argentina · Shipping AI Agents & Fintech Edge Systems',
    heroTitle: 'Building production MCP servers, agentic payment APIs & fintech tools.',
    heroSubtitle:
      'I build and operate real-world edge software on Cloudflare Workers: Streamable HTTP Model Context Protocol (MCP) servers, <code>x402</code> USDC micropayment paywalls on Base, Apify Actors, and live retail/banking optimizers.',
    ctaProjects: 'Inspect live systems ↓',
    metricWorkers: 'Live Cloudflare Edge Workers',
    metricTools: 'Streamable HTTP MCP Tools',
    metricActors: 'Published Pay-Per-Event Actors',
    projectsEyebrow: 'IN PRODUCTION',
    projectsTitle: 'Live systems you can test right now',
    projectsDesc:
      'Click <strong>Ping /mcp</strong> on any system to query the live production Cloudflare Worker directly from your browser and inspect its real JSON-RPC discovery payload.',
    p1Domain: 'Fintech · Retail PWA + Public MCP',
    p1Summary:
      'Smart Argentine payment optimizer and live supermarket barcode scanner that computes true checkout cost by combining real-time shelf promos, bank/wallet reintegros, weekly/monthly cap tracking, and per-bank legal product exclusions.',
    p1Bullet1:
      '<strong>Live 7-chain retail lookup:</strong> queries VTEX (Carrefour, Día, Jumbo, Disco, Vea, ChangoMÁS) &amp; Coto Endeca APIs with 4-hour Cloudflare Edge caching and IP rate limiting.',
    p1Bullet2:
      '<strong>Legal exclusion engine:</strong> auto-classifies scanned items (meat, oils, electro, alcohol, non-stackable shelf deals) from supermarket category trees and dynamically re-ranks the winning card.',
    p1Bullet3:
      '<strong>Multi-channel architecture:</strong> single data engine powering React PWA, 27 Edge SSR GEO/SEO pages (<code>/descuentos/*</code>), and a public Streamable HTTP MCP server (4 tools at <code>/mcp</code>).',
    btnOpenApp: 'Open Web App ↗',
    p2Domain: 'RegTech · x402 Paid MCP + Apify Actor',
    p2Title: 'Argentina BCRA Credit Risk & Bounced Checks',
    p2Summary:
      'Automated KYB/KYC risk screening API and MCP server connected directly to Argentina’s Central Bank (BCRA Central de Deudores v1.0). Validates CUIT/CUIL checksums, inspects 24-month debtor history &amp; bounced checks, and returns a 0–100 credit risk verdict.',
    p2Bullet1:
      '<strong>Agentic HTTP 402 paywall (<code>x402</code>):</strong> settles $0.02 USDC micropayments on Base (<code>eip155:8453</code>) per paid risk report, with OpenAPI 3.1 + Bazaar discovery metadata.',
    p2Bullet2:
      '<strong>Zero-key official data + deterministic scoring:</strong> Modulo-11 CUIT validator, BCRA Situación 1–5 analysis, unpaid rejected checks aggregation, and 1-hour Edge caching.',
    p2Bullet3:
      '<strong>Multi-rail distribution:</strong> live on Cloudflare Workers (<code>x402scan</code> &amp; Glama), published on Apify Store (Pay-Per-Event), plus a ready-to-import n8n screening workflow.',
    p3Domain: 'B2B Compliance · x402 Paid MCP + Apify Actor',
    p3Title: 'US Federal EHS Violations & B2B Compliance Leads',
    p3Summary:
      'Lead-intelligence MCP server and Apify Actor querying official US federal environmental &amp; workplace safety enforcement registries (US EPA ECHO + optional DOL OSHA v4) to rank high-urgency B2B compliance prospects for insurers, consultants, and legal teams.',
    p3Bullet1:
      '<strong>Commercial urgency scoring (0–100):</strong> normalizes multi-agency penalties, serious/high-priority violations, and NAICS industry filters into actionable B2B lead records.',
    p3Bullet2:
      '<strong>Dual monetization rails:</strong> HTTP <code>402</code> USDC micropayments on Base ($0.03/query) for autonomous AI agents + Pay-Per-Event billing on Apify Store for scraping/ops teams.',
    p3Bullet3:
      '<strong>End-to-end automation:</strong> exposes OpenAPI 3.1, <code>/.well-known/x402</code>, Streamable HTTP MCP (2 tools), and a scheduled n8n hot-leads monitor template.',
    stackEyebrow: 'ARCHITECTURE & FOCUS',
    stackTitle: 'How these systems are built',
    pillar1Title: 'Agentic Protocols & Payments',
    pillar1Body:
      'Streamable HTTP MCP servers (JSON-RPC 2.0) designed for Claude, Cursor, and autonomous agents, paired with <code>x402</code> HTTP 402 paywalls, Bazaar schemas, and OpenAPI 3.1 discovery so machines can discover and pay per call without API keys.',
    pillar2Title: 'Edge-First Infrastructure',
    pillar2Body:
      'Stateless Cloudflare Workers with versioned Edge Cache API keys, per-IP rate limiting, structured JSON observability logs, and server-side rendered SEO/GEO pages serving sub-50ms cached responses globally.',
    pillar3Title: 'Deterministic Domain Engines',
    pillar3Body:
      'Zero LLM guesswork where math and compliance matter: Modulo-11 tax ID verification, real-time supermarket gondola/promo parsers, legal product-exclusion classifiers, and transparent risk scoring.',
    contactEyebrow: 'GET IN TOUCH',
    contactTitle: 'Let’s build something useful.',
    contactDesc:
      'Interested in AI agent infrastructure, MCP integrations, fintech products, or automated B2B data pipelines. Reach out on GitHub or inspect any of the live endpoints above.',
  },
  es: {
    navProjects: 'Proyectos',
    navStack: 'Arquitectura',
    navContact: 'Contacto',
    heroBadge: 'Buenos Aires, Argentina · Agentes IA, Servidores MCP y Sistemas Fintech',
    heroTitle: 'Construyo servidores MCP, APIs de pagos agénticos y herramientas fintech en producción.',
    heroSubtitle:
      'Desarrollo y opero software en el borde sobre Cloudflare Workers: servidores Model Context Protocol (MCP) vía Streamable HTTP, paywalls <code>x402</code> en USDC sobre Base, Actors en Apify y optimizadores de pagos/retail en vivo.',
    ctaProjects: 'Probar sistemas en vivo ↓',
    metricWorkers: 'Cloudflare Workers en producción',
    metricTools: 'Tools MCP (Streamable HTTP)',
    metricActors: 'Actors publicados (Pay-Per-Event)',
    projectsEyebrow: 'EN PRODUCCIÓN',
    projectsTitle: 'Sistemas reales que podés probar ahora mismo',
    projectsDesc:
      'Hacé clic en <strong>Ping /mcp</strong> en cualquier proyecto para consultar el Cloudflare Worker real desde tu navegador y ver su respuesta JSON-RPC en vivo.',
    p1Domain: 'Fintech · PWA Retail + MCP Público',
    p1Summary:
      'Optimizador de medios de pago en Argentina y escáner de precios de supermercado en vivo que calcula el monto real final cruzando promos de góndola, reintegros bancarios, topes semanales/mensuales y exclusiones legales por cadena.',
    p1Bullet1:
      '<strong>Consulta en vivo a 7 cadenas:</strong> integra APIs públicas de VTEX (Carrefour, Día, Jumbo, Disco, Vea, ChangoMÁS) y Endeca de Coto con caché en el borde de 4 horas y rate limit por IP.',
    p1Bullet2:
      '<strong>Motor de exclusiones legales:</strong> clasifica automáticamente cada producto escaneado (carnes, aceites, electro, alcohol, ofertas no acumulables) desde el árbol de categorías del súper y recalcula la tarjeta ganadora.',
    p1Bullet3:
      '<strong>Arquitectura multicanal:</strong> una sola fuente de verdad que alimenta la PWA en React, 27 páginas SSR de SEO/GEO (<code>/descuentos/*</code>) y un servidor MCP público con 4 herramientas en <code>/mcp</code>.',
    btnOpenApp: 'Abrir Web App ↗',
    p2Domain: 'RegTech · MCP Pago x402 + Apify Actor',
    p2Title: 'Argentina BCRA Credit Risk & Cheques Rechazados',
    p2Summary:
      'API y servidor MCP de evaluación crediticia KYB/KYC conectado directo a la API oficial del BCRA (Central de Deudores v1.0). Valida CUIT/CUIL, analiza historial de 24 meses y cheques rechazados y devuelve un score de riesgo 0–100.',
    p2Bullet1:
      '<strong>Paywall agéntico HTTP 402 (<code>x402</code>):</strong> cobra US$0.02 en USDC sobre Base (<code>eip155:8453</code>) por reporte pago, con especificación OpenAPI 3.1 y metadatos Bazaar.',
    p2Bullet2:
      '<strong>Datos oficiales sin API key + scoring determinístico:</strong> validador de CUIT módulo 11, situación BCRA 1–5, cálculo de cheques impagos y caché en Cloudflare Edge de 1 hora.',
    p2Bullet3:
      '<strong>Distribución multicanal:</strong> productivo en Cloudflare Workers (listado en <code>x402scan</code> y Glama), publicado en Apify Store (Pay-Per-Event) y acompañado por un template listo de n8n.',
    p3Domain: 'B2B Compliance · MCP Pago x402 + Apify Actor',
    p3Title: 'US Federal EHS Violations & B2B Compliance Leads',
    p3Summary:
      'Servidor MCP y Apify Actor de inteligencia comercial que consulta registros federales oficiales de EE.UU. (EPA ECHO + modo opcional DOL OSHA v4) para rankear prospectos B2B de compliance según urgencia para aseguradoras y consultoras.',
    p3Bullet1:
      '<strong>Scoring comercial de urgencia (0–100):</strong> normaliza multas federales, infracciones prioritarias y códigos industriales NAICS en leads B2B listos para CRM.',
    p3Bullet2:
      '<strong>Doble riel de monetización:</strong> micropagos HTTP <code>402</code> en USDC sobre Base (US$0.03/consulta) para agentes autónomos + facturación Pay-Per-Event en Apify Store.',
    p3Bullet3:
      '<strong>Automatización punta a punta:</strong> expone OpenAPI 3.1, <code>/.well-known/x402</code>, MCP Streamable HTTP (2 tools) y workflow programado en n8n.',
    stackEyebrow: 'ARQUITECTURA Y ENFOQUE',
    stackTitle: 'Cómo están construidos estos sistemas',
    pillar1Title: 'Protocolos Agénticos y Pagos',
    pillar1Body:
      'Servidores MCP Streamable HTTP (JSON-RPC 2.0) pensados para Claude, Cursor y agentes autónomos, combinados con paywalls <code>x402</code> HTTP 402, esquemas Bazaar y OpenAPI 3.1 para cobro máquina a máquina sin API keys.',
    pillar2Title: 'Infraestructura Edge-First',
    pillar2Body:
      'Cloudflare Workers stateless con claves versionadas de Edge Cache API, rate limit por IP, logs estructurados en JSON y páginas SSR de SEO/GEO con respuestas en menos de 50 ms.',
    pillar3Title: 'Motores Determinísticos de Dominio',
    pillar3Body:
      'Cero adivinación de LLM donde importan los números y las reglas: verificación módulo 11 de CUIT, parsers en vivo de promos de góndola, clasificadores de exclusiones legales y scoring transparente.',
    contactEyebrow: 'CONTACTO',
    contactTitle: 'Construyamos algo útil.',
    contactDesc:
      'Interesado en infraestructura de agentes IA, integraciones MCP, productos fintech y pipelines B2B automatizados. Escribime por GitHub o probá en vivo cualquiera de los endpoints de arriba.',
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
      if (saved === 'es' || saved === 'en') initialLang = saved;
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

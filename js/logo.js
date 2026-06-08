/* ─────────────────────────────────────────
   DOCFLOW — logo.js
   Renders the DocFlow logo (SVG inline)
   matching the uploaded brand image.
───────────────────────────────────────── */

/**
 * Returns the DocFlow logo SVG string.
 * @param {number} size - icon size in px (default 36)
 * @param {boolean} showText - show text beside icon
 * @param {boolean} showTagline - show "ORGANIZE. PLANEJE. ENTREGUE."
 * @param {string} textColor - CSS color for text (optional)
 */
function dfLogoHTML(size = 36, showText = true, showTagline = false, textColor = null) {
  const s = size;
  const textStyle = textColor ? `style="color:${textColor}"` : '';

  const svg = `
<svg class="df-logo-svg" width="${s}" height="${s}" viewBox="0 0 48 56" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Document shape -->
  <path d="M8 4C8 1.79086 9.79086 0 12 0H32L48 16V52C48 54.2091 46.2091 56 44 56H12C9.79086 56 8 54.2091 8 52V4Z"
    fill="none" stroke="#0F1C36" stroke-width="3" stroke-linejoin="round"/>
  <!-- Folded corner -->
  <path d="M32 0L48 16H36C33.7909 16 32 14.2091 32 12V0Z"
    fill="#E2E8F0" stroke="#0F1C36" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Line 1 — teal/green -->
  <rect x="0" y="22" width="22" height="4.5" rx="2.25" fill="#2DD4BF"/>
  <!-- Line 2 — blue -->
  <rect x="0" y="30" width="28" height="4.5" rx="2.25" fill="#3B82F6"/>
  <!-- Line 3 — purple -->
  <rect x="0" y="38" width="18" height="4.5" rx="2.25" fill="#8B5CF6"/>
</svg>`;

  if (!showText) return svg;

  return `
<div class="df-logo-wrap">
  ${svg}
  <div>
    <div class="df-logo-text" ${textStyle}>Doc Flow</div>
    ${showTagline ? `<div class="df-logo-tagline">Organize. Planeje. Entregue.</div>` : ''}
  </div>
</div>`;
}

/**
 * Inject logo into all elements with [data-logo] attribute.
 * Attributes:
 *   data-logo-size="36"
 *   data-logo-text="true"
 *   data-logo-tagline="false"
 */
function initLogos() {
  document.querySelectorAll('[data-logo]').forEach(el => {
    const size     = parseInt(el.dataset.logoSize     || 36);
    const text     = el.dataset.logoText     !== 'false';
    const tagline  = el.dataset.logoTagline  === 'true';
    const color    = el.dataset.logoColor    || null;
    el.innerHTML   = dfLogoHTML(size, text, tagline, color);
  });
}

document.addEventListener('DOMContentLoaded', initLogos);

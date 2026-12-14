// Crisp SVG definitions for the Just Group letterhead banner and footer
// and a canvas rasterizer for embedding into PDF with exact Arabic text shaping.

export const HEADER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 132" width="900" height="132">
  <defs>
    <linearGradient id="bannerBg" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f7f7f7"/>
      <stop offset="42%" stop-color="#f5f5f5"/>
      <stop offset="100%" stop-color="#eeeeee"/>
    </linearGradient>
    <clipPath id="bannerClip">
      <rect x="0" y="0" width="900" height="132"/>
    </clipPath>
  </defs>

  <!-- Subtle background -->
  <rect x="0" y="0" width="900" height="132" fill="url(#bannerBg)"/>
  <g clip-path="url(#bannerClip)" opacity="0.55">
    <polygon points="365,132 455,0 560,0 470,132" fill="#e7e7e7"/>
    <polygon points="520,132 610,0 715,0 625,132" fill="#e5e5e5"/>
    <polygon points="695,132 785,0 900,0 900,132" fill="#e8e8e8"/>
  </g>

  <!-- Left: Just Group Logo -->
  <g transform="translate(122, 42)">
    <circle cx="-12" cy="-21" r="10.5" fill="#2b2b2b"/>
    <circle cx="15" cy="-12" r="5" fill="#777777"/>
    <circle cx="31" cy="-20" r="8" fill="#686868"/>
    <circle cx="-26" cy="4" r="11" fill="#787878"/>
    <circle cx="0" cy="-2" r="7.5" fill="#5e5e5e"/>
    <circle cx="-6" cy="18" r="11.5" fill="#262626"/>
    <circle cx="24" cy="14" r="5.5" fill="#7c7c7c"/>
  </g>

  <text x="128" y="92" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="18.5" font-weight="500" letter-spacing="5" fill="#2b2b2b">JUST GROUP</text>
  <text x="128" y="112" text-anchor="middle" font-family="'Segoe UI', Tahoma, Arial, sans-serif" font-size="14" font-weight="600" fill="#2b2b2b">جست جروب</text>

  <!-- Right: Our Values are as Follows -->
  <text x="530" y="21" font-family="Georgia, 'Times New Roman', serif" font-size="15.5" font-style="italic" font-weight="600" fill="#333333">Our Values are as Follows:</text>

  <!-- Box 1: QUALITY & SPEED -->
  <g transform="translate(532, 29)">
    <rect x="0" y="4" width="168" height="24" rx="2" fill="#f7f7f7" stroke="#666666" stroke-width="1"/>
    <rect x="24" y="0" width="120" height="9" fill="#eeeeee"/>
    <text x="84" y="7" text-anchor="middle" font-family="Georgia, serif" font-size="7.5" letter-spacing="0.5" fill="#333333">OUR PRIORITY IS</text>
    <text x="84" y="22.5" text-anchor="middle" font-family="Georgia, serif" font-size="12.5" font-weight="600" letter-spacing="0.5" fill="#333333">QUALITY &amp; SPEED</text>
  </g>

  <!-- Box 2: ON PRODUCT -->
  <g transform="translate(712, 29)">
    <rect x="0" y="4" width="168" height="24" rx="2" fill="#f7f7f7" stroke="#666666" stroke-width="1"/>
    <rect x="14" y="0" width="140" height="9" fill="#eeeeee"/>
    <text x="84" y="7" text-anchor="middle" font-family="Georgia, serif" font-size="7.2" letter-spacing="0.3" fill="#333333">CONTINUOUS INNOVATION</text>
    <text x="84" y="22.5" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="600" letter-spacing="0.5" fill="#333333">ON PRODUCT</text>
  </g>

  <!-- Box 3: COMMON GOAL -->
  <g transform="translate(532, 62)">
    <rect x="0" y="4" width="168" height="24" rx="2" fill="#f7f7f7" stroke="#666666" stroke-width="1"/>
    <rect x="14" y="0" width="140" height="9" fill="#eeeeee"/>
    <text x="84" y="7" text-anchor="middle" font-family="Georgia, serif" font-size="7.2" letter-spacing="0.3" fill="#333333">A UNIFIED TEAM WITH A</text>
    <text x="84" y="22.5" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="600" letter-spacing="0.5" fill="#333333">COMMON GOAL</text>
  </g>

  <!-- Box 4: HAPPY -->
  <g transform="translate(712, 62)">
    <rect x="0" y="4" width="168" height="24" rx="2" fill="#f7f7f7" stroke="#666666" stroke-width="1"/>
    <rect x="20" y="0" width="128" height="9" fill="#eeeeee"/>
    <text x="84" y="7" text-anchor="middle" font-family="Georgia, serif" font-size="7.2" letter-spacing="0.4" fill="#333333">EVERY CUSTOMER IS</text>
    <text x="84" y="22.5" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="600" letter-spacing="1" fill="#333333">HAPPY</text>
  </g>

  <!-- Box 5: DEVELOPMENT -->
  <g transform="translate(532, 95)">
    <rect x="0" y="4" width="168" height="24" rx="2" fill="#f7f7f7" stroke="#666666" stroke-width="1"/>
    <rect x="14" y="0" width="140" height="9" fill="#eeeeee"/>
    <text x="84" y="7" text-anchor="middle" font-family="Georgia, serif" font-size="7.2" letter-spacing="0.3" fill="#333333">CONTINUOUS LEARNING &amp;</text>
    <text x="84" y="22.5" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="600" letter-spacing="0.5" fill="#333333">DEVELOPMENT</text>
  </g>

  <!-- Box 6: OUR PARTNER -->
  <g transform="translate(712, 95)">
    <rect x="0" y="4" width="168" height="24" rx="2" fill="#f7f7f7" stroke="#666666" stroke-width="1"/>
    <rect x="22" y="0" width="124" height="9" fill="#eeeeee"/>
    <text x="84" y="7" text-anchor="middle" font-family="Georgia, serif" font-size="7.5" letter-spacing="0.4" fill="#333333">EACH EMPLOYEE IS</text>
    <text x="84" y="22.5" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="600" letter-spacing="0.5" fill="#333333">OUR PARTNER</text>
  </g>
</svg>`;

export const FOOTER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 54" width="900" height="54">
  <!-- Left & Right horizontal rules -->
  <line x1="0" y1="6" x2="185" y2="6" stroke="#888888" stroke-width="1.2"/>
  <line x1="715" y1="6" x2="900" y2="6" stroke="#888888" stroke-width="1.2"/>

  <!-- Phone Icon Circle -->
  <g transform="translate(212, 27)">
    <circle cx="0" cy="0" r="11" fill="#1e1e1e"/>
    <path d="M-4.5,-4.5 L-2,-4.5 L-1,-1.8 L-2.4,-0.8 C-1.6,0.9 -0.5,2 1.2,2.8 L2.2,1.4 L4.9,2.4 L4.9,4.9 C4.9,5.3 4.5,5.6 4,5.6 C-1.3,5.3 -5.3,1.3 -5.6,-4 C-5.6,-4.3 -5.1,-4.5 -4.5,-4.5 Z" fill="#ffffff"/>
  </g>
  <text x="230" y="31" font-family="'Segoe UI', Arial, sans-serif" font-size="11.5" font-weight="700" fill="#222222">+971 3 7616131</text>

  <!-- Globe Icon Circle -->
  <g transform="translate(348, 27)">
    <circle cx="0" cy="0" r="11" fill="#1e1e1e"/>
    <circle cx="0" cy="0" r="6.5" fill="none" stroke="#ffffff" stroke-width="1.2"/>
    <ellipse cx="0" cy="0" rx="3" ry="6.5" fill="none" stroke="#ffffff" stroke-width="1.1"/>
    <line x1="-6.5" y1="0" x2="6.5" y2="0" stroke="#ffffff" stroke-width="1.1"/>
    <line x1="-5.4" y1="-3" x2="5.4" y2="-3" stroke="#ffffff" stroke-width="0.9"/>
    <line x1="-5.4" y1="3" x2="5.4" y2="3" stroke="#ffffff" stroke-width="0.9"/>
  </g>
  <text x="366" y="23" font-family="'Segoe UI', Arial, sans-serif" font-size="10.5" font-weight="700" fill="#222222">hr@justgroup.ae</text>
  <text x="366" y="36" font-family="'Segoe UI', Arial, sans-serif" font-size="10.5" font-weight="700" fill="#222222">www.justgroup.ae</text>

  <!-- Location Pin Icon Circle -->
  <g transform="translate(490, 27)">
    <circle cx="0" cy="0" r="11" fill="#1e1e1e"/>
    <path d="M0,-6.5 C-2.8,-6.5 -5,-4.3 -5,-1.5 C-5,2.2 0,7 0,7 C0,7 5,2.2 5,-1.5 C5,-4.3 2.8,-6.5 0,-6.5 Z" fill="#ffffff"/>
    <circle cx="0" cy="-1.6" r="1.8" fill="#1e1e1e"/>
  </g>
  <text x="508" y="23" font-family="'Segoe UI', Arial, sans-serif" font-size="10.5" font-weight="700" fill="#222222">Head Office Address: UAE - Abu Dhabi</text>
  <text x="508" y="36" font-family="'Segoe UI', Arial, sans-serif" font-size="10.5" font-weight="700" fill="#222222">Al Ain - Khalifa Street</text>
</svg>`;

/**
 * Converts an SVG string to a high-DPI PNG data URL using an offscreen canvas.
 * This preserves browser font shaping (including Arabic script) in pdfmake.
 */
export async function svgToPngDataUrl(svg: string, width: number, height: number, scale = 3): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = width * scale;
        canvas.height = height * scale;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Could not initialize 2D canvas context'));
          return;
        }
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0, width, height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL('image/png'));
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };

    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };

    img.src = url;
  });
}

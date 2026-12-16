// Egen illustration: villa med solceller och hembatteri, kopplad till elnätet.
// Batteriet skickar och tar emot ström medan frekvenskurvan hålls runt 50 Hz.
export default function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 520 420" role="img" aria-label="Villa med hembatteri som hjälper elnätet att hålla balansen">
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e2f2ea" />
          <stop offset="1" stopColor="#f4f6f1" />
        </linearGradient>
        <linearGradient id="panel" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1e4b6e" />
          <stop offset="1" stopColor="#0d2a2c" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="500" height="400" rx="36" fill="url(#sky)" />
      {/* sol */}
      <circle cx="96" cy="86" r="30" fill="#ffc23d" />
      <g stroke="#ffc23d" strokeWidth="5" strokeLinecap="round">
        <path d="M96 38v-12M96 146v-12M48 86H36M156 86h-12M62 52l-8-8M138 128l-8-8M62 120l-8 8M138 44l-8 8" />
      </g>
      {/* frekvenskurva */}
      <g>
        <rect x="290" y="44" width="196" height="92" rx="18" fill="#0d2a2c" />
        <text x="306" y="68" fill="#c8f03c" fontFamily="monospace" fontSize="13" fontWeight="600">50,00 Hz</text>
        <path d="M304 106h170" stroke="#ffffff" strokeOpacity=".18" strokeDasharray="4 5" />
        <path d="M304 106c14 0 14-16 28-16s14 30 28 30 14-22 28-22 14 12 28 12 14-4 28-4 12 0 30 0" fill="none" stroke="#c8f03c" strokeWidth="4" strokeLinecap="round">
          <animate attributeName="d" dur="4s" repeatCount="indefinite"
            values="M304 106c14 0 14-16 28-16s14 30 28 30 14-22 28-22 14 12 28 12 14-4 28-4 12 0 30 0;M304 106c14 0 14-8 28-8s14 14 28 14 14-10 28-10 14 6 28 6 14-2 28-2 12 0 30 0;M304 106c14 0 14-16 28-16s14 30 28 30 14-22 28-22 14 12 28 12 14-4 28-4 12 0 30 0" />
        </path>
      </g>
      {/* mark */}
      <path d="M10 344h500v30a36 36 0 0 1-36 36H46a36 36 0 0 1-36-36z" fill="#cfe5d6" />
      {/* hus */}
      <g>
        <rect x="70" y="222" width="200" height="124" fill="#ffffff" stroke="#0d2a2c" strokeWidth="4" />
        <path d="M56 230 170 150l114 80z" fill="#fde6dc" stroke="#0d2a2c" strokeWidth="4" strokeLinejoin="round" />
        {/* solpaneler */}
        <g transform="translate(176 172) skewY(35)">
          <rect x="0" y="-30" width="78" height="40" rx="3" fill="url(#panel)" />
          <path d="M26 -30v40M52 -30v40M0 -10h78" stroke="#7fb0d6" strokeWidth="1.5" />
        </g>
        <rect x="100" y="254" width="44" height="40" rx="4" fill="#e2edf6" stroke="#0d2a2c" strokeWidth="3" />
        <path d="M122 254v40M100 274h44" stroke="#0d2a2c" strokeWidth="2" />
        <rect x="172" y="278" width="36" height="68" rx="4" fill="#0b7a5e" stroke="#0d2a2c" strokeWidth="3" />
        <circle cx="200" cy="314" r="3" fill="#c8f03c" />
      </g>
      {/* hembatteri */}
      <g>
        <rect x="226" y="270" width="34" height="62" rx="8" fill="#0d2a2c" />
        <rect x="233" y="280" width="20" height="40" rx="4" fill="#173b3e" />
        <rect x="233" y="296" width="20" height="24" rx="4" fill="#c8f03c">
          <animate attributeName="height" values="24;34;14;24" dur="5s" repeatCount="indefinite" />
          <animate attributeName="y" values="296;286;306;296" dur="5s" repeatCount="indefinite" />
        </rect>
        <path d="M243 262l-6 10h8l-6 10" fill="none" stroke="#ffc23d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* ledning till nätet */}
      <path id="wire" d="M260 300c50 0 70-40 120-60s60-20 80-20" fill="none" stroke="#0d2a2c" strokeWidth="3" />
      <circle r="6" fill="#c8f03c" stroke="#0d2a2c" strokeWidth="2">
        <animateMotion dur="3s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear">
          <mpath href="#wire" />
        </animateMotion>
      </circle>
      {/* elstolpe */}
      <g stroke="#0d2a2c" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M454 344 470 190l16 154M462 262h16M458 300h24M447 344h46" />
        <path d="M444 214h52M450 230h40" />
      </g>
      {/* mynt */}
      <g>
        <circle cx="330" cy="318" r="22" fill="#ffc23d" stroke="#0d2a2c" strokeWidth="3" />
        <text x="330" y="325" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0d2a2c">kr</text>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="2.6s" repeatCount="indefinite" />
      </g>
    </svg>
  );
}

// HeroDataVisuals — a decorative background layer for the Hero section.
// What it controls: subtle animated data-inspired graphics (line charts, bar
// charts, connected nodes) rendered behind the hero content.
// When to edit: only if you want to change the decorative graphics' appearance,
// position, or animation timing.
//
// IMPORTANT:
// - This layer uses pointer-events: none so it never blocks buttons or links.
// - It is positioned absolutely behind the hero content (z-0).
// - All animations are disabled under prefers-reduced-motion (handled in index.css).
// - Elements are progressively hidden on smaller screens to reduce visual clutter.

// Builds an outlined gear path (trapezoid teeth) centred on (0,0).
function gearPath(teeth: number, rOuter: number, rInner: number): string {
  const step = (Math.PI * 2) / teeth;
  const pt = (r: number, a: number) =>
    `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    d += `${i === 0 ? 'M' : 'L'}${pt(rInner, a)} `;
    d += `L${pt(rOuter, a + step * 0.18)} `;
    d += `L${pt(rOuter, a + step * 0.42)} `;
    d += `L${pt(rInner, a + step * 0.6)} `;
  }
  return d + 'Z';
}

const GEAR_BIG = gearPath(12, 40, 33);
const GEAR_SMALL = gearPath(8, 27, 20.5);
const GEAR_MINI = gearPath(8, 18, 14.5);

export default function HeroDataVisuals() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {/* ================================================================
          Top-left: Mini line chart with tracing animation
          Hidden on mobile to keep the layout clean.
         ================================================================ */}
      <svg
        className="absolute top-16 left-0 w-48 h-24 opacity-30 hidden md:block"
        viewBox="0 0 200 80"
        fill="none"
      >
        <path
          d="M5,60 Q30,20 55,45 T105,30 T155,50 T195,25"
          stroke="rgb(var(--color-accent))"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="hero-line-trace"
          style={{ strokeDasharray: 280, strokeDashoffset: 280 }}
        />
        <path
          d="M5,70 Q30,50 55,60 T105,55 T155,65 T195,55"
          stroke="rgb(var(--color-accent))"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.5"
          className="hero-line-trace hero-line-delay-2"
          style={{ strokeDasharray: 240, strokeDashoffset: 240 }}
        />
      </svg>

      {/* ================================================================
          Top-right: Connected data nodes
          Hidden on mobile, shown on tablet+.
         ================================================================ */}
      <svg
        className="absolute top-20 right-0 w-44 h-28 opacity-30 hidden sm:block"
        viewBox="0 0 180 100"
        fill="none"
      >
        {/* Connecting lines */}
        <line x1="20" y1="25" x2="70" y2="55" stroke="rgb(var(--color-accent))" strokeWidth="0.8" opacity="0.4" />
        <line x1="70" y1="55" x2="130" y2="30" stroke="rgb(var(--color-accent))" strokeWidth="0.8" opacity="0.4" />
        <line x1="70" y1="55" x2="110" y2="85" stroke="rgb(var(--color-accent))" strokeWidth="0.8" opacity="0.3" />
        <line x1="130" y1="30" x2="160" y2="70" stroke="rgb(var(--color-accent))" strokeWidth="0.8" opacity="0.3" />
        {/* Nodes */}
        <circle cx="20" cy="25" r="3" fill="rgb(var(--color-accent))" className="hero-node-pulse" style={{ animationDelay: '0s' }} />
        <circle cx="70" cy="55" r="4" fill="rgb(var(--color-accent))" className="hero-node-pulse" style={{ animationDelay: '1s' }} />
        <circle cx="130" cy="30" r="3" fill="rgb(var(--color-accent))" className="hero-node-pulse" style={{ animationDelay: '2s' }} />
        <circle cx="110" cy="85" r="2.5" fill="rgb(var(--color-accent))" className="hero-node-pulse" style={{ animationDelay: '0.5s' }} />
        <circle cx="160" cy="70" r="2" fill="rgb(var(--color-accent))" className="hero-node-pulse" style={{ animationDelay: '1.5s' }} />
      </svg>

      {/* ================================================================
          Bottom-left: Mini bar chart with staggered height animation
          Hidden on mobile.
         ================================================================ */}
      <div className="absolute bottom-8 left-4 flex items-end gap-1.5 opacity-25 hidden md:flex">
        <div
          className="w-3 rounded-t-sm bg-accent hero-bar-grow"
          style={{ height: '0px', animationDelay: '0.3s', '--hero-bar-h': '24px' } as React.CSSProperties}
        />
        <div
          className="w-3 rounded-t-sm bg-accent hero-bar-grow"
          style={{ height: '0px', animationDelay: '0.5s', '--hero-bar-h': '40px' } as React.CSSProperties}
        />
        <div
          className="w-3 rounded-t-sm bg-accent hero-bar-grow"
          style={{ height: '0px', animationDelay: '0.7s', '--hero-bar-h': '32px' } as React.CSSProperties}
        />
        <div
          className="w-3 rounded-t-sm bg-accent hero-bar-grow"
          style={{ height: '0px', animationDelay: '0.9s', '--hero-bar-h': '52px' } as React.CSSProperties}
        />
        <div
          className="w-3 rounded-t-sm bg-accent hero-bar-grow"
          style={{ height: '0px', animationDelay: '1.1s', '--hero-bar-h': '38px' } as React.CSSProperties}
        />
      </div>

      {/* ================================================================
          Bottom-right: Second mini line chart
          Hidden on tablet and mobile.
         ================================================================ */}
      <svg
        className="absolute bottom-12 right-0 w-40 h-20 opacity-25 hidden lg:block"
        viewBox="0 0 160 60"
        fill="none"
      >
        <path
          d="M5,45 Q25,15 45,30 T85,20 T125,35 T155,15"
          stroke="rgb(var(--color-accent))"
          strokeWidth="1.2"
          strokeLinecap="round"
          className="hero-line-trace hero-line-delay-3"
          style={{ strokeDasharray: 220, strokeDashoffset: 220 }}
        />
        {/* Small dots along the curve */}
        <circle cx="45" cy="30" r="2" fill="rgb(var(--color-accent))" className="hero-node-pulse" style={{ animationDelay: '2.5s' }} />
        <circle cx="85" cy="20" r="2" fill="rgb(var(--color-accent))" className="hero-node-pulse" style={{ animationDelay: '3s' }} />
        <circle cx="125" cy="35" r="2" fill="rgb(var(--color-accent))" className="hero-node-pulse" style={{ animationDelay: '3.5s' }} />
      </svg>

      {/* ================================================================
          Mid-right: Small scattered data points (dots only)
          Visible on all screen sizes, very subtle.
         ================================================================ */}
      <div className="absolute top-1/2 right-6 opacity-20 hidden sm:block">
        <div className="grid grid-cols-3 gap-2">
          <div className="h-1 w-1 rounded-full bg-accent hero-node-pulse" style={{ animationDelay: '0.8s' }} />
          <div className="h-1 w-1 rounded-full bg-accent hero-node-pulse" style={{ animationDelay: '1.2s' }} />
          <div className="h-1 w-1 rounded-full bg-accent hero-node-pulse" style={{ animationDelay: '0.4s' }} />
          <div className="h-1 w-1 rounded-full bg-accent hero-node-pulse" style={{ animationDelay: '2s' }} />
          <div className="h-1 w-1 rounded-full bg-accent hero-node-pulse" style={{ animationDelay: '1.6s' }} />
          <div className="h-1 w-1 rounded-full bg-accent hero-node-pulse" style={{ animationDelay: '0.2s' }} />
        </div>
      </div>

            {/* Mid-left: Two meshing gears spinning in opposite directions */}
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-44 h-32 opacity-25 hidden xl:block"
        viewBox="0 0 160 120"
        fill="none"
      >
        <g transform="translate(50 75)">
          <g className="hero-gear hero-gear-cw">
            <path d={GEAR_BIG} stroke="rgb(var(--color-accent))" strokeWidth="1.5" strokeLinejoin="round" />
            <circle r="12" stroke="rgb(var(--color-accent))" strokeWidth="1.2" />
            <circle r="3" fill="rgb(var(--color-accent))" />
          </g>
        </g>
        <g transform="translate(99 40)">
          <g className="hero-gear hero-gear-ccw">
            <path d={GEAR_SMALL} stroke="rgb(var(--color-accent))" strokeWidth="1.5" strokeLinejoin="round" />
            <circle r="8" stroke="rgb(var(--color-accent))" strokeWidth="1.2" />
            <circle r="2.5" fill="rgb(var(--color-accent))" />
          </g>
        </g>
      </svg>

            {/* Bottom-centre: Sources -> Storage -> Transform -> Serve (ML / AI / Dashboard) */}
      <svg
        className="hero-pipeline absolute bottom-6 left-1/2 -translate-x-1/2 w-[680px] opacity-60"
        viewBox="0 0 680 150"
        fill="none"
      >
        {/* Connectors (drawn left -> right so the dashes flow forward) */}
        {[
          'M48,22 C85,22 85,62 126,62',
          'M52,62 H126',
          'M48,102 C85,102 85,62 126,62',
          'M172,62 H305',
          'M375,62 H470 C500,62 500,22 532,22',
          'M375,62 H532',
          'M375,62 H470 C500,62 500,102 532,102',
        ].map((d) => (
          <path key={d} d={d} stroke="rgb(var(--color-accent))" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" className="hero-pipe-line" />
        ))}

        {/* Sources: file, API, database */}
        <g stroke="rgb(var(--color-accent))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20,9 H33 L40,16 V35 H20 Z M33,9 V16 H40 M24,23 H36 M24,28 H36" />
          <ellipse cx="30" cy="95" rx="11" ry="4" />
          <path d="M19,95 V109 C19,114 41,114 41,109 V95 M19,102 C19,107 41,107 41,102" />
        </g>
        <text x="30" y="68" textAnchor="middle" fontSize="18" fill="rgb(var(--color-accent))" style={{ fontFamily: 'var(--font-code)' }}>{'{ }'}</text>

        {/* Storage */}
        <g stroke="rgb(var(--color-accent))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="150" cy="44" rx="22" ry="8" />
          <path d="M128,44 V80 C128,89 172,89 172,80 V44 M128,62 C128,71 172,71 172,62" />
        </g>

        {/* Transform: gear inside a processing box */}
        <rect x="305" y="32" width="70" height="60" rx="10" stroke="rgb(var(--color-accent))" strokeWidth="1.5" />
        <g transform="translate(340 62)">
          <g className="hero-gear hero-gear-fast">
            <path d={GEAR_MINI} stroke="rgb(var(--color-accent))" strokeWidth="1.4" strokeLinejoin="round" />
            <circle r="5" stroke="rgb(var(--color-accent))" strokeWidth="1.2" />
          </g>
        </g>

        {/* Serve 1: ML (neural network) */}
        <g stroke="rgb(var(--color-accent))" strokeWidth="0.8" opacity="0.6">
          <path d="M538,16 L553,10 M538,16 L553,22 M538,16 L553,34 M538,28 L553,10 M538,28 L553,22 M538,28 L553,34" />
          <path d="M553,10 L568,16 M553,10 L568,28 M553,22 L568,16 M553,22 L568,28 M553,34 L568,16 M553,34 L568,28" />
        </g>
        <g fill="rgb(var(--color-accent))">
          <circle cx="538" cy="16" r="2.6" /><circle cx="538" cy="28" r="2.6" />
          <circle cx="553" cy="10" r="2.6" /><circle cx="553" cy="22" r="2.6" /><circle cx="553" cy="34" r="2.6" />
          <circle cx="568" cy="16" r="2.6" /><circle cx="568" cy="28" r="2.6" />
        </g>

        {/* Serve 2: AI (sparkles) */}
        <path d="M550,48 Q552,60 564,62 Q552,64 550,76 Q548,64 536,62 Q548,60 550,48 Z" stroke="rgb(var(--color-accent))" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M568,46 Q569,51 574,52 Q569,53 568,58 Q567,53 562,52 Q567,51 568,46 Z" fill="rgb(var(--color-accent))" />

        {/* Serve 3: Dashboard */}
        <rect x="534" y="88" width="42" height="28" rx="3" stroke="rgb(var(--color-accent))" strokeWidth="1.5" />
        <path d="M534,94 H576" stroke="rgb(var(--color-accent))" strokeWidth="1.5" />
        <g fill="rgb(var(--color-accent))">
          <rect x="541" y="106" width="4" height="6" /><rect x="548" y="101" width="4" height="11" />
          <rect x="555" y="104" width="4" height="8" /><rect x="562" y="98" width="4" height="14" />
        </g>

        {/* Output labels */}
        <g fill="rgb(var(--color-accent))" fontSize="11" style={{ fontFamily: 'var(--font-code)' }}>
          <text x="592" y="26">ML</text>
          <text x="592" y="66">AI</text>
          <text x="592" y="106">Dashboard</text>
        </g>

        {/* Stage labels */}
        <g fill="rgb(var(--color-content-subtle))" fontSize="9" letterSpacing="1.5" textAnchor="middle" style={{ fontFamily: 'var(--font-code)' }}>
          <text x="30" y="142">SOURCES</text>
          <text x="150" y="142">STORAGE</text>
          <text x="340" y="142">TRANSFORM</text>
          <text x="560" y="142">SERVE</text>
        </g>

        {/* Data packets travelling through the pipeline */}
        {[
          ['M48,22 C85,22 85,62 126,62', 2.2, 0],
          ['M52,62 H126', 2.2, 0.7],
          ['M48,102 C85,102 85,62 126,62', 2.2, 1.4],
          ['M172,62 H305', 2.6, 0.4],
          ['M172,62 H305', 2.6, 1.7],
          ['M375,62 H470 C500,62 500,22 532,22', 2.6, 0.2],
          ['M375,62 H532', 2.6, 0.9],
          ['M375,62 H470 C500,62 500,102 532,102', 2.6, 1.6],
        ].map(([path, dur, begin], i) => (
          <circle key={i} r="2.8" fill="rgb(var(--color-accent))" className="hero-pipe-packet" opacity="0">
            <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={path as string} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.9;1" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
      
    </div>
  );
}

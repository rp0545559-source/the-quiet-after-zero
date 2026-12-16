import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  Heart,
  Sparkles,
  Compass,
  Mountain,
  Download,
  Copy,
  Check,
  Palette,
} from 'lucide-react';

// Exact verbatim chapter data with 3 breathable emotional beats per chapter
const CHAPTERS = [
  {
    id: 'chapter-1',
    number: '01 / 06',
    shortNum: '01',
    date: "Dec '25 – Mar '26",
    level: 'Closed Unfinished',
    stickyLevel: '+1,200 m • Unfinished',
    elevationPercent: 0.14,
    accentHex: '#38BDF8', // Electric Cyan
    secondaryHex: '#0EA5E9',
    bgGlow: 'rgba(56, 189, 248, 0.12)',
    borderGlow: 'rgba(56, 189, 248, 0.28)',
    title: 'The App I Never Got to Launch',
    hook: 'I worked on it day and night, thinking it would change my life.',
    outsideView:
      'Left government exam preparation and spent months building my own app, TrustFuel, from scratch.',
    insideReality: [
      'Without a coding degree, I poured late nights into TrustFuel all the way to testing.',
      'Then my personal life turned overnight, I had to leave my hometown, and I lost my flow completely.',
      'I never launched it. I never published it. Closing months of my own hard work unfinished quietly broke me.',
    ],
    stayedWithMe:
      'Letting go of a dream you built with your own hands hurts more than failing.',
  },
  {
    id: 'chapter-2',
    number: '02 / 06',
    shortNum: '02',
    date: "Mar – Jul '26",
    level: '₹0 Income • Growing Debt',
    stickyLevel: '+200 m • Heavy Drop',
    elevationPercent: 0.30,
    accentHex: '#64748B', // Muted Foggy Slate
    secondaryHex: '#94A3B8',
    bgGlow: 'rgba(100, 116, 139, 0.14)',
    borderGlow: 'rgba(148, 163, 184, 0.25)',
    title: 'Living Under Debt and Stress',
    hook: 'I moved to another state to hold family together, and slowly lost my own peace.',
    outsideView:
      'Relocated to a new city, changed homes twice, and stepped away from my project.',
    insideReality: [
      'Daily fights in a shared home drained my mental peace. When we moved into our own flat in May, expenses doubled while my income was zero.',
      'People even cheated me when I bought basic household things, selling painted old items as new.',
      'Debt piled up, money stress began hurting my relationship, and I cried alone not knowing where to find work without a technical degree.',
    ],
    stayedWithMe:
      'An empty pocket is tough, but watching it hurt the person you love is unbearable.',
  },
  {
    id: 'chapter-3',
    number: '03 / 06',
    shortNum: '03',
    date: 'Mid-2026',
    level: '0 m • Lowest Point',
    stickyLevel: '0 m • Lowest Point',
    elevationPercent: 0.46,
    accentHex: '#D97706', // Thin Amber flatline against Near-Black Quiet Horizon
    secondaryHex: '#B45309',
    bgGlow: 'rgba(217, 119, 6, 0.08)',
    borderGlow: 'rgba(217, 119, 6, 0.32)',
    isLowest: true,
    title: 'The Night I Lost My Self-Respect',
    hook: 'Having no money was hard. Feeling worthless in front of the person I loved was much worse.',
    outsideView:
      'Just a quiet, difficult stretch while trying to figure out work.',
    insideReality: [
      'Someone close to me used my hardest days to make me feel small right in front of my partner. I stood there numb, unable to say a word.',
      'Later, desperate to earn, I broke down crying asking that same person how to make money — and they laughed at me.',
      'My confidence hit zero. It took time for both of us to see the truth, and realize how wrong it was to let that voice into our home.',
    ],
    stayedWithMe:
      'Guard your self-respect, and never ask for help from someone who enjoys seeing you down.',
  },
  {
    id: 'chapter-4',
    number: '04 / 06',
    shortNum: '04',
    date: "Aug – Oct '26",
    level: '$6 → $500+ in AI',
    stickyLevel: '+900 m → +600 m • Spark',
    elevationPercent: 0.65,
    accentHex: '#2DD4BF', // Alpine Teal
    secondaryHex: '#14B8A6',
    bgGlow: 'rgba(45, 212, 191, 0.12)',
    borderGlow: 'rgba(45, 212, 191, 0.28)',
    title: 'Six Dollars That Showed Me a Way',
    hook: 'I finally found a door, earned my first money, and then got knocked down again.',
    outsideView:
      'Learned AI skills like prompt engineering, data annotation, audio roleplay, and transcription, and earned over $500.',
    insideReality: [
      'In August, I passed my first online AI assessment. That first project never paid out, yet it showed me which sector to fight for.',
      'I kept learning until my first $6 came in, then $130, then $170 — crossing $500+ and clearing part of our debt.',
      'Then the project ended overnight without warning. It hit hard all over again, except this time I knew I had real skills.',
    ],
    stayedWithMe:
      'Even when a project ends overnight, the skills you built stay with you.',
  },
  {
    id: 'chapter-5',
    number: '05 / 06',
    shortNum: '05',
    date: "Nov '26",
    level: '2,084 m • Mind & Bond Healed',
    stickyLevel: '2,084 m • Healing',
    elevationPercent: 0.83,
    accentHex: '#F59E0B', // Warm Sunrise Gold & Misty Mountain Blue
    secondaryHex: '#38BDF8',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    borderGlow: 'rgba(245, 158, 11, 0.34)',
    title: 'Peace in a Quiet Hill Station',
    hook: 'This was not a vacation. It was the week my mind finally slowed down and our relationship healed.',
    outsideView:
      'Took a quiet trip to a hill station with my partner.',
    insideReality: [
      'Months of silent tears, debt pressure, and daily stress had left both of us exhausted.',
      'Stepping away to a quiet hill station finally slowed down my racing mind and gave us space to talk without money stress between us.',
      'My mental peace came back, and our love grew deeper and stronger than ever before.',
    ],
    stayedWithMe:
      'Sometimes stepping away from the noise is the only way to heal your mind and save your relationship.',
  },
  {
    id: 'chapter-6',
    number: '06 / 06',
    shortNum: '06',
    date: "Dec '26",
    level: '3 New Selections',
    stickyLevel: 'Standing Back Up',
    elevationPercent: 0.96,
    accentHex: '#FDE68A', // Clear Dawn Gold / White
    secondaryHex: '#FFFFFF',
    bgGlow: 'rgba(253, 230, 138, 0.13)',
    borderGlow: 'rgba(253, 230, 138, 0.32)',
    title: 'Standing Back Up',
    hook: 'I am ending my hardest year with 3 new selections and a calm heart.',
    outsideView:
      'Closing 2026 with 3 new selections and a new direction in AI.',
    insideReality: [
      'I am not pretending everything is perfect yet, and I still have a long way to go.',
      'Yet after everything I lived through, I built real AI skills, proved I could earn, healed my mind and relationship, and earned 3 new selections.',
      'For the first time in a long time, I do not feel afraid. Deep down, I truly feel good things are coming soon.',
    ],
    stayedWithMe:
      '2026 tested every part of me, and I am ending it standing back up.',
  },
];

// Minimalist custom inline SVG emblems representing each chapter
const ChapterEmblem = ({ index, accent, secondary }) => {
  switch (index) {
    case 0:
      // Unfinished Blueprint / Wireframe App Window with a gentle pause line
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ch1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
              <stop offset="100%" stopColor={secondary} stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <rect
            x="10"
            y="12"
            width="44"
            height="40"
            rx="8"
            fill="none"
            stroke="url(#ch1Grad)"
            strokeWidth="1.75"
          />
          <line
            x1="10"
            y1="22"
            x2="54"
            y2="22"
            stroke={accent}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <circle cx="16" cy="17" r="1.5" fill={accent} />
          <circle cx="21" cy="17" r="1.5" fill={accent} fillOpacity="0.6" />
          <path
            d="M20 32 H38 M20 38 H30"
            stroke={accent}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M36 36 L46 46"
            stroke={accent}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="2 3"
          />
        </svg>
      );
    case 1:
      // Heavy Foggy Slopes & Stacked Weight
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M8 22 C20 18, 28 32, 56 36"
            fill="none"
            stroke={accent}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M8 32 C22 28, 30 42, 56 46"
            fill="none"
            stroke={secondary}
            strokeOpacity="0.65"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M12 44 H52"
            fill="none"
            stroke={accent}
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
          <circle cx="38" cy="40" r="3" fill={secondary} fillOpacity="0.8" />
        </svg>
      );
    case 2:
      // Near-Black Quiet Horizon with a Thin Amber Flatline (0m)
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="14"
            width="48"
            height="36"
            rx="8"
            fill="#050811"
            stroke={accent}
            strokeOpacity="0.3"
            strokeWidth="1.25"
          />
          <line
            x1="12"
            y1="40"
            x2="52"
            y2="40"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="32" cy="40" r="2.75" fill={accent} />
          <line
            x1="32"
            y1="22"
            x2="32"
            y2="34"
            stroke={accent}
            strokeOpacity="0.35"
            strokeWidth="1.25"
            strokeDasharray="2 3"
          />
        </svg>
      );
    case 3:
      // First Spark Rising -> Sudden Dip -> Steady Signal Node
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M10 46 L26 24 L36 34 L52 20"
            fill="none"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="24" r="3" fill={accent} />
          <circle
            cx="36"
            cy="34"
            r="2.5"
            fill="#0B1120"
            stroke={accent}
            strokeWidth="1.75"
          />
          <path
            d="M52 14 V26 M46 20 H58"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 4:
      // Quiet Hill Peaks + Still Waters + Warm Sunrise
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ch5Sun" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="21" r="7" fill="url(#ch5Sun)" />
          <path
            d="M10 42 L25 24 L35 35 L43 26 L54 42"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 48 Q22 44, 32 48 T52 48"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 5:
    default:
      // Clear Dawn Horizon & 3 Rising Pillars / Selections
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M12 44 A20 20 0 0 1 52 44"
            fill="none"
            stroke={accent}
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <line
            x1="10"
            y1="44"
            x2="54"
            y2="44"
            stroke="#FFFFFF"
            strokeOpacity="0.6"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <line
            x1="22"
            y1="44"
            x2="22"
            y2="28"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            x1="32"
            y1="44"
            x2="32"
            y2="20"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            x1="42"
            y1="44"
            x2="42"
            y2="26"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="32" cy="15" r="2" fill={accent} />
        </svg>
      );
  }
};

// Hero Animated Elevation Curve SVG (viewBox="0 0 760 280" for sharp mobile readability)
const HeroElevationCurve = () => {
  const curvePath =
    'M 56 172 C 88 166, 108 110, 145 110 C 186 110, 212 188, 255 192 C 298 196, 326 228, 368 228 C 410 228, 438 140, 478 140 C 508 140, 524 170, 548 170 C 578 170, 604 58, 642 58 C 668 58, 686 82, 712 82';

  const areaPath = `${curvePath} L 712 252 L 56 252 Z`;

  const milestones = [
    {
      x: 145,
      y: 110,
      label: 'High Hope',
      sub: '+1,200m',
      color: '#38BDF8',
      labelPos: 'top',
    },
    {
      x: 255,
      y: 192,
      label: 'Heavy Drop',
      sub: '+200m',
      color: '#94A3B8',
      labelPos: 'top',
    },
    {
      x: 368,
      y: 228,
      label: 'Lowest Point',
      sub: '0m',
      color: '#D97706',
      labelPos: 'bottom',
    },
    {
      x: 478,
      y: 140,
      label: 'First Spark',
      sub: '+900m',
      color: '#2DD4BF',
      labelPos: 'top',
    },
    {
      x: 548,
      y: 170,
      label: 'Sudden Dip',
      sub: '+600m',
      color: '#2DD4BF',
      labelPos: 'bottom',
    },
    {
      x: 642,
      y: 58,
      label: 'Peace & Healing',
      sub: '+2,084m in the Hills',
      color: '#F59E0B',
      labelPos: 'top',
    },
    {
      x: 712,
      y: 82,
      label: 'Standing Back Up',
      sub: "Dec '26",
      color: '#FDE68A',
      labelPos: 'bottom-right',
    },
  ];

  return (
    <div className="relative w-full rounded-2xl border border-slate-800/90 bg-[#080D1A]/90 p-3 sm:p-5 shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2 px-1">
        <span className="flex items-center gap-1.5">
          <Mountain className="w-3.5 h-3.5 text-sky-400" />
          <span>2026 ELEVATION LOG</span>
        </span>
        <span className="text-slate-500">0 m → 2,084 m</span>
      </div>

      <svg
        viewBox="0 0 760 280"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Elevation chart of Ravi Prakash's 2026 from High Hope at 1,200m down to Lowest Point at 0m, rising to First Spark at 900m, dipping to 600m, peaking at 2,084m in the Hills, and Standing Back Up."
      >
        <defs>
          <linearGradient id="yearStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="22%" stopColor="#38BDF8" />
            <stop offset="36%" stopColor="#64748B" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="66%" stopColor="#2DD4BF" />
            <stop offset="86%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>

          <linearGradient id="yearAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0B1120" stopOpacity="0" />
          </linearGradient>

          <filter id="glowPoint" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle dashed topographic contour lines */}
        <g stroke="#1E293B" strokeWidth="1" strokeDasharray="4 6" fill="none">
          <path d="M 16 58 Q 220 48, 420 62 T 744 54" />
          <path d="M 16 110 Q 240 122, 440 104 T 744 114" />
          <path d="M 16 170 Q 200 158, 410 176 T 744 166" />
          <line x1="16" y1="228" x2="744" y2="228" stroke="#D97706" strokeOpacity="0.22" />
        </g>

        {/* Left axis altitude markers */}
        <g fill="#64748B" fontSize="11" fontFamily="monospace">
          <text x="10" y="54">2,084m</text>
          <text x="10" y="106">1,200m</text>
          <text x="10" y="166">600m</text>
          <text x="10" y="224" fill="#D97706" fillOpacity="0.85">0m</text>
        </g>

        {/* Soft area fill under elevation path */}
        <path d={areaPath} fill="url(#yearAreaGrad)" />

        {/* Animated elevation curve */}
        <path
          d={curvePath}
          fill="none"
          stroke="url(#yearStrokeGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          className="hero-elevation-path"
        />

        {/* Milestone nodes and clean, readable labels */}
        {milestones.map((m, idx) => {
          const isBottom = m.labelPos === 'bottom';
          const isBottomRight = m.labelPos === 'bottom-right';
          const textAnchor = isBottomRight ? 'end' : 'middle';
          const labelY = isBottom || isBottomRight ? m.y + 20 : m.y - 25;
          const subY = isBottom || isBottomRight ? m.y + 35 : m.y - 11;

          return (
            <g key={idx}>
              <line
                x1={m.x}
                y1={m.y}
                x2={m.x}
                y2={242}
                stroke={m.color}
                strokeOpacity="0.16"
                strokeDasharray="2 3"
              />
              <circle
                cx={m.x}
                cy={m.y}
                r="4.8"
                fill="#0B1120"
                stroke={m.color}
                strokeWidth="2.2"
                filter="url(#glowPoint)"
              />
              <text
                x={isBottomRight ? m.x + 12 : m.x}
                y={labelY}
                textAnchor={textAnchor}
                fill="#F1F5F9"
                fontSize="13"
                fontWeight="600"
              >
                {m.label}
              </text>
              <text
                x={isBottomRight ? m.x + 12 : m.x}
                y={subY}
                textAnchor={textAnchor}
                fill={m.color}
                fontSize="12"
                fontFamily="monospace"
              >
                {m.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// Compact Mini-Curve inside Sticky Elevation Bar using <g transform> for cross-browser smooth animation
const StickyMiniCurve = ({ activeIndex, accentHex }) => {
  const points = [
    { x: 16, y: 12 }, // Ch 1: +1,200m
    { x: 34, y: 24 }, // Ch 2: +200m
    { x: 52, y: 29 }, // Ch 3: 0m Lowest Point
    { x: 70, y: 17 }, // Ch 4: +900m -> +600m
    { x: 90, y: 6 },  // Ch 5: 2,084m Healing
    { x: 108, y: 9 }, // Ch 6: Standing Back Up
  ];

  const activePt = points[activeIndex] || points[0];

  return (
    <svg
      viewBox="0 0 124 34"
      className="w-20 sm:w-24 h-8 shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path
        d="M 6 21 C 10 19, 12 12, 16 12 C 22 12, 27 24, 34 24 C 41 24, 46 29, 52 29 C 58 29, 64 17, 70 17 C 78 17, 83 6, 90 6 C 98 6, 102 9, 108 9 L 118 9"
        fill="none"
        stroke="#334155"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M 6 21 C 10 19, 12 12, 16 12 C 22 12, 27 24, 34 24 C 41 24, 46 29, 52 29 C 58 29, 64 17, 70 17 C 78 17, 83 6, 90 6 C 98 6, 102 9, 108 9 L 118 9"
        fill="none"
        stroke={accentHex}
        strokeOpacity="0.65"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Cross-browser GPU-accelerated SVG <g> transform transition */}
      <g
        transform={`translate(${activePt.x}, ${activePt.y})`}
        style={{
          transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <circle
          cx="0"
          cy="0"
          r="6.5"
          fill={accentHex}
          fillOpacity="0.26"
          style={{ transition: 'fill 0.4s ease' }}
        />
        <circle
          cx="0"
          cy="0"
          r="3.2"
          fill={accentHex}
          stroke="#0B1120"
          strokeWidth="1.2"
          style={{ transition: 'fill 0.4s ease' }}
        />
      </g>
    </svg>
  );
};

// New 2026 Lesson Spotlight Card between Chapter 06 and Visitor Card Builder
const LessonSpotlightCard = () => {
  const [copiedLesson, setCopiedLesson] = useState(false);

  const lessonText = [
    'WHAT 2026 TAUGHT ME • RAVI PRAKASH',
    'The Lesson I Learned the Hard Way: Love Needs Dignity, and Dignity Needs Money',
    '',
    'People say money cannot buy happiness. After 2026, I know they only tell half the truth.',
    '',
    'Money may not buy happiness directly, but it buys you time to breathe, protects your confidence, and frees you from helplessness. When you have no money, watching the person you love go without basic needs breaks your heart from the inside.',
    '',
    'Love is essential—but money matters just as much. At least enough to live with self-respect and dignity.',
    '',
    'Made with The Quiet After Zero • Ravi Prakash',
  ].join('\n');

  const handleCopyLesson = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(lessonText);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = lessonText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedLesson(true);
    setTimeout(() => setCopiedLesson(false), 2500);
  };

  return (
    <section
      aria-labelledby="lesson-spotlight-heading"
      className="py-10 sm:py-14 border-t border-slate-800/80"
    >
      <div className="relative rounded-2xl border border-amber-400/35 bg-gradient-to-br from-[#16151E]/95 via-[#111523]/95 to-[#0B1120] p-6 sm:p-9 shadow-2xl overflow-hidden">
        {/* Warm sunrise-gold ambient radial glow */}
        <div
          className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-25 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #F59E0B 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 font-mono text-xs tracking-wider uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>WHAT 2026 TAUGHT ME • RAVI PRAKASH</span>
          </div>

          {/* Headline */}
          <h2
            id="lesson-spotlight-heading"
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug mb-6"
          >
            The Lesson I Learned the Hard Way: Love Needs Dignity, and Dignity Needs Money
          </h2>

          {/* 3 Clean Verbatim Paragraphs */}
          <div className="space-y-4 text-[16px] sm:text-[17px] text-slate-200 leading-[1.8] mb-7">
            <p>
              People say money cannot buy happiness. After 2026, I know they only tell half the truth.
            </p>
            <p>
              Money may not buy happiness directly, but it buys you time to breathe, protects your confidence, and frees you from helplessness. When you have no money, watching the person you love go without basic needs breaks your heart from the inside.
            </p>
            <p className="font-medium text-amber-100">
              Love is essential—but money matters just as much. At least enough to live with self-respect and dignity.
            </p>
          </div>

          {/* Copy This Lesson Button (min 44px height) */}
          <button
            type="button"
            onClick={handleCopyLesson}
            className="min-h-[46px] px-5 py-2.5 rounded-xl border border-amber-400/35 bg-amber-400/15 hover:bg-amber-400/25 text-amber-200 text-[15px] font-medium inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            {copiedLesson ? (
              <>
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-emerald-300">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Copy This Lesson</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  // Set browser document title
  useEffect(() => {
    document.title = 'The Quiet After Zero — Ravi Prakash';
  }, []);

  // Default all 6 chapters to 'inside' ("What It Really Felt Like") so visitors immediately read the real story
  const [chapterViews, setChapterViews] = useState(() =>
    CHAPTERS.reduce((acc, ch) => {
      acc[ch.id] = 'inside';
      return acc;
    }, {})
  );

  // Active chapter index for sticky live elevation bar & ambient atmosphere
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const heroRef = useRef(null);
  const chapterRefs = useRef([]);

  // Check if all cards are currently showing 'inside' reality
  const allInside = CHAPTERS.every((ch) => chapterViews[ch.id] === 'inside');

  // Toggle single chapter view
  const handleToggleChapter = (chapterId, mode) => {
    setChapterViews((prev) => ({
      ...prev,
      [chapterId]: mode,
    }));
  };

  // Global toggle from sticky bar: "Show All: Outside View" / "Show All: Inside Reality"
  const handleGlobalToggle = () => {
    const nextMode = allInside ? 'outside' : 'inside';
    const updated = {};
    CHAPTERS.forEach((ch) => {
      updated[ch.id] = nextMode;
    });
    setChapterViews(updated);
  };

  // Smooth scroll helper
  const scrollToElement = (el) => {
    if (!el) return;
    const yOffset = -84;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  // Observe hero visibility for sticky bar appearance
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    heroObserver.observe(heroEl);
    return () => heroObserver.disconnect();
  }, []);

  // Observe chapters in real time to update active chapter & emotional color atmosphere
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'));
            if (!Number.isNaN(idx)) {
              setActiveChapterIdx(idx);
            }
          }
        });
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: 0.05,
      }
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeChapter = CHAPTERS[activeChapterIdx] || CHAPTERS[0];

  const statPills = [
    '1 App Shut Down',
    '$6 → $500+ Earned in AI',
    'Peace & Love Healed in the Hills',
    '3 New Selections',
  ];

  return (
    <div
      className="min-h-screen text-slate-100 antialiased selection:bg-sky-400/30 selection:text-white overflow-x-hidden transition-colors duration-700"
      style={{
        backgroundColor: activeChapter.isLowest && showStickyBar ? '#070A12' : '#0B1120',
      }}
    >
      {/* Inline keyframe styles for smooth elevation path draw & subtle reveal transitions */}
      <style>{`
        @keyframes drawCurve {
          from {
            stroke-dashoffset: 1100;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        .hero-elevation-path {
          stroke-dasharray: 1100;
          stroke-dashoffset: 0;
          animation: drawCurve 2.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-panel-reveal {
          animation: fadeSlideUp 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Ambient Atmospheric Radial Glow that shifts smoothly across chapters */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-1000"
        style={{
          background: showStickyBar
            ? `radial-gradient(circle at 50% 18%, ${activeChapter.bgGlow} 0%, rgba(11, 17, 32, 0) 65%)`
            : 'radial-gradient(circle at 50% 12%, rgba(56, 189, 248, 0.11) 0%, rgba(11, 17, 32, 0) 60%)',
        }}
      />

      {/* Thin Amber Flatline Horizon Accent when Chapter 3 (Lowest Point) is active */}
      <div
        className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] z-50 transition-opacity duration-700"
        style={{
          opacity: showStickyBar && activeChapter.isLowest ? 1 : 0,
          background:
            'linear-gradient(90deg, transparent 0%, #D97706 50%, transparent 100%)',
        }}
      />

      {/* 2. STICKY LIVE ELEVATION BAR */}
      <header
        aria-label="Live Elevation Tracker"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-slate-800/80 bg-[#0B1120]/90 backdrop-blur-md ${
          showStickyBar
            ? 'translate-y-0 opacity-100 shadow-lg shadow-black/40'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-4xl mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          {/* Left: Always-Visible Live Elevation Badge + Mini Curve */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span
              className="font-mono text-xs sm:text-[13px] font-semibold px-2.5 py-1 rounded-md border transition-colors duration-500 truncate"
              style={{
                color: activeChapter.accentHex,
                borderColor: activeChapter.borderGlow,
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
              }}
            >
              {activeChapter.shortNum} / 06 • {activeChapter.stickyLevel}
            </span>

            <StickyMiniCurve
              activeIndex={activeChapterIdx}
              accentHex={activeChapter.accentHex}
            />
          </div>

          {/* Right: 6 Clickable Chapter Dots + Your 2026 Card Jump + Global View Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 ml-auto">
            {/* 6 Clickable Chapter Dots (Desktop) */}
            <nav
              aria-label="Jump to chapter"
              className="hidden lg:flex items-center gap-0.5"
            >
              {CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeChapterIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToElement(chapterRefs.current[idx])}
                    aria-label={`Jump to Chapter ${ch.shortNum}: ${ch.title}`}
                    title={`Chapter ${ch.shortNum}: ${ch.title}`}
                    className="min-w-[32px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-slate-800/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <span
                      className="block rounded-full transition-all duration-300"
                      style={{
                        width: isActive ? '16px' : '6px',
                        height: '6px',
                        backgroundColor: isActive ? ch.accentHex : '#475569',
                      }}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Compact Jump Button to Visitor Card Builder */}
            <button
              type="button"
              onClick={() =>
                scrollToElement(document.getElementById('your-2026-card'))
              }
              className="min-h-[44px] px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium border border-amber-400/30 bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 flex items-center gap-1 transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 shrink-0"
            >
              <span>Your 2026 Card ↓</span>
            </button>

            {/* Compact Global Toggle Button */}
            <button
              type="button"
              onClick={handleGlobalToggle}
              className="min-h-[44px] px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium border border-slate-700/90 bg-slate-900/90 hover:bg-slate-800 text-slate-200 flex items-center gap-1.5 transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 shrink-0"
            >
              {allInside ? (
                <>
                  <Eye className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="hidden sm:inline">Show All: Outside View</span>
                  <span className="sm:hidden">Outside View</span>
                </>
              ) : (
                <>
                  <Heart
                    className="w-3.5 h-3.5 shrink-0"
                    style={{ color: activeChapter.accentHex }}
                  />
                  <span className="hidden sm:inline">Show All: Inside Reality</span>
                  <span className="sm:hidden">Inside Reality</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        {/* 1. LIGHTER, HIGH-IMPACT HERO SECTION */}
        <section
          ref={heroRef}
          className="pt-10 sm:pt-16 pb-14 sm:pb-20 border-b border-slate-800/80"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-400/25 bg-sky-400/10 text-sky-300 font-mono text-xs tracking-wider uppercase mb-5">
            <Compass className="w-3.5 h-3.5 text-sky-400" />
            <span>THE QUIET AFTER ZERO • RAVI PRAKASH</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight text-white leading-[1.16] mb-5">
            The Year I Lost My Pride, Earned My First $6, and Found Peace With the Person I Love.
          </h1>

          {/* Sub-Hook */}
          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed mb-8">
            One unfinished app. Months of debt and silent tears. Over $500 in AI that lifted the debt. A quiet break in the hills that calmed my mind and deepened our love. And a fresh start I am finally ready for.
          </p>

          {/* Custom Inline SVG Animated Elevation Curve */}
          <div className="mb-8">
            <HeroElevationCurve />
          </div>

          {/* 4 Stat Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-9">
            {statPills.map((pill, i) => {
              const pillAccents = [
                'border-sky-400/25 text-sky-200 bg-sky-950/30',
                'border-teal-400/25 text-teal-200 bg-teal-950/30',
                'border-amber-400/25 text-amber-200 bg-amber-950/30',
                'border-yellow-200/25 text-amber-100 bg-slate-900/80',
              ];
              return (
                <div
                  key={pill}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-[15px] font-medium ${pillAccents[i]}`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        i === 0
                          ? '#38BDF8'
                          : i === 1
                          ? '#2DD4BF'
                          : i === 2
                          ? '#F59E0B'
                          : '#FDE68A',
                    }}
                  />
                  <span>{pill}</span>
                </div>
              );
            })}
          </div>

          {/* Primary CTA Button (min 44px height) */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => scrollToElement(chapterRefs.current[0])}
              className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-base flex items-center justify-center gap-2.5 shadow-lg shadow-sky-400/20 transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Read My 2026</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 3. THE 6 INTERACTIVE CHAPTER CARDS (Vertical Editorial Timeline) */}
        <section
          aria-label="2026 Chapters"
          className="py-12 sm:py-16 relative"
        >
          {/* Subtle Vertical Editorial Timeline Spine on Desktop */}
          <div
            className="hidden sm:block absolute left-7 top-16 bottom-16 w-px bg-gradient-to-b from-sky-400/30 via-amber-500/25 to-amber-200/30 pointer-events-none"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-14">
            {CHAPTERS.map((chapter, index) => {
              const currentMode = chapterViews[chapter.id];
              const isInside = currentMode === 'inside';

              return (
                <article
                  key={chapter.id}
                  id={chapter.id}
                  data-index={index}
                  ref={(el) => (chapterRefs.current[index] = el)}
                  className="relative sm:pl-16 transition-all duration-500"
                >
                  {/* Timeline Node Marker (Desktop) */}
                  <div
                    className="hidden sm:flex absolute left-[19px] top-8 w-[19px] h-[19px] rounded-full items-center justify-center bg-[#0B1120] border-2 transition-colors duration-500"
                    style={{
                      borderColor: chapter.accentHex,
                      boxShadow: `0 0 12px ${chapter.bgGlow}`,
                    }}
                    aria-hidden="true"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: chapter.accentHex }}
                    />
                  </div>

                  {/* Chapter Card Container */}
                  <div
                    className="rounded-2xl border bg-[#0E1526]/90 backdrop-blur-sm p-5 sm:p-8 shadow-xl transition-all duration-500"
                    style={{
                      borderColor: isInside
                        ? chapter.borderGlow
                        : 'rgba(51, 65, 85, 0.75)',
                      boxShadow: isInside
                        ? `0 20px 45px -20px ${chapter.bgGlow}`
                        : '0 10px 30px -15px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    {/* Card Top Metadata & Custom Inline SVG Emblem */}
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-[13px]">
                          <span
                            className="font-bold tracking-wider"
                            style={{ color: chapter.accentHex }}
                          >
                            {chapter.number}
                          </span>
                          <span className="text-slate-600">•</span>
                          <span className="text-slate-400">{chapter.date}</span>
                        </div>

                        {/* Level Badge in Monospace Font */}
                        <div>
                          <span
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium px-2.5 py-1 rounded-md border"
                            style={{
                              color: chapter.accentHex,
                              borderColor: chapter.borderGlow,
                              backgroundColor: chapter.bgGlow,
                            }}
                          >
                            <span>{chapter.level}</span>
                          </span>
                        </div>
                      </div>

                      {/* Minimalist Chapter Emblem SVG */}
                      <ChapterEmblem
                        index={index}
                        accent={chapter.accentHex}
                        secondary={chapter.secondaryHex}
                      />
                    </div>

                    {/* Chapter Title & Italic Hook Line */}
                    <h2 className="text-2xl sm:text-[1.65rem] font-bold text-white tracking-tight leading-snug mb-2.5">
                      {chapter.title}
                    </h2>
                    <p className="text-[16px] sm:text-[17px] italic text-slate-300 leading-relaxed mb-6">
                      “{chapter.hook}”
                    </p>

                    {/* Clean Tactile Segmented Toggle Switch (min 44px height) */}
                    <div
                      role="tablist"
                      aria-label={`Perspective toggle for ${chapter.title}`}
                      className="grid grid-cols-2 p-1 rounded-xl bg-[#070B14] border border-slate-800/90 mb-6"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={!isInside}
                        onClick={() => handleToggleChapter(chapter.id, 'outside')}
                        className={`min-h-[44px] px-3 py-2 rounded-lg text-[14px] sm:text-[15px] font-medium flex items-center justify-center gap-2 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                          !isInside
                            ? 'bg-slate-800 text-white shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Eye className="w-4 h-4 shrink-0 opacity-80" />
                        <span>What People Saw</span>
                      </button>

                      <button
                        type="button"
                        role="tab"
                        aria-selected={isInside}
                        onClick={() => handleToggleChapter(chapter.id, 'inside')}
                        className={`min-h-[44px] px-3 py-2 rounded-lg text-[14px] sm:text-[15px] font-medium flex items-center justify-center gap-2 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                          isInside
                            ? 'text-slate-950 font-semibold shadow-sm'
                            : 'text-slate-300 hover:text-white'
                        }`}
                        style={{
                          backgroundColor: isInside
                            ? chapter.accentHex
                            : 'transparent',
                        }}
                      >
                        <Heart className="w-4 h-4 shrink-0" />
                        <span>What It Really Felt Like</span>
                      </button>
                    </div>

                    {/* Corresponding Perspective Narrative Body */}
                    <div
                      key={currentMode}
                      role="tabpanel"
                      className="animate-panel-reveal min-h-[88px] mb-6"
                    >
                      {!isInside ? (
                        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 sm:p-5">
                          <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                            What People Saw
                          </div>
                          <p className="text-[16px] sm:text-[17px] text-slate-200 leading-[1.75]">
                            {chapter.outsideView}
                          </p>
                        </div>
                      ) : (
                        <div
                          className="rounded-xl border p-4 sm:p-5"
                          style={{
                            borderColor: chapter.borderGlow,
                            backgroundColor: 'rgba(11, 17, 32, 0.72)',
                          }}
                        >
                          <div
                            className="font-mono text-[11px] uppercase tracking-wider mb-3"
                            style={{ color: chapter.accentHex }}
                          >
                            What It Really Felt Like
                          </div>
                          <div className="space-y-3.5 text-[16px] sm:text-[17px] text-slate-100 leading-[1.78]">
                            {chapter.insideReality.map((paragraph, pIdx) => (
                              <p key={pIdx}>{paragraph}</p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Subtle Footer Callout inside each card: "What Stayed With Me:" */}
                    <div className="pt-4 border-t border-slate-800/80 flex items-start gap-3">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: chapter.accentHex }}
                      />
                      <p className="text-[15px] sm:text-[16px] leading-relaxed text-slate-300">
                        <span
                          className="font-semibold mr-1.5"
                          style={{ color: chapter.accentHex }}
                        >
                          What Stayed With Me:
                        </span>
                        <span className="text-slate-200">
                          {chapter.stayedWithMe}
                        </span>
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. NEW 2026 LESSON SPOTLIGHT CARD */}
        <LessonSpotlightCard />

        {/* 5. INTERACTIVE VISITOR 2026 CARD BUILDER */}
        <Visitor2026CardBuilder />

        {/* 6. MINIMAL FOOTER */}
        <footer className="py-10 sm:py-12 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-sm sm:text-[15px] text-slate-400">
            The Quiet After Zero • Written and built honestly by Ravi Prakash
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-200 text-sm font-medium inline-flex items-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-sky-400" />
          </button>
        </footer>
      </main>
    </div>
  );
}

// Visitor 2026 Card Builder Shapes & Themes (Inclusive growth + struggle shapes, zero specific place names)
const VISITOR_CURVES = [
  {
    id: 'steady-climb',
    name: 'The Steady Climb',
    desc: 'Wins, growth, and good memories',
    points: [
      [0.05, 0.80],
      [0.26, 0.66],
      [0.48, 0.50],
      [0.72, 0.32],
      [0.95, 0.16],
    ],
    svgPath:
      'M 10 80 C 28 76, 40 68, 52 66 C 70 63, 82 53, 96 50 C 116 45, 128 35, 144 32 C 164 28, 178 18, 192 16',
  },
  {
    id: 'rollercoaster',
    name: 'The Rollercoaster',
    desc: 'Big highs, tough lows, strong finish',
    points: [
      [0.05, 0.62],
      [0.24, 0.22],
      [0.44, 0.80],
      [0.64, 0.28],
      [0.80, 0.64],
      [0.95, 0.34],
    ],
    svgPath:
      'M 10 62 C 24 62, 34 22, 48 22 C 62 22, 74 80, 88 80 C 104 80, 114 28, 128 28 C 142 28, 150 64, 162 64 C 174 64, 182 34, 192 34',
  },
  {
    id: 'deep-comeback',
    name: 'The Deep Comeback',
    desc: 'Fell low, rebuilt, found peace',
    points: [
      [0.05, 0.48],
      [0.22, 0.42],
      [0.44, 0.88],
      [0.66, 0.62],
      [0.84, 0.24],
      [0.95, 0.20],
    ],
    svgPath:
      'M 10 48 C 28 45, 38 42, 46 42 C 62 42, 72 88, 88 88 C 106 88, 118 64, 132 62 C 150 58, 160 24, 174 24 C 182 24, 186 20, 192 20',
  },
  {
    id: 'quiet-reset',
    name: 'The Quiet Reset',
    desc: 'Slowed down and found clarity',
    points: [
      [0.05, 0.74],
      [0.32, 0.74],
      [0.56, 0.72],
      [0.76, 0.44],
      [0.95, 0.28],
    ],
    svgPath:
      'M 10 74 L 64 74 C 86 74, 100 74, 114 72 C 134 68, 144 46, 158 44 C 172 42, 182 28, 192 28',
  },
];

const VISITOR_THEMES = [
  {
    id: 'hill-station-dawn',
    name: 'Hill Station Dawn',
    bgTop: '#1C140D',
    bgBottom: '#0F172A',
    accent: '#F59E0B',
    accentSecondary: '#FDE68A',
    accentGlow: 'rgba(245, 158, 11, 0.28)',
    border: 'rgba(245, 158, 11, 0.55)',
    pillBg: 'rgba(245, 158, 11, 0.16)',
    textPrimary: '#F8FAFC',
    textSecondary: '#E2E8F0',
    textMuted: '#94A3B8',
  },
  {
    id: 'mountain-mist',
    name: 'Mountain Mist',
    bgTop: '#071F24',
    bgBottom: '#0B1324',
    accent: '#2DD4BF',
    accentSecondary: '#99F6E4',
    accentGlow: 'rgba(45, 212, 191, 0.28)',
    border: 'rgba(45, 212, 191, 0.55)',
    pillBg: 'rgba(45, 212, 191, 0.16)',
    textPrimary: '#F8FAFC',
    textSecondary: '#E2E8F0',
    textMuted: '#94A3B8',
  },
  {
    id: 'midnight-indigo',
    name: 'Midnight Indigo',
    bgTop: '#111633',
    bgBottom: '#090D1A',
    accent: '#38BDF8',
    accentSecondary: '#BAE6FD',
    accentGlow: 'rgba(56, 189, 248, 0.28)',
    border: 'rgba(56, 189, 248, 0.55)',
    pillBg: 'rgba(56, 189, 248, 0.16)',
    textPrimary: '#F8FAFC',
    textSecondary: '#E2E8F0',
    textMuted: '#94A3B8',
  },
];

// Word-wrap helper for native HTML5 Canvas 2D rendering so text never overflows or clips
function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const safeText = (text || '').trim();
  if (!safeText) return y;

  const words = safeText.split(/\s+/);
  const lines = [];
  let currentLine = '';

  for (let i = 0; i < words.length; i++) {
    let word = words[i];

    while (ctx.measureText(word).width > maxWidth && word.length > 1) {
      let sliceLen = word.length - 1;
      while (
        sliceLen > 1 &&
        ctx.measureText(word.slice(0, sliceLen) + '-').width > maxWidth
      ) {
        sliceLen--;
      }
      const part = word.slice(0, sliceLen) + '-';
      if (currentLine) {
        lines.push(currentLine);
        currentLine = '';
      }
      lines.push(part);
      word = word.slice(sliceLen);
    }

    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width <= maxWidth) {
      currentLine = testLine;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);

  const visibleLines = lines.slice(0, maxLines);
  visibleLines.forEach((line, index) => {
    let renderLine = line;
    if (index === maxLines - 1 && lines.length > maxLines) {
      while (
        renderLine.length > 1 &&
        ctx.measureText(renderLine + '…').width > maxWidth
      ) {
        renderLine = renderLine.slice(0, -1);
      }
      renderLine += '…';
    }
    ctx.fillText(renderLine, x, y + index * lineHeight);
  });

  return y + visibleLines.length * lineHeight;
}

// Helper to draw rounded rectangles cleanly across all browsers on HTML5 Canvas
function roundRectPath(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

const Visitor2026CardBuilder = () => {
  const [selectedCurveId, setSelectedCurveId] = useState('steady-climb');
  const [selectedThemeId, setSelectedThemeId] = useState('hill-station-dawn');
  const [visitorName, setVisitorName] = useState('');
  const [definingMoment, setDefiningMoment] = useState('');
  const [biggestLesson, setBiggestLesson] = useState('');
  const [wordFor2027, setWordFor2027] = useState('');

  const [savedPngFeedback, setSavedPngFeedback] = useState(false);
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  const activeCurve =
    VISITOR_CURVES.find((c) => c.id === selectedCurveId) || VISITOR_CURVES[0];
  const activeTheme =
    VISITOR_THEMES.find((t) => t.id === selectedThemeId) || VISITOR_THEMES[0];

  const hasMoment = definingMoment.trim().length > 0;
  const hasLesson = biggestLesson.trim().length > 0;
  const hasWord = wordFor2027.trim().length > 0;

  const displayMoment = hasMoment
    ? definingMoment.trim()
    : 'Your defining 2026 moment...';
  const displayLesson = hasLesson
    ? biggestLesson.trim()
    : 'Your biggest takeaway from this year...';
  const displayWord = hasWord ? wordFor2027.trim().toUpperCase() : 'FORWARD';
  const displayName = visitorName.trim();

  // Render crisp 1080x1350 PNG using native HTML5 Canvas 2D API
  const handleDownloadPng = () => {
    try {
      const width = 1080;
      const height = 1350;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1. Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, activeTheme.bgTop);
      bgGrad.addColorStop(1, activeTheme.bgBottom);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Ambient radial glow
      const radialGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.26,
        30,
        width * 0.5,
        height * 0.26,
        560
      );
      radialGlow.addColorStop(0, activeTheme.accentGlow);
      radialGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // 3. Outer editorial border frame
      const pad = 54;
      roundRectPath(ctx, pad, pad, width - pad * 2, height - pad * 2, 36);
      ctx.strokeStyle = activeTheme.border;
      ctx.lineWidth = 3;
      ctx.stroke();

      // 4. Header Eyebrow ("THE QUIET AFTER ZERO" + optional name)
      const innerLeft = 104;
      const innerRight = width - 104;
      const contentWidth = innerRight - innerLeft;

      ctx.fillStyle = activeTheme.accent;
      ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textBaseline = 'top';
      const headerLabel = displayName
        ? `THE QUIET AFTER ZERO  •  ${displayName.toUpperCase()}`
        : 'THE QUIET AFTER ZERO';
      drawWrappedText(ctx, headerLabel, innerLeft, 106, contentWidth, 34, 1);

      // Curve shape subtitle badge
      ctx.fillStyle = activeTheme.textMuted;
      ctx.font = '500 24px system-ui, -apple-system, sans-serif';
      ctx.fillText(activeCurve.name, innerLeft, 152);

      // 5. Elevation Curve Box
      const boxX = innerLeft;
      const boxY = 212;
      const boxW = contentWidth;
      const boxH = 290;

      roundRectPath(ctx, boxX, boxY, boxW, boxH, 26);
      ctx.fillStyle = 'rgba(7, 11, 20, 0.55)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Subtle dashed contour lines inside chart box
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 10]);
      [0.28, 0.54, 0.80].forEach((ratio) => {
        const lineY = boxY + boxH * ratio;
        ctx.beginPath();
        ctx.moveTo(boxX + 28, lineY);
        ctx.lineTo(boxX + boxW - 28, lineY);
        ctx.stroke();
      });
      ctx.restore();

      // Plot smooth curve from normalized points
      const chartPadX = 48;
      const chartPadY = 42;
      const plotW = boxW - chartPadX * 2;
      const plotH = boxH - chartPadY * 2;
      const mappedPts = activeCurve.points.map(([nx, ny]) => ({
        x: boxX + chartPadX + nx * plotW,
        y: boxY + chartPadY + ny * plotH,
      }));

      // Area gradient under curve
      const areaGrad = ctx.createLinearGradient(0, boxY, 0, boxY + boxH);
      areaGrad.addColorStop(0, activeTheme.accentGlow);
      areaGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.beginPath();
      ctx.moveTo(mappedPts[0].x, boxY + boxH - 18);
      ctx.lineTo(mappedPts[0].x, mappedPts[0].y);
      for (let i = 0; i < mappedPts.length - 1; i++) {
        const p0 = mappedPts[i];
        const p1 = mappedPts[i + 1];
        const midX = (p0.x + p1.x) / 2;
        ctx.bezierCurveTo(midX, p0.y, midX, p1.y, p1.x, p1.y);
      }
      ctx.lineTo(mappedPts[mappedPts.length - 1].x, boxY + boxH - 18);
      ctx.closePath();
      ctx.fillStyle = areaGrad;
      ctx.fill();

      // Main curve stroke
      const strokeGrad = ctx.createLinearGradient(boxX, 0, boxX + boxW, 0);
      strokeGrad.addColorStop(0, activeTheme.accent);
      strokeGrad.addColorStop(1, activeTheme.accentSecondary);

      ctx.beginPath();
      ctx.moveTo(mappedPts[0].x, mappedPts[0].y);
      for (let i = 0; i < mappedPts.length - 1; i++) {
        const p0 = mappedPts[i];
        const p1 = mappedPts[i + 1];
        const midX = (p0.x + p1.x) / 2;
        ctx.bezierCurveTo(midX, p0.y, midX, p1.y, p1.x, p1.y);
      }
      ctx.strokeStyle = strokeGrad;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Start and end milestone dots
      [mappedPts[0], mappedPts[mappedPts.length - 1]].forEach((pt, idx) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = activeTheme.bgTop;
        ctx.fill();
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = idx === 0 ? activeTheme.accent : activeTheme.accentSecondary;
        ctx.stroke();
      });

      // 6. Reflection Block 1: A moment I'll always remember
      let cursorY = 554;
      ctx.fillStyle = activeTheme.textMuted;
      ctx.font = '600 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText("A MOMENT I'LL ALWAYS REMEMBER", innerLeft, cursorY);

      cursorY += 38;
      ctx.fillStyle = hasMoment ? activeTheme.textPrimary : activeTheme.textMuted;
      ctx.font = hasMoment
        ? '500 34px system-ui, -apple-system, sans-serif'
        : 'italic 500 32px system-ui, -apple-system, sans-serif';
      cursorY = drawWrappedText(
        ctx,
        hasMoment ? `“${displayMoment}”` : displayMoment,
        innerLeft,
        cursorY,
        contentWidth,
        46,
        3
      );

      // Divider
      cursorY += 28;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(innerLeft, cursorY);
      ctx.lineTo(innerRight, cursorY);
      ctx.stroke();

      // 7. Reflection Block 2: Biggest lesson from 2026
      cursorY += 34;
      ctx.fillStyle = activeTheme.textMuted;
      ctx.font = '600 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText('BIGGEST LESSON FROM 2026', innerLeft, cursorY);

      cursorY += 38;
      ctx.fillStyle = hasLesson ? activeTheme.textPrimary : activeTheme.textMuted;
      ctx.font = hasLesson
        ? '500 34px system-ui, -apple-system, sans-serif'
        : 'italic 500 32px system-ui, -apple-system, sans-serif';
      cursorY = drawWrappedText(
        ctx,
        hasLesson ? `“${displayLesson}”` : displayLesson,
        innerLeft,
        cursorY,
        contentWidth,
        46,
        3
      );

      // 8. Highlighted 2027 Word Pill
      const wordBoxY = 1015;
      const wordBoxH = 148;
      roundRectPath(ctx, innerLeft, wordBoxY, contentWidth, wordBoxH, 24);
      ctx.fillStyle = activeTheme.pillBg;
      ctx.fill();
      ctx.strokeStyle = activeTheme.border;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = activeTheme.textSecondary;
      ctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText('ONE WORD FOR 2027', innerLeft + 34, wordBoxY + 28);

      ctx.fillStyle = activeTheme.accentSecondary;
      ctx.font = '800 52px system-ui, -apple-system, sans-serif';
      drawWrappedText(
        ctx,
        displayWord,
        innerLeft + 34,
        wordBoxY + 66,
        contentWidth - 68,
        58,
        1
      );

      // 9. Footer Watermark Signature
      ctx.fillStyle = activeTheme.textMuted;
      ctx.font = '500 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText('Made with The Quiet After Zero • Ravi Prakash', innerLeft, 1218);

      // Trigger PNG download
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'the-quiet-after-zero-2026.png';
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSavedPngFeedback(true);
      setTimeout(() => setSavedPngFeedback(false), 2600);
    } catch (err) {
      console.error('Failed to generate 2026 PNG card:', err);
    }
  };

  // Copy plain-text summary with safe fallback
  const handleCopySummary = async () => {
    const summaryLines = [
      displayName
        ? `THE QUIET AFTER ZERO — ${displayName}`
        : 'THE QUIET AFTER ZERO',
      `Curve: ${activeCurve.name}`,
      `• A moment I'll always remember: ${displayMoment}`,
      `• Biggest lesson from 2026: ${displayLesson}`,
      `• One word for 2027: ${displayWord}`,
      '',
      'Made with The Quiet After Zero • Ravi Prakash',
    ].join('\n');

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summaryLines);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summaryLines;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedFeedback(true);
    setTimeout(() => setCopiedFeedback(false), 2500);
  };

  return (
    <section
      id="your-2026-card"
      aria-labelledby="visitor-section-heading"
      className="py-12 sm:py-16 border-t border-slate-800/80"
    >
      {/* 1. SECTION HEADER */}
      <div className="mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-400/25 bg-amber-400/10 text-amber-300 font-mono text-xs tracking-wider uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>YOUR TURN • REFLECTION CARD</span>
        </div>

        <h2
          id="visitor-section-heading"
          className="text-2xl sm:text-3xl md:text-[2rem] font-bold tracking-tight text-white leading-tight mb-3"
        >
          What Did Your 2026 Really Feel Like?
        </h2>

        <p className="text-[16px] sm:text-[17px] text-slate-300 leading-relaxed max-w-2xl">
          Not every year goes smoothly. Pick the curve that matches your year, add three honest lines, and download your own 2026 card.
        </p>
      </div>

      {/* TWO-PANEL RESPONSIVE LAYOUT: Controls (Left/Top) + Live Card Preview (Right/Bottom) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-start">
        {/* 2. INTERACTIVE CONTROLS PANEL */}
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-800/90 bg-[#0E1526]/90 p-5 sm:p-6 shadow-xl">
          {/* Curve Shape Selector (4 clickable cards with mini SVG previews) */}
          <div>
            <label className="block font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">
              1. Pick the curve that matches your year
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {VISITOR_CURVES.map((curve) => {
                const isSelected = curve.id === selectedCurveId;
                return (
                  <button
                    key={curve.id}
                    type="button"
                    onClick={() => setSelectedCurveId(curve.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[76px] text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isSelected
                        ? 'bg-slate-800/90 shadow-md'
                        : 'bg-[#080D1A]/75 border-slate-800 hover:border-slate-700'
                    }`}
                    style={{
                      borderColor: isSelected ? activeTheme.accent : undefined,
                      boxShadow: isSelected
                        ? `0 8px 24px -10px ${activeTheme.accentGlow}`
                        : undefined,
                    }}
                  >
                    <div className="min-w-0">
                      <div className="text-[15px] font-semibold text-white leading-snug">
                        {curve.name}
                      </div>
                      <div className="text-xs text-slate-400 leading-snug mt-0.5">
                        {curve.desc}
                      </div>
                    </div>

                    {/* Mini SVG Curve Preview */}
                    <svg
                      viewBox="0 0 202 100"
                      className="w-16 h-9 shrink-0 overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        d={curve.svgPath}
                        fill="none"
                        stroke={isSelected ? activeTheme.accent : '#64748B'}
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Name Input */}
          <div>
            <label
              htmlFor="visitor-name-input"
              className="block text-[15px] font-medium text-slate-200 mb-2"
            >
              Your Name (optional)
            </label>
            <input
              id="visitor-name-input"
              type="text"
              maxLength={40}
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              placeholder="e.g., Alex"
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-800 text-[16px] text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
            />
          </div>

          {/* Input 1: A moment from 2026 I'll always remember */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="defining-moment-input"
                className="text-[15px] font-medium text-slate-200"
              >
                A moment from 2026 I'll always remember
              </label>
              <span className="font-mono text-xs text-slate-500">
                {definingMoment.length}/90
              </span>
            </div>
            <input
              id="defining-moment-input"
              type="text"
              maxLength={90}
              value={definingMoment}
              onChange={(e) => setDefiningMoment(e.target.value)}
              placeholder="e.g., A proud win, a trip, or a turning point..."
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-800 text-[16px] text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
            />
          </div>

          {/* Input 2: What's your biggest lesson from this year? */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="biggest-lesson-input"
                className="text-[15px] font-medium text-slate-200"
              >
                What's your biggest lesson from this year?
              </label>
              <span className="font-mono text-xs text-slate-500">
                {biggestLesson.length}/90
              </span>
            </div>
            <input
              id="biggest-lesson-input"
              type="text"
              maxLength={90}
              value={biggestLesson}
              onChange={(e) => setBiggestLesson(e.target.value)}
              placeholder="e.g., What 2026 taught you about life, work, or people..."
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-800 text-[16px] text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
            />
          </div>

          {/* Input 3: One word I am taking into 2027 */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="word-2027-input"
                className="text-[15px] font-medium text-slate-200"
              >
                One word I am taking into 2027
              </label>
              <span className="font-mono text-xs text-slate-500">
                {wordFor2027.length}/24
              </span>
            </div>
            <input
              id="word-2027-input"
              type="text"
              maxLength={24}
              value={wordFor2027}
              onChange={(e) => setWordFor2027(e.target.value)}
              placeholder="e.g., GRATITUDE, PEACE, GROWTH..."
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-800 text-[16px] uppercase font-semibold tracking-wide text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
            />
          </div>

          {/* Card Color Theme Switcher (Responsive flex-wrap with zero text cutoff) */}
          <div>
            <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-400 mb-2.5">
              <Palette className="w-3.5 h-3.5" />
              <span>Card Color Theme</span>
            </span>
            <div className="flex flex-wrap gap-2.5">
              {VISITOR_THEMES.map((theme) => {
                const isSelected = theme.id === selectedThemeId;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedThemeId(theme.id)}
                    aria-pressed={isSelected}
                    className={`whitespace-nowrap px-4 py-2.5 min-h-[44px] rounded-xl border-2 text-sm font-medium inline-flex items-center gap-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isSelected
                        ? 'bg-slate-800/95 text-white shadow-md'
                        : 'bg-[#080D1A]/75 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                    }`}
                    style={{
                      borderColor: isSelected ? theme.accent : undefined,
                      boxShadow: isSelected
                        ? `0 6px 20px -8px ${theme.accentGlow}`
                        : undefined,
                    }}
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <span>{theme.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3 & 4. LIVE EDITORIAL CARD PREVIEW + EXPORT ACTIONS */}
        <div className="lg:col-span-5 space-y-4">
          {/* Flexible min-h-[470px] Editorial Card Preview so long inputs never clip */}
          <div
            className="w-full max-w-[420px] mx-auto min-h-[470px] rounded-2xl border-2 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-2xl relative transition-all duration-500"
            style={{
              background: `linear-gradient(155deg, ${activeTheme.bgTop} 0%, ${activeTheme.bgBottom} 100%)`,
              borderColor: activeTheme.border,
              boxShadow: `0 24px 50px -16px ${activeTheme.accentGlow}`,
            }}
          >
            {/* Subtle Ambient Radial Glow */}
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl transition-all duration-500"
              style={{
                background: `radial-gradient(circle at 50% 24%, ${activeTheme.accentGlow} 0%, transparent 68%)`,
              }}
            />

            {/* Card Header */}
            <div className="relative z-10">
              <div
                className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider uppercase break-words transition-colors duration-300"
                style={{ color: activeTheme.accent }}
              >
                THE QUIET AFTER ZERO
                {displayName ? ` • ${displayName}` : ''}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {activeCurve.name}
              </div>
            </div>

            {/* Custom SVG Curve Box */}
            <div className="relative z-10 rounded-xl border border-slate-700/40 bg-[#060A13]/65 px-3.5 py-3">
              <svg
                viewBox="0 0 202 100"
                className="w-full h-20 sm:h-24 overflow-visible"
                role="img"
                aria-label={`Selected curve: ${activeCurve.name}`}
              >
                <line
                  x1="6"
                  y1="28"
                  x2="196"
                  y2="28"
                  stroke="#334155"
                  strokeWidth="0.8"
                  strokeDasharray="3 4"
                />
                <line
                  x1="6"
                  y1="56"
                  x2="196"
                  y2="56"
                  stroke="#334155"
                  strokeWidth="0.8"
                  strokeDasharray="3 4"
                />
                <line
                  x1="6"
                  y1="84"
                  x2="196"
                  y2="84"
                  stroke="#334155"
                  strokeWidth="0.8"
                  strokeDasharray="3 4"
                />
                <path
                  d={activeCurve.svgPath}
                  fill="none"
                  stroke={activeTheme.accent}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  style={{ transition: 'stroke 0.35s ease' }}
                />
              </svg>
            </div>

            {/* 3 Honest Lines Layout */}
            <div className="relative z-10 space-y-3.5 my-auto">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  A MOMENT I'LL ALWAYS REMEMBER
                </div>
                <p
                  className={`text-[15px] sm:text-base leading-snug mt-0.5 break-words ${
                    hasMoment
                      ? 'font-medium text-slate-100'
                      : 'italic text-slate-400'
                  }`}
                >
                  {hasMoment ? `“${displayMoment}”` : displayMoment}
                </p>
              </div>

              <div className="h-px bg-slate-700/40" />

              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  BIGGEST LESSON FROM 2026
                </div>
                <p
                  className={`text-[15px] sm:text-base leading-snug mt-0.5 break-words ${
                    hasLesson
                      ? 'font-medium text-slate-100'
                      : 'italic text-slate-400'
                  }`}
                >
                  {hasLesson ? `“${displayLesson}”` : displayLesson}
                </p>
              </div>
            </div>

            {/* Highlighted 2027 Word + Subtle Footer */}
            <div className="relative z-10 pt-1 space-y-2.5">
              <div
                className="rounded-xl border px-3.5 py-2.5 transition-all duration-300"
                style={{
                  backgroundColor: activeTheme.pillBg,
                  borderColor: activeTheme.border,
                }}
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-300">
                  ONE WORD FOR 2027
                </div>
                <div
                  className="text-xl sm:text-2xl font-extrabold tracking-wide mt-0.5 break-words transition-colors duration-300"
                  style={{ color: activeTheme.accentSecondary }}
                >
                  {displayWord}
                </div>
              </div>

              <div className="font-mono text-[10px] sm:text-[11px] text-slate-400 tracking-wide">
                Made with The Quiet After Zero • Ravi Prakash
              </div>
            </div>
          </div>

          {/* 4. EXPORT & SHARE ACTIONS */}
          <div className="w-full max-w-[420px] mx-auto space-y-2.5">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl font-semibold text-[15px] text-slate-950 flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{
                backgroundColor: savedPngFeedback
                  ? '#4ADE80'
                  : activeTheme.accent,
              }}
            >
              {savedPngFeedback ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Download My 2026 Card (PNG)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl border border-slate-700/90 bg-slate-900/90 hover:bg-slate-800 text-slate-200 text-[15px] font-medium flex items-center justify-center gap-2 transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {copiedFeedback ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Copy Text Summary</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

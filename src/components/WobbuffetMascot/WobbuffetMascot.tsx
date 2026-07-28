/** Stylized Wobbuffet #202 mascot — original SVG, not official artwork */
export default function WobbuffetMascot({ className = '', size = 320 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 1.1}
      viewBox="0 0 320 352"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Wobbuffet mascot #202"
    >
      <defs>
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6eb5ff" />
          <stop offset="50%" stopColor="#4a90d9" />
          <stop offset="100%" stopColor="#1e3a5f" />
        </linearGradient>
        <linearGradient id="tailGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2d2d2d" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Tail */}
      <g className="wob-tail">
        <ellipse cx="260" cy="200" rx="45" ry="70" fill="url(#tailGrad)" transform="rotate(25 260 200)" />
        {/* Tail eyes */}
        <ellipse cx="275" cy="175" rx="14" ry="18" fill="white" transform="rotate(25 275 175)" />
        <ellipse cx="285" cy="195" rx="14" ry="18" fill="white" transform="rotate(25 285 195)" />
        <circle cx="278" cy="172" r="6" fill="#1a1a2e" />
        <circle cx="288" cy="192" r="6" fill="#1a1a2e" />
        <circle cx="280" cy="170" r="2" fill="white" />
        <circle cx="290" cy="190" r="2" fill="white" />
      </g>

      {/* Body */}
      <ellipse cx="140" cy="200" rx="90" ry="110" fill="url(#bodyGrad)" filter="url(#glow)" className="wob-body" />

      {/* Arms */}
      <ellipse cx="60" cy="220" rx="22" ry="35" fill="#3a7bc8" transform="rotate(-20 60 220)" className="wob-arm-left" />
      <ellipse cx="200" cy="230" rx="20" ry="32" fill="#3a7bc8" transform="rotate(15 200 230)" className="wob-arm-right" />

      {/* Head bump */}
      <ellipse cx="130" cy="110" rx="55" ry="45" fill="url(#bodyGrad)" />

      {/* Eyes */}
      <ellipse cx="115" cy="105" rx="16" ry="20" fill="white" />
      <ellipse cx="155" cy="105" rx="16" ry="20" fill="white" />
      <circle cx="118" cy="108" r="8" fill="#1a1a2e" />
      <circle cx="158" cy="108" r="8" fill="#1a1a2e" />
      <circle cx="120" cy="105" r="3" fill="white" />
      <circle cx="160" cy="105" r="3" fill="white" />

      {/* Mouth */}
      <path d="M 125 140 Q 135 155 145 140" stroke="#e888a8" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Feet */}
      <ellipse cx="100" cy="300" rx="28" ry="14" fill="#2d5a8a" />
      <ellipse cx="170" cy="300" rx="28" ry="14" fill="#2d5a8a" />

      {/* Dex number badge */}
      <rect x="20" y="20" width="64" height="28" rx="6" fill="rgba(0,0,0,0.5)" stroke="#00d4ff" strokeWidth="1" />
      <text x="52" y="40" textAnchor="middle" fill="#00d4ff" fontFamily="monospace" fontSize="14" fontWeight="bold">#202</text>
    </svg>
  )
}

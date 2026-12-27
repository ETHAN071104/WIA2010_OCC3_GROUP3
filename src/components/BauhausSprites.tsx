import React from 'react';

/** Custom Bauhaus geometric vector illustrations & diagrams — ZERO emojis */

export function SmartGloveSprite({ className = 'h-24 w-24' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="rgb(var(--bauhaus-red) / 0.14)" />
      {/* Stylized glove palm & fingers */}
      <path
        d="M40 94V56C40 52 43 49 46 49C49 49 52 52 52 56V40C52 36 55 33 58 33C61 33 64 36 64 40V36C64 32 67 29 70 29C73 29 76 32 76 36V44C76 40 79 37 82 37C85 37 88 40 88 44V74C88 86 78 96 65 96H45C42 96 40 95 40 94Z"
        fill="rgb(var(--bauhaus-black))"
      />
      {/* Thumb */}
      <path
        d="M40 72L28 60C25 57 25 53 28 50C31 47 35 47 38 50L44 56"
        fill="rgb(var(--bauhaus-black))"
      />
      {/* Sensor flex strips on fingers */}
      <rect x="55" y="40" width="6" height="26" rx="3" fill="rgb(var(--bauhaus-yellow))" />
      <rect x="67" y="36" width="6" height="30" rx="3" fill="rgb(var(--bauhaus-yellow))" />
      <rect x="79" y="44" width="5" height="22" rx="2.5" fill="rgb(var(--bauhaus-yellow))" />
      {/* Wrist hardware module */}
      <rect x="44" y="76" width="38" height="16" rx="5" fill="rgb(var(--bauhaus-red))" />
      <circle cx="55" cy="84" r="3.5" fill="rgb(var(--bauhaus-cream))" />
      <rect x="63" y="81.5" width="13" height="5" rx="2.5" fill="rgb(var(--bauhaus-yellow))" />
    </svg>
  );
}

export function CameraHandSprite({ className = 'h-24 w-24' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="rgb(var(--bauhaus-blue) / 0.14)" />
      {/* Smartphone frame */}
      <rect
        x="30"
        y="16"
        width="60"
        height="88"
        rx="12"
        fill="rgb(var(--bauhaus-blue))"
      />
      <rect x="35" y="24" width="50" height="72" rx="7" fill="rgb(var(--bauhaus-cream))" />
      {/* Viewfinder corners */}
      <path
        d="M42 36V30H48M78 36V30H72M42 84V90H48M78 84V90H72"
        stroke="rgb(var(--bauhaus-blue))"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* MediaPipe landmark hand skeleton */}
      <path
        d="M60 80V62M60 62L47 52M60 62L54 43M60 62L62 40M60 62L70 44M60 62L75 54"
        stroke="rgb(var(--bauhaus-black))"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {[
        [60, 80],
        [60, 62],
        [47, 52],
        [54, 43],
        [62, 40],
        [70, 44],
        [75, 54],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={idx < 2 ? 4.2 : 3.4}
          fill={idx % 2 === 0 ? 'rgb(var(--bauhaus-red))' : 'rgb(var(--bauhaus-yellow))'}
        />
      ))}
    </svg>
  );
}

export function HardwareCostSprite({ className = 'h-24 w-24' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="56" cy="60" r="46" fill="rgb(var(--bauhaus-red) / 0.14)" />
      {/* Glove silhouette */}
      <path
        d="M36 86V52C36 49 38.5 47 41 47C43.5 47 46 49 46 52V40C46 37 48.5 35 51 35C53.5 35 56 37 56 40V38C56 35 58.5 33 61 33C63.5 33 66 35 66 38V45C66 42 68.5 40 71 40C73.5 40 76 42 76 45V69C76 80 68 88 57 88H41C38 88 36 87 36 86Z"
        fill="rgb(var(--bauhaus-black))"
      />
      <rect x="40" y="70" width="32" height="12" rx="4" fill="rgb(var(--bauhaus-yellow))" />
      {/* Red Price/Lock Badge */}
      <circle cx="88" cy="36" r="21" fill="rgb(var(--bauhaus-red))" />
      <text
        x="88"
        y="43"
        textAnchor="middle"
        fill="rgb(var(--bauhaus-cream))"
        fontSize="22"
        fontWeight="900"
        fontFamily="Inter, sans-serif"
      >
        $
      </text>
    </svg>
  );
}

export function AudioQuranSprite({ className = 'h-24 w-24' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="58" cy="60" r="46" fill="rgb(var(--bauhaus-blue) / 0.14)" />
      {/* Open Qur'an book */}
      <path
        d="M22 44C22 40 25 38 29 38H52C56 38 60 41 60 45V86C60 82 56 80 52 80H29C25 80 22 78 22 74V44Z"
        fill="rgb(var(--bauhaus-blue))"
      />
      <path
        d="M98 44C98 40 95 38 91 38H68C64 38 60 41 60 45V86C60 82 64 80 68 80H91C95 80 98 78 98 74V44Z"
        fill="rgb(var(--bauhaus-black))"
      />
      {/* Soundwave bars above book */}
      <rect x="46" y="18" width="5" height="16" rx="2.5" fill="rgb(var(--bauhaus-yellow))" />
      <rect x="57" y="12" width="5" height="22" rx="2.5" fill="rgb(var(--bauhaus-yellow))" />
      <rect x="68" y="18" width="5" height="16" rx="2.5" fill="rgb(var(--bauhaus-yellow))" />
      {/* Bold red "no audio" slash */}
      <circle cx="88" cy="32" r="17" fill="rgb(var(--bauhaus-red))" />
      <path
        d="M80 24L96 40M96 24L80 40"
        stroke="rgb(var(--bauhaus-cream))"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AnimatedMotionSprite({ className = 'h-24 w-24' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="46" fill="rgb(var(--bauhaus-yellow) / 0.25)" />
      {/* Static isolated frames (faded) */}
      <rect x="18" y="36" width="24" height="32" rx="6" fill="rgb(var(--bauhaus-black) / 0.2)" />
      <rect x="78" y="36" width="24" height="32" rx="6" fill="rgb(var(--bauhaus-black) / 0.2)" />
      {/* Animated continuous motion arc connecting them */}
      <path
        d="M30 78 C44 26, 76 26, 90 78"
        stroke="rgb(var(--bauhaus-blue))"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="8 6"
        className="animate-flow-dash"
      />
      <circle cx="30" cy="78" r="8" fill="rgb(var(--bauhaus-red))" />
      <circle cx="60" cy="39" r="9" fill="rgb(var(--bauhaus-yellow))" stroke="rgb(var(--bauhaus-black))" strokeWidth="3" />
      <circle cx="90" cy="78" r="8" fill="rgb(var(--bauhaus-blue))" />
    </svg>
  );
}

export function VisualEyeSprite({ className = 'h-20 w-20' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="rgb(var(--bauhaus-blue) / 0.14)" />
      <path
        d="M14 60C25 36 42 26 60 26C78 26 95 36 106 60C95 84 78 94 60 94C42 94 25 84 14 60Z"
        fill="rgb(var(--bauhaus-cream))"
        stroke="rgb(var(--bauhaus-blue))"
        strokeWidth="5"
      />
      <circle cx="60" cy="60" r="20" fill="rgb(var(--bauhaus-blue))" />
      <circle cx="60" cy="60" r="9" fill="rgb(var(--bauhaus-black))" />
      <circle cx="67" cy="53" r="4.5" fill="rgb(var(--bauhaus-yellow))" />
    </svg>
  );
}

export function LimitedDatasetSprite({ className = 'h-20 w-20' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="rgb(var(--bauhaus-red) / 0.12)" />
      {/* 2x2 dataset tiles — only 1 filled, 3 dashed empty to show scarcity */}
      <rect x="24" y="24" width="32" height="32" rx="8" fill="rgb(var(--bauhaus-red))" />
      <circle cx="40" cy="40" r="8" fill="rgb(var(--bauhaus-yellow))" />
      <rect
        x="64"
        y="24"
        width="32"
        height="32"
        rx="8"
        stroke="rgb(var(--bauhaus-black) / 0.45)"
        strokeWidth="3.5"
        strokeDasharray="6 5"
      />
      <rect
        x="24"
        y="64"
        width="32"
        height="32"
        rx="8"
        stroke="rgb(var(--bauhaus-black) / 0.45)"
        strokeWidth="3.5"
        strokeDasharray="6 5"
      />
      <rect
        x="64"
        y="64"
        width="32"
        height="32"
        rx="8"
        stroke="rgb(var(--bauhaus-blue))"
        strokeWidth="3.5"
        strokeDasharray="6 5"
      />
      <path d="M80 73V87M73 80H87" stroke="rgb(var(--bauhaus-blue))" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function PrivacyCropSprite({ className = 'h-20 w-20' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="rgb(var(--bauhaus-red) / 0.12)" />
      {/* Excluded face top-left */}
      <circle cx="42" cy="40" r="16" fill="rgb(var(--bauhaus-black) / 0.22)" />
      <path d="M30 28L54 52M54 28L30 52" stroke="rgb(var(--bauhaus-red))" strokeWidth="4.5" strokeLinecap="round" />
      {/* Active hand-only crop box bottom-right */}
      <rect
        x="52"
        y="50"
        width="46"
        height="48"
        rx="10"
        fill="rgb(var(--bauhaus-blue))"
      />
      <path
        d="M75 88V72M75 72L65 65M75 72L71 58M75 72L78 57M75 72L85 62"
        stroke="rgb(var(--bauhaus-cream))"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="75" cy="72" r="4" fill="rgb(var(--bauhaus-yellow))" />
    </svg>
  );
}

export function MotionArrowsSprite({ className = 'h-20 w-20' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="rgb(var(--bauhaus-blue) / 0.14)" />
      {/* Bold outlined finger shape */}
      <rect x="34" y="42" width="16" height="44" rx="8" fill="rgb(var(--bauhaus-cream))" stroke="rgb(var(--bauhaus-black))" strokeWidth="4" />
      <rect x="52" y="28" width="16" height="58" rx="8" fill="rgb(var(--bauhaus-yellow))" stroke="rgb(var(--bauhaus-black))" strokeWidth="4" />
      {/* Bold curved directional motion arrow */}
      <path
        d="M74 68 C88 64, 94 48, 86 32"
        stroke="rgb(var(--bauhaus-red))"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M78 36 L86 28 L94 38"
        stroke="rgb(var(--bauhaus-red))"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 0.5x pill */}
      <rect x="54" y="84" width="44" height="20" rx="10" fill="rgb(var(--bauhaus-blue))" />
      <text
        x="76"
        y="98"
        textAnchor="middle"
        fill="rgb(var(--bauhaus-cream))"
        fontSize="12"
        fontWeight="900"
        fontFamily="JetBrains Mono, monospace"
      >
        0.5x
      </text>
    </svg>
  );
}

export function ReversedOrderDiagram({ className = 'h-24 w-full' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 260 92" fill="none" aria-hidden="true">
      {/* Intended RTL */}
      <rect x="12" y="10" width="236" height="32" rx="16" fill="rgb(var(--bauhaus-blue) / 0.12)" />
      <text x="130" y="31" textAnchor="middle" fill="rgb(var(--bauhaus-blue))" fontSize="16" fontWeight="800" fontFamily="Inter, sans-serif">
        Expected:  3 ← 2 ← 1 (RTL)
      </text>
      {/* Observed Reversed */}
      <rect x="12" y="50" width="236" height="32" rx="16" fill="rgb(var(--bauhaus-red) / 0.16)" />
      <text x="130" y="71" textAnchor="middle" fill="rgb(var(--bauhaus-red))" fontSize="16" fontWeight="900" fontFamily="Inter, sans-serif">
        Signed:  1 → 2 → 3  ✕
      </text>
    </svg>
  );
}

export function RepeatLoopDiagram({ className = 'h-24 w-full' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 260 92" fill="none" aria-hidden="true">
      <circle cx="72" cy="46" r="30" stroke="rgb(var(--bauhaus-yellow))" strokeWidth="8" strokeDasharray="138 35" />
      <path d="M96 24 L104 34 L91 36" fill="rgb(var(--bauhaus-yellow))" />
      <text x="72" y="53" textAnchor="middle" fill="rgb(var(--bauhaus-black))" fontSize="20" fontWeight="900" fontFamily="Inter, sans-serif">
        2–6×
      </text>
      <rect x="126" y="22" width="116" height="48" rx="14" fill="rgb(var(--bauhaus-red))" />
      <text x="184" y="44" textAnchor="middle" fill="rgb(var(--bauhaus-cream))" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        15s LIMIT
      </text>
      <text x="184" y="61" textAnchor="middle" fill="rgb(var(--bauhaus-yellow))" fontSize="12" fontWeight="800" fontFamily="Inter, sans-serif">
        No clear stop
      </text>
    </svg>
  );
}

export function TruncatedUploadDiagram({ className = 'h-24 w-full' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 260 92" fill="none" aria-hidden="true">
      {/* Intact local bar */}
      <rect x="16" y="16" width="228" height="24" rx="12" fill="rgb(var(--bauhaus-blue))" />
      <text x="130" y="33" textAnchor="middle" fill="rgb(var(--bauhaus-cream))" fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">
        Recorded Clip · Complete
      </text>
      {/* Uploaded truncated bar */}
      <rect x="16" y="52" width="146" height="24" rx="12" fill="rgb(var(--bauhaus-red))" />
      <rect x="168" y="52" width="76" height="24" rx="12" stroke="rgb(var(--bauhaus-red))" strokeWidth="3" strokeDasharray="6 5" />
      <text x="89" y="69" textAnchor="middle" fill="rgb(var(--bauhaus-cream))" fontSize="12" fontWeight="800" fontFamily="Inter, sans-serif">
        Uploaded
      </text>
      <text x="206" y="69" textAnchor="middle" fill="rgb(var(--bauhaus-red))" fontSize="12" fontWeight="900" fontFamily="Inter, sans-serif">
        LOST ✕
      </text>
    </svg>
  );
}

export default function ContourBg({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        className="h-full w-full opacity-100"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="var(--contour-stroke)" strokeWidth="1">
          <path d="M-120 180 C 180 60, 420 260, 740 160 C 1060 60, 1280 210, 1560 120" />
          <path d="M-120 240 C 200 120, 460 320, 780 210 C 1100 100, 1300 260, 1560 170" />
          <path d="M-120 300 C 220 180, 500 380, 820 260 C 1140 140, 1320 310, 1560 220" />
          <path d="M-120 560 C 260 410, 540 660, 860 520 C 1180 380, 1340 590, 1560 470" />
          <path d="M-120 630 C 240 490, 520 730, 840 590 C 1160 450, 1330 650, 1560 540" />
          <path d="M-120 710 C 210 580, 490 810, 810 670 C 1130 530, 1310 730, 1560 620" />
        </g>
      </svg>
    </div>
  )
}

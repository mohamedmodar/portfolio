// Faint Egyptian symbols drawn in the background of a section. Decoration only.
const paths = {
  eye: (
    <>
      <path d="M7 15 Q24 6 41 13" />
      <path d="M7 23 Q24 12 40 22 Q24 31 7 23 Z" />
      <path d="M40 22 H45" />
      <circle cx="24" cy="21.6" r="4.3" />
      <path d="M19.5 27.5 L18.5 40" />
      <path d="M26 28.5 Q29.5 38.5 35.5 37 Q40 35.5 37.2 31.6 Q35 29.8 33.6 32.4" />
    </>
  ),
  scarab: (
    <>
      <circle cx="24" cy="8.5" r="4.5" />
      <path d="M19.5 18 Q24 12.5 28.5 18 Z" />
      <ellipse cx="24" cy="21" rx="6.5" ry="3" />
      <ellipse cx="24" cy="32" rx="8.5" ry="9.5" />
      <path d="M24 24 V41.5" />
      <path d="M17.5 20.5 L11 15.5 M16 27 L9 27 M16.5 36 L10.5 41 M30.5 20.5 L37 15.5 M32 27 L39 27 M31.5 36 L37.5 41" />
    </>
  ),
  feather: (
    <>
      <path d="M24 45 V12" />
      <path d="M24 45 C17 35 16.5 20 21 10.5 Q24 5 28.5 6.5 Q33.5 8.5 31.5 14 C31 26 29.5 36 24 45" />
      <path d="M24 18 L19.5 15 M24 25 L18.5 22 M24 32 L19.5 29.5 M24 21 L29.5 18 M24 28 L29 25.5 M24 35 L27.5 33" />
    </>
  ),
  ankh: (
    <>
      <path d="M24 22 C17 18 16.5 5.5 24 5.5 C31.5 5.5 31 18 24 22 Z" />
      <path d="M12 23 H36" />
      <path d="M22.5 23.5 L21 44 H27 L25.5 23.5" />
    </>
  ),
  djed: (
    <>
      <path d="M17 9 Q24 3.5 31 9" />
      <path d="M13 11 H35 M13 15.5 H35 M13 20 H35 M13 24.5 H35" />
      <path d="M20 24.5 V43 M28 24.5 V43" />
      <path d="M15.5 43.5 H32.5" />
    </>
  ),
}

export default function BgSymbol({ name, className = '' }) {
  return (
    <svg
      className={`bg-symbol ${className}`}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

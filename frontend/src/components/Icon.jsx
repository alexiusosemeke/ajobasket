const iconPaths = {
  arrow: (
    <>
      <path d="M4.5 12h15" />
      <path d="m13 5.5 6.5 6.5-6.5 6.5" />
    </>
  ),
  basket: (
    <>
      <path d="m4 10 1.4 9h13.2l1.4-9H4Z" />
      <path d="m8 10 4-6 4 6" />
      <path d="m9 13 .5 3M15 13l-.5 3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="2" />
      <path d="M7.5 3v4M16.5 3v4M3.5 9.5h17" />
      <path d="m8 14 2 2 5-5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  home: (
    <>
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v11h14V9M9 20v-6h6v6" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4c-9 0-15 3.8-15 10a6 6 0 0 0 6 6c6.2 0 9-7 9-16Z" />
      <path d="M4 21c2-5 6-8 12-11" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  question: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9a2.5 2.5 0 1 1 4.2 1.8c-1.1 1-1.8 1.4-1.8 3" />
      <path d="M12 17.5v.1" />
    </>
  ),
};

export function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

export function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      className="brand-mark"
      viewBox="0 0 34 34"
      fill="none"
    >
      <path
        d="M7 14.5h20l-2.1 14H9.1L7 14.5Z"
        fill="currentColor"
        opacity=".13"
      />
      <path
        d="M7 14.5h20l-2.1 14H9.1L7 14.5ZM11.5 14.5 17 6l5.5 8.5M13 18.5l.8 6M21 18.5l-.8 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27.5" cy="8" r="2.5" fill="var(--color-accent)" />
    </svg>
  );
}

export function PlatformMark({ platform }) {
  if (platform === "ios") {
    return (
      <svg
        aria-hidden="true"
        className="platform-mark"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M17.08 12.84c.02-2 1.64-2.96 1.71-3.01-.93-1.36-2.37-1.55-2.88-1.57-1.22-.12-2.4.73-3.02.73-.63 0-1.59-.71-2.61-.69-1.34.02-2.57.79-3.26 2-.14.21-1.72 2.67-.45 5.42.62 1.35 1.35 2.7 2.39 2.66.99-.04 1.36-.61 2.56-.61 1.19 0 1.53.61 2.58.59 1.08-.02 1.7-1.22 2.31-2.58.71-1.56 1.01-3.09 1.03-3.17-.03-.01-2.34-.9-2.36-3.77Zm-1.95-6.02c.53-.64.88-1.53.78-2.42-.75.03-1.66.5-2.2 1.13-.49.57-.92 1.48-.81 2.35.84.07 1.69-.43 2.23-1.06Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="platform-mark"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="m6.31 4.56 1.56 2.7a5.58 5.58 0 0 1 8.26 0l1.56-2.7a.56.56 0 0 1 .97.56l-1.59 2.76a5.5 5.5 0 0 1 2.44 4.57v.55H4.49v-.55a5.5 5.5 0 0 1 2.44-4.57L5.34 5.12a.56.56 0 1 1 .97-.56ZM4.49 14.13h15.02v1.5a4.5 4.5 0 0 1-4.5 4.5H8.99a4.5 4.5 0 0 1-4.5-4.5v-1.5Zm-2.25-1.13a1.13 1.13 0 0 1 2.25 0v3a1.13 1.13 0 0 1-2.25 0v-3Zm17.27 0a1.13 1.13 0 0 1 2.25 0v3a1.13 1.13 0 0 1-2.25 0v-3ZM8.25 9.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm7.5 0a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
    </svg>
  );
}

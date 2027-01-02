export function BunnyLogo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="34" r="26" fill="#C0E2FD" fillOpacity="0.45" />
      <ellipse cx="23" cy="18" rx="6" ry="13" transform="rotate(-8 23 18)" fill="#FFFFFF" stroke="#45424A" strokeWidth="2.8" />
      <ellipse cx="23" cy="18" rx="2.8" ry="8" transform="rotate(-8 23 18)" fill="#FECFDA" />
      <ellipse cx="41" cy="18" rx="6" ry="13" transform="rotate(8 41 18)" fill="#FFFFFF" stroke="#45424A" strokeWidth="2.8" />
      <ellipse cx="41" cy="18" rx="2.8" ry="8" transform="rotate(8 41 18)" fill="#FECFDA" />
      <ellipse cx="32" cy="38" rx="18" ry="15" fill="#FFFFFF" stroke="#45424A" strokeWidth="2.8" />
      <circle cx="25.5" cy="37" r="2.5" fill="#45424A" />
      <circle cx="38.5" cy="37" r="2.5" fill="#45424A" />
      <ellipse cx="20.5" cy="41.5" rx="3.8" ry="2.2" fill="#FECFDA" />
      <ellipse cx="43.5" cy="41.5" rx="3.8" ry="2.2" fill="#FECFDA" />
      <circle cx="32" cy="40.5" r="1.8" fill="#F09BB0" />
      <path d="M29 43.2c1.2 1.6 2.2 1.6 3 0 .8 1.6 1.8 1.6 3 0" stroke="#45424A" strokeWidth="2" strokeLinecap="round" />
      <g transform="translate(41, 25) rotate(18)">
        <path d="M0 0C-5 -4 -7 3 0 2C7 3 5 -4 0 0Z" fill="#FECFDA" stroke="#45424A" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

export default function StaffSafLogo({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <rect width="32" height="32" rx="9" fill="url(#staffsaf_bg)" />
      <path
        d="M10.2 11.4C10.2 9.96 11.36 8.8 12.8 8.8H21.2C21.64 8.8 22 9.16 22 9.6V12.2C22 12.64 21.64 13 21.2 13H14.4C13.96 13 13.6 13.36 13.6 13.8V14.4C13.6 14.84 13.96 15.2 14.4 15.2H19.2C20.75 15.2 22 16.45 22 18V20.6C22 22.04 20.84 23.2 19.4 23.2H10.8C10.36 23.2 10 22.84 10 22.4V19.8C10 19.36 10.36 19 10.8 19H17.6C18.04 19 18.4 18.64 18.4 18.2V17.6C18.4 17.16 18.04 16.8 17.6 16.8H12.8C11.36 16.8 10.2 15.64 10.2 14.2V11.4Z"
        fill="#FFFFFF"
      />
      <circle cx="22.5" cy="9.5" r="2.2" fill="#A5B4FC" />
      <defs>
        <linearGradient id="staffsaf_bg" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" />
          <stop offset="1" stopColor="#4338CA" />
        </linearGradient>
      </defs>
    </svg>
  );
}


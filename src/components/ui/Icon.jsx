const paths = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  external: <><path d="M14 4h6v6" /><path d="m20 4-9 9" /><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" /></>,
  play: <path d="m9 6 10 6-10 6z" />,
  close: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>,
  ball: <><circle cx="12" cy="12" r="9" /><path d="m12 7 3 2-1 4h-4l-1-4z" /><path d="m9 9-3-1m8 1 3-1m-7 5-2 3m6-3 2 3M12 7V3" /></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /><path d="m9 16 2 2 4-4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  phone: <path d="M5 4h4l2 5-3 2a14 14 0 0 0 5 5l2-3 5 2v4c0 1-1 2-2 2C10 20 4 14 3 6c0-1 1-2 2-2Z" />,
  facebook: <><path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9c0-.7.3-1 1-1Z" /></>,
  youtube: <><path d="M21 12c0 2.2-.2 4-.5 5.2-.2.8-.8 1.4-1.6 1.6-1.4.4-4.9.4-6.9.4s-5.5 0-6.9-.4c-.8-.2-1.4-.8-1.6-1.6C3.2 16 3 14.2 3 12s.2-4 .5-5.2c.2-.8.8-1.4 1.6-1.6C6.5 4.8 10 4.8 12 4.8s5.5 0 6.9.4c.8.2 1.4.8 1.6 1.6C20.8 8 21 9.8 21 12Z" /><path d="m10 9 5 3-5 3Z" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></>,
}

export function Icon({ name, size = 18, strokeWidth = 1.7, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

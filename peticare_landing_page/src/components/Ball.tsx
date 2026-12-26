export function Ball({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="20" fill="#d6f03c" />
      {/* The dashed edge reads as felt. */}
      <circle
        cx="22"
        cy="22"
        r="20"
        fill="none"
        stroke="#9db71b"
        strokeWidth="2.500"
        strokeDasharray="1.200 1.400"
      />
      <path
        d="M8 9c8 7 9 19 2 28M36 7c-8 7-9 19-2 28"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

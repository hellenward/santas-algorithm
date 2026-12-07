export const WarningIcon = () => {
  return (
    <svg
      viewBox="0 0 64 64"
      className="warning-icon"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M27.5 9 Q32 1 36.5 9 L59 49 Q63 57 54 57 H10 Q1 57 5 49 Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M32 22 V36"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="45"
        r="2.8"
        fill="currentColor"
      />
    </svg>
  );
};
export default function MemberSilhouette({ gender = "male" }) {
  const female = gender === "female";

  return (
    <svg
      viewBox="0 0 200 260"
      preserveAspectRatio="xMidYMax meet"
      className="h-full w-full"
      role="img"
      aria-label="Photo not provided"
    >
      <rect width="200" height="260" fill="#E8E8E8" />
      <g fill="#9E9E9E">
        {female ? (
          <>
            <path d="M52 78c0-32 22-52 48-52s48 20 48 52v52c0 14-12 20-20 12l-8-10V92H80v40l-8 10c-8 8-20 2-20-12V78z" />
            <path d="M100 40c20 0 35 16 35 37s-15 37-35 37-35-16-35-37 15-37 35-37z" />
            <rect x="90" y="110" width="20" height="26" rx="8" />
            <path d="M100 136c34 0 58 26 58 62v62H42v-62c0-36 24-62 58-62z" />
          </>
        ) : (
          <>
            <circle cx="58" cy="86" r="10" />
            <circle cx="142" cy="86" r="10" />
            <path d="M100 36c23 0 41 19 41 43 0 26-18 45-41 45s-41-19-41-45c0-24 18-43 41-43z" />
            <rect x="86" y="118" width="28" height="30" rx="10" />
            <path d="M100 146c44 0 76 34 76 82v32H24v-32c0-48 32-82 76-82z" />
          </>
        )}
      </g>
    </svg>
  );
}
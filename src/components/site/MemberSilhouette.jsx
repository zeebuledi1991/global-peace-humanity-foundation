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
            {/* Female: bob hair, slimmer neck, narrower shoulders */}
            <path d="M100 152c-41 0-73 33-73 73v35h146v-35c0-40-32-73-73-73z" />
            <rect x="88" y="112" width="24" height="46" rx="12" />
            <path d="M100 28c-28 0-50 22-50 50v36c0 13 10 23 23 23h54c13 0 23-10 23-23V78c0-28-22-50-50-50z" />
            <path d="M100 44c-21 0-37 16-37 37s16 37 37 37 37-16 37-37-16-37-37-37z" />
          </>
        ) : (
          <>
            {/* Male: broad rounded shoulders, short neck, dome head with ear bumps */}
            <path d="M100 150c-48 0-86 39-86 85v25h172v-25c0-46-38-85-86-85z" />
            <path d="M87 112h26v38c0 8-6 14-13 14s-13-6-13-14v-38z" />
            <path d="M100 28c28 0 50 22 50 50 0 4-1 8-2 12 8 2 12 8 12 15 0 9-7 16-16 16-5 0-9-2-12-6-8 14-20 21-32 21s-24-7-32-21c-3 4-7 6-12 6-9 0-16-7-16-16 0-7 4-13 12-15-1-4-2-8-2-12 0-28 22-50 50-50z" />
          </>
        )}
      </g>
    </svg>
  );
}
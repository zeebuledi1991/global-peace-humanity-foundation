// Placeholder avatar for a board member without a photo. The male variant is a
// deliberately male bust: squared head with a jaw, short cropped flat-top hair,
// a short thick neck and broad, flat shoulders. No side bumps, no buns.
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

      {female ? (
        <g>
          {/* Female: shoulder-length bob, slimmer neck, narrower shoulders */}
          <path d="M26 260v-36c0-15 10-26 25-30l30-8h38l30 8c15 4 25 15 25 30v36z" fill="#9E9E9E" />
          <path d="M90 114h20v26c0 7-5 11-10 11s-10-4-10-11v-26z" fill="#9E9E9E" />
          <path
            d="M100 34c-26 0-44 18-44 42v40c0 10 8 18 18 18h52c10 0 18-8 18-18V76c0-24-18-42-44-42z"
            fill="#808080"
          />
          <path d="M100 52c-16 0-28 12-28 30s12 32 28 32 28-14 28-32-12-30-28-30z" fill="#9E9E9E" />
        </g>
      ) : (
        <g>
          {/* Broad, flat shoulders with squared corners */}
          <path
            d="M16 260v-42c0-16 10-28 26-32l34-9c6-2 12-3 24-3s18 1 24 3l34 9c16 4 26 16 26 32v42H16z"
            fill="#9E9E9E"
          />
          {/* Shirt collar and tie */}
          <path d="M84 168l16 15 16-15 11 7-27 23-27-23z" fill="#8A8A8A" />
          <path d="M100 183l7 8-7 24-7-24z" fill="#8A8A8A" />
          {/* Short, thick neck */}
          <path d="M85 114h30v24c0 8-7 12-15 12s-15-4-15-12v-24z" fill="#9E9E9E" />
          {/* Squared head with a defined jaw and chin */}
          <path
            d="M62 70c0-16 12-26 28-26h20c16 0 28 10 28 26v24c0 16-8 28-20 34-5 3-11 4-18 4s-13-1-18-4c-12-6-20-18-20-34V70z"
            fill="#9E9E9E"
          />
          {/* Short cropped flat-top hair sitting on the head */}
          <path d="M58 68V58c0-15 11-24 25-24h34c14 0 25 9 25 24v10H58z" fill="#808080" />
        </g>
      )}
    </svg>
  );
}
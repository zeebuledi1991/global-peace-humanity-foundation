// TikTok has no icon in the icon set we use, so the glyph is drawn inline.
export default function TikTokIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.5 3c.3 2.1 1.6 3.6 3.8 3.8v2.6c-1.4.1-2.7-.3-3.9-1v5.9c0 4.4-4.3 6.9-8 4.8-2.4-1.4-3.3-4.6-1.9-7.1 1.2-2.1 3.6-3.2 6-2.7v2.8c-.4-.1-.9-.2-1.4-.1-1.3.2-2.2 1.3-2.1 2.6.1 1.6 1.6 2.7 3.2 2.4 1.2-.2 2-1.2 2-2.5V3h2.3z" />
    </svg>
  );
}
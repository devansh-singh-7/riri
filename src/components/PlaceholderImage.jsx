// src/components/PlaceholderImage.jsx
// ─────────────────────────────────────────────────────────────
//  Drop-in image placeholder. Renders a styled box with a
//  kuromi-themed SVG camera icon and label until a real photo
//  path is provided. When `src` is set, it renders a normal
//  <img> with the same sizing / className.
// ─────────────────────────────────────────────────────────────

export default function PlaceholderImage({
  src = null,
  alt = "Photo placeholder",
  className = "",
  aspectRatio = "4/3",
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`block w-full object-cover ${className}`}
        style={{ aspectRatio }}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col items-center justify-center gap-2
        bg-kuromi-purple/20 border-2 border-dashed border-kuromi-purple/40
        rounded-2xl overflow-hidden ${className}`}
      style={{ aspectRatio }}
    >
      {/* Background skull watermark */}
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0 w-3/4 h-3/4 m-auto opacity-5"
        fill="#c9a8e0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M32 4C18.7 4 8 14.7 8 28c0 8.4 4.3 15.8 10.8 20.2V56a2 2 0 002 2h22.4a2 2 0 002-2v-7.8C51.7 43.8 56 36.4 56 28 56 14.7 45.3 4 32 4zm-8 36a4 4 0 110-8 4 4 0 010 8zm16 0a4 4 0 110-8 4 4 0 010 8zm-8 10h-4v-6h4v6zm4 0h-4v-6h4v6zm4 0h-4v-6h4v6z"/>
      </svg>

      {/* Camera icon */}
      <svg
        viewBox="0 0 24 24"
        className="relative w-10 h-10 text-kuromi-lilac"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.776 48.776 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
      </svg>

      <span className="relative text-xs text-kuromi-lilac/60 font-sans tracking-wide px-4 text-center">
        {alt}
      </span>
    </div>
  );
}


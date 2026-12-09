export function StockPhoto({
  src,
  alt,
  caption,
  photographer,
  photoUrl,
  width,
  height,
  className = "",
  loading = "lazy",
}) {
  return (
    <figure className={`ledger-photo ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={loading === "eager" ? "high" : undefined}
        decoding="async"
      />
      <figcaption>
        <span className="ledger-photo-caption">{caption}</span>
        <a href={photoUrl} target="_blank" rel="noreferrer">
          Photo by {photographer} / Unsplash
        </a>
      </figcaption>
    </figure>
  );
}

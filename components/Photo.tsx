import type { PhotoData } from "@/lib/site";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Photo({ photo, missing, className = "", eager = false }: {
  photo?: PhotoData; missing: string; className?: string; eager?: boolean;
}) {
  if (!photo) {
    return (
      <div className={`flex items-center justify-center rounded-card border border-green/20 bg-stone p-4 text-center text-muted ${className}`}>
        Photo: {missing}
      </div>
    );
  }
  return (
    <img
      src={`${base}/images/${photo.src}`} width={photo.width} height={photo.height} alt={photo.alt}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
      className={`rounded-card object-cover ${className}`}
    />
  );
}

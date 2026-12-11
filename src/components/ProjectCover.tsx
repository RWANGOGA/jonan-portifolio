import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Project cover image, rendered only when a cover exists. Uses `fill` so the
 * image keeps the card's 16:9 block without layout shift.
 */
export default function ProjectCover({ src, alt, sizes, priority }: Props) {
  if (!src) return null;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 9",
        overflow: "hidden",
        borderRadius: "6px",
        backgroundColor: "var(--bg-card-2)",
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "(max-width: 720px) 100vw, 560px"}
        priority={priority}
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}

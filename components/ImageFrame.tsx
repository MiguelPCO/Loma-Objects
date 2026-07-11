import Image from "next/image";

type ImageFrameProps = {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  priority?: boolean;
  fit?: "cover" | "contain";
};

export function ImageFrame({
  src,
  alt,
  ratio = "aspect-[4/3]",
  className = "",
  priority = false,
  fit = "cover"
}: ImageFrameProps) {
  return (
    <div className={`relative overflow-hidden bg-travertine/30 ${ratio} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? undefined : "eager"}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 760px"
        className={`${fit === "contain" ? "object-contain" : "object-cover"} transition duration-700 hover:scale-[1.025]`}
      />
    </div>
  );
}

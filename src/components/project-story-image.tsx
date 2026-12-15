import Image from "next/image";

type ProjectStoryImageProps = {
  src: string;
  alt: string;
  caption?: string;
};

export function ProjectStoryImage({
  src,
  alt,
  caption,
}: ProjectStoryImageProps) {
  return (
    <figure className="my-8 w-full overflow-hidden rounded-xl border border-secondary/20 bg-black/5">
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={900}
        sizes="(max-width: 850px) 100vw, 850px"
        className="h-auto w-full object-contain"
      />
      {caption && (
        <figcaption className="px-4 py-3 text-center text-sm text-cfgray">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
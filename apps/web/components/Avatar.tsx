import Image from "next/image";
import { participantMetadataSchema } from "@nexus/shared";
import { safeAvatarUrl } from "@/lib/avatars";

export function parseImage(metadata: string | undefined) {
  if (!metadata) return null;
  try {
    return safeAvatarUrl(participantMetadataSchema.parse(JSON.parse(metadata)).image);
  } catch {
    return null;
  }
}

export function Avatar({ name, image, className = "size-9" }: { name: string; image: string | null; className?: string }) {
  const src = safeAvatarUrl(image);
  if (src) {
    return <Image src={src} alt="" width={128} height={128} sizes="80px" className={`${className} shrink-0 rounded-full bg-panel-2 object-cover`} />;
  }
  return (
    <span
      className={`${className} flex shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-panel-3 to-panel-2 text-[0.8em] font-semibold uppercase`}
    >
      {name.slice(0, 1)}
    </span>
  );
}

export const AVATARS = ["star", "bolt", "moon", "heart", "wave", "diamond", "ring", "triangle", "leaf", "flame", "play", "hex"] as const;

export const avatarPath = (id: string) => `/avatars/${id}.svg`;

export function isPresetAvatar(value: string) {
  return AVATARS.some((id) => avatarPath(id) === value);
}

const DISCORD_AVATAR_ORIGINS = new Set(["https://cdn.discordapp.com", "https://media.discordapp.net"]);

export function safeAvatarUrl(value: string | null) {
  if (!value) return null;
  if (isPresetAvatar(value)) return value;
  try {
    const url = new URL(value);
    if (DISCORD_AVATAR_ORIGINS.has(url.origin) && url.pathname.startsWith("/avatars/")) return url.href;
  } catch {}
  return null;
}

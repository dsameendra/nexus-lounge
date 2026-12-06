import assert from "node:assert/strict";
import { test } from "node:test";
import { safeAvatarUrl } from "../lib/avatars.ts";

test("safeAvatarUrl accepts preset avatars and Discord avatar CDN URLs", () => {
  assert.equal(safeAvatarUrl("/avatars/star.svg"), "/avatars/star.svg");
  assert.equal(safeAvatarUrl("https://cdn.discordapp.com/avatars/123/avatar.png?size=64"), "https://cdn.discordapp.com/avatars/123/avatar.png?size=64");
  assert.equal(safeAvatarUrl("https://media.discordapp.net/avatars/123/avatar.webp"), "https://media.discordapp.net/avatars/123/avatar.webp");
});

test("safeAvatarUrl rejects executable, off-origin, and malformed URLs", () => {
  assert.equal(safeAvatarUrl("javascript:alert(1)"), null);
  assert.equal(safeAvatarUrl("data:image/svg+xml,<svg onload=alert(1)>"), null);
  assert.equal(safeAvatarUrl("https://example.com/avatars/avatar.png"), null);
  assert.equal(safeAvatarUrl("/avatars/not-a-preset.svg"), null);
  assert.equal(safeAvatarUrl("not a URL"), null);
});

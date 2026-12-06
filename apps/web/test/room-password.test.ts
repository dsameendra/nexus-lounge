import assert from "node:assert/strict";
import { test } from "node:test";
import { handoffRoomPassword, takeRoomPassword } from "../lib/room-password.ts";

test("room passwords are transferred once in memory and scoped to their room", () => {
  handoffRoomPassword("room0001", "secret-one");
  handoffRoomPassword("room0002", "secret-two");

  assert.equal(takeRoomPassword("room0001"), "secret-one");
  assert.equal(takeRoomPassword("room0001"), undefined);
  assert.equal(takeRoomPassword("room0002"), "secret-two");
});

const pendingPasswords = new Map<string, string>();

export function handoffRoomPassword(roomId: string, password: string) {
  pendingPasswords.set(roomId, password);
}

export function takeRoomPassword(roomId: string) {
  const password = pendingPasswords.get(roomId);
  pendingPasswords.delete(roomId);
  return password;
}

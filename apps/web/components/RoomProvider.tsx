"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { isScreenId, type Member, type RoomState, type Stream } from "@nexus/shared";
import { useRoomConnection, type RoomConnection } from "@/lib/use-room-connection";

export interface Self {
  id: string;
  name: string;
  image: string | null;
  guest: boolean;
  tv?: boolean;
}

interface RoomContextValue extends RoomConnection {
  state: RoomState;
  self: Self;
  isHost: boolean;
  isController: boolean;
  canAdd: boolean;
  selectedId: string | null;
  select: (id: string | null) => void;
  canControlStream: (stream: Stream) => boolean;
  memberById: (id: string) => Member | undefined;
}

const RoomContext = createContext<RoomContextValue | null>(null);

export function RoomProvider({
  roomId,
  ticket,
  wsUrl,
  self,
  children,
  fallback,
}: {
  roomId: string;
  ticket: string;
  wsUrl: string;
  self: Self;
  children: React.ReactNode;
  fallback: (status: RoomConnection["status"]) => React.ReactNode;
}) {
  const connection = useRoomConnection(roomId, ticket, wsUrl);
  const [selection, setSelection] = useState<string | null>(null);
  const { state } = connection;

  const value = useMemo<RoomContextValue | null>(() => {
    if (!state) return null;
    const isHost = state.room.hostId === self.id;
    const isController = isHost || state.room.controllerIds.includes(self.id);
    // Same rule as the server: signed-in people, and guests the owner lets share. They can also pick what they watch.
    const canAdd = !self.tv && (!self.guest || state.room.settings.guestSharing);
    const selectedId = canAdd && selection && (isScreenId(selection) || state.streams.some((s) => s.id === selection)) ? selection : null;
    return {
      ...connection,
      state,
      self,
      isHost,
      isController,
      canAdd,
      selectedId,
      select: setSelection,
      canControlStream: (stream) => canAdd && (isController || stream.addedBy.id === self.id),
      memberById: (id) => state.members.find((member) => member.id === id),
    };
  }, [connection, state, self, selection]);

  if (!value || connection.status === "kicked") return <>{fallback(connection.status)}</>;
  return <RoomContext.Provider value={value}>{children}</RoomContext.Provider>;
}

export function useRoom() {
  const value = useContext(RoomContext);
  if (!value) throw new Error("useRoom must be used inside RoomProvider");
  return value;
}

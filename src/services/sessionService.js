import { readOrders, readSessions, saveSessions } from "./localStore.js";

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export async function getOrCreateActiveSession(tableNumber) {
  const normalizedTableNumber = Number(tableNumber);
  const sessions = readSessions();
  const activeSession = sessions.find(
    (session) => session.tableNumber === normalizedTableNumber && session.active
  );

  if (activeSession) return activeSession.id;

  const session = {
    id: createId(),
    tableNumber: normalizedTableNumber,
    active: true,
    createdAt: new Date().toISOString(),
    closedAt: null,
  };
  saveSessions([...sessions, session]);
  return session.id;
}

export async function closeSessionIfNoActiveOrders(sessionId) {
  if (!sessionId) return;

  const hasActiveOrder = readOrders().some(
    (order) =>
      order.sessionId === sessionId &&
      (order.status === "กำลังทำ" || order.status === "เสร็จแล้ว")
  );
  if (hasActiveOrder) return;

  saveSessions(
    readSessions().map((session) =>
      session.id === sessionId
        ? { ...session, active: false, closedAt: new Date().toISOString() }
        : session
    )
  );
}

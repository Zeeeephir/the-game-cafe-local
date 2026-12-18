const KEYS = { categories: "game-cafe.categories.v1", menu: "game-cafe.menu.v1", orders: "game-cafe.orders.v1", sessions: "game-cafe.sessions.v1" };
function read(key, fallback = []) { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch (error) { console.error(`Unable to read local data (${key})`, error); return fallback; } }
function write(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function id() { return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`; }
function notify() { window.dispatchEvent(new Event("game-cafe-local-change")); }
export function subscribeLocal(callback) { const listener = () => callback(); window.addEventListener("game-cafe-local-change", listener); window.addEventListener("storage", listener); return () => { window.removeEventListener("game-cafe-local-change", listener); window.removeEventListener("storage", listener); }; }
export const readCategories = () => read(KEYS.categories);
export const readMenu = () => read(KEYS.menu);
export const readOrders = () => read(KEYS.orders).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
export const readSessions = () => read(KEYS.sessions);
export function saveCategories(value) { write(KEYS.categories, value); notify(); }
export function saveMenu(value) { write(KEYS.menu, value); notify(); }
export function saveOrders(value) { write(KEYS.orders, value); notify(); }
export function saveSessions(value) { write(KEYS.sessions, value); notify(); }
export function addCategory(value) { const item = { ...value, id: id() }; saveCategories([...readCategories(), item]); return item; }
export function addMenu(value) { const item = { ...value, id: id() }; saveMenu([...readMenu(), item]); return item; }
export function addOrder(value) { const item = { ...value, id: id(), createdAt: new Date().toISOString() }; saveOrders([...readOrders(), item]); return item; }

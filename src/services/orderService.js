import { addOrder, readOrders, saveOrders } from "./localStore.js";
export async function createOrder({ tableNumber, sessionId, items, total }) { const order = addOrder({ tableNumber, sessionId, items, total, status: "กำลังทำ", paymentStatus: "unavailable", source: "customer" }); return { id: order.id }; }
export async function updateOrder(id, fields) { const orders = readOrders(); const index = orders.findIndex((order) => order.id === id); if (index < 0) throw new Error("Commande introuvable."); orders[index] = { ...orders[index], ...fields }; saveOrders(orders); return orders[index]; }
export async function deleteOrder(id) { saveOrders(readOrders().filter((order) => order.id !== id)); }

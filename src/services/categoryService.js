import { addCategory, readCategories, saveCategories, readMenu } from "./localStore.js";
const normalizeName = (name) => { const value = typeof name === "string" ? name.trim() : ""; if (!value) throw new Error("Le nom de catégorie est obligatoire."); return value; };
const normalizeOrder = (order) => { if (typeof order !== "number" || !Number.isFinite(order)) throw new Error("L’ordre doit être un nombre valide."); return order; };
export async function getCategories() { return readCategories().sort((a,b) => a.order - b.order); }
export async function createCategory(data) { return addCategory({ name: normalizeName(data?.name), order: normalizeOrder(data?.order) }); }
export async function updateCategory(id, data) { const items = readCategories(); const index = items.findIndex((x) => x.id === id); if (index < 0) throw new Error("Catégorie introuvable."); items[index] = { ...items[index], ...(Object.hasOwn(data, "name") ? { name: normalizeName(data.name) } : {}), ...(Object.hasOwn(data, "order") ? { order: normalizeOrder(data.order) } : {}) }; saveCategories(items); return items[index]; }
export async function deleteCategory(id) { if (readMenu().some((item) => item.categoryId === id)) throw new Error("Impossible de supprimer : des produits utilisent cette catégorie."); saveCategories(readCategories().filter((item) => item.id !== id)); }

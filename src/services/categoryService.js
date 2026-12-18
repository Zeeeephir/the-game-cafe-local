import { addCategory, readCategories, saveCategories, readMenu } from "./localStore.js";

const normalizeName = (name) => {
  const value = typeof name === "string" ? name.trim() : "";
  if (!value) throw new Error("Le nom de catégorie est obligatoire.");
  return value;
};

const normalizeOrder = (order) => {
  if (typeof order !== "number" || !Number.isFinite(order)) {
    throw new Error("L’ordre doit être un nombre valide.");
  }
  return order;
};

export async function getCategories() {
  return readCategories().sort((a, b) => a.order - b.order);
}

export async function createCategory(data) {
  return addCategory({
    name: normalizeName(data?.name),
    order: normalizeOrder(data?.order),
  });
}

export async function updateCategory(id, data) {
  const items = readCategories();
  const index = items.findIndex((item) => item.id === id);
  if (index < 0) throw new Error("Catégorie introuvable.");

  const updates = {};
  if (Object.hasOwn(data ?? {}, "name")) updates.name = normalizeName(data.name);
  if (Object.hasOwn(data ?? {}, "order")) updates.order = normalizeOrder(data.order);
  if (Object.keys(updates).length === 0) throw new Error("Aucun champ valide à modifier.");

  items[index] = { ...items[index], ...updates };
  saveCategories(items);
  return items[index];
}

export async function deleteCategory(id) {
  if (readMenu().some((item) => item.categoryId === id)) {
    throw new Error("Impossible de supprimer : des produits utilisent cette catégorie.");
  }
  saveCategories(readCategories().filter((item) => item.id !== id));
}

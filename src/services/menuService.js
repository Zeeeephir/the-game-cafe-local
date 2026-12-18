import { addMenu, readMenu, saveMenu } from "./localStore.js";

export async function getMenu() {
  return readMenu();
}

export async function createMenu(data) {
  if (!data?.name?.trim()) throw new Error("Le nom du menu est obligatoire.");
  return addMenu({ ...data, name: data.name.trim() });
}

export async function updateMenu(id, data) {
  const items = readMenu();
  const index = items.findIndex((item) => item.id === id);
  if (index < 0) throw new Error("Menu introuvable.");
  items[index] = { ...items[index], ...data };
  saveMenu(items);
  return items[index];
}

export async function deleteMenu(id) {
  saveMenu(readMenu().filter((item) => item.id !== id));
}

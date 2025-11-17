import { storeApi } from "../../api/api";

export const storeService = {
  getItems: () => storeApi.getItems(),
  createItem: (data) => storeApi.createItem(data),
  updateItem: (id, data) => storeApi.updateItem(id, data),
  deleteItem: (id) => storeApi.deleteItem(id),
};

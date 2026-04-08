import type { CreateProduct, Product } from "~/types/product.types";
import { api } from "./axiosInstance";

export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    const res = await api.get("/products");
    return res.data;
  },

  getById: async (id: string | undefined): Promise<Product> => {
    const res = await api.get(`/products/${id}`);
    return res.data;
  },

  create: async (product: CreateProduct): Promise<Product> => {
    const res = await api.post("/products", product);
    return res.data;
  },

  update: async (id: string, product: Product): Promise<Product> => {
    const res = await api.put(`/products/${id}`, product);
    return res.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};

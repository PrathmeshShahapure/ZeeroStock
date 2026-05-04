import { create } from "zustand";
import axios from "axios";

const BaseUrl =
  import.meta.env.MODE === "development" ? "http://localhost:3000" : "";

export const useInventoryStore = create((set) => ({
  inventory: [],
  isLoading: false,
  error: null,
  fetchInventory: async () => {
    try {
      set({ isLoading: true });
      const response = await axios.get(
        `${BaseUrl}/api/inventory/all-inventory`,
      );
      set({ inventory: response.data, isLoading: false, error: null });
    } catch (error) {
      set({
        error: error.response?.data?.message || error.message,
        isLoading: false,
        inventory: [],
      });
    }
  },
}));

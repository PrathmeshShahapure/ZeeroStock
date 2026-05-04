import { create } from 'zustand'
import axios from 'axios'

const BaseUrl =  import.meta.env.MODE === 'development' ? 'http://localhost:3000' : '';

let lastparams = "";
let controller;
export const useProductStore = create((set)=>({
    products: [],
    isLoading: false,
    error: null,
    productById:null,

    fetchProducts: async (params={ }, force = false) =>{

    

      const currentParams = JSON.stringify(params);
      if(!force && currentParams === lastparams){
        return;
      }
      lastparams = currentParams;

         //  Cancel previous request
    if (controller) {
      controller.abort();
    }
    controller = new AbortController();
  
        try {
            set({isLoading: true})
            const response = await axios.get(`${BaseUrl}/api/inventory`, {params,signal: controller.signal,})            
            set({ products: response.data,error: null, isLoading: false })
            console.log(response.data);
        } catch (error) {
            // Ignore cancelled requests
    if (error.name === "CanceledError" || error.code === "ERR_CANCELED") {
      set({ isLoading: false });
      return;
    }
            set({ error: error.response?.data?.message || error.message ,isLoading: false, products: [] })
        }
    },
    
    fetchProductById: async (id) => {
      try {
        set({isLoading: true})
        const response = await axios.get(`${BaseUrl}/api/inventory/${id}`)
        set({productById: response.data[0]})
        console.log(response.data);
        return response.data;
      } catch (error) {
        set({error: error.response?.data?.message || error.message, isLoading: false})
      }
      finally {
        set({isLoading: false})
      }
    },

    postData : async (url, data) => {
        try {
          set({ isLoading: true, error: null })
          const res = await axios.post(`${BaseUrl}${url}`, data)
          set((state) => ({
            products: [...state.products, res.data],
          }));
          return res.data
        } catch (error) {
          set({
            error: error.response?.data?.message || error.message
          })
        } finally {
          set({ isLoading: false })
        }
      },
      deleteProductById: async (id) => {
        try {
          set({isLoading: true})
          const response = await axios.delete(`${BaseUrl}/api/inventory/${id}`)
          set({ isLoading: false, }); 
          set((state) => ({
            products: state.products.filter(p => p.id !== Number(id))
          }));
        return response.data;
      } catch (error) {
        set({ error: error.response?.data?.message || error.message, isLoading: false });
        return null;
      }
    },
    updateProductById: async (id, data) => {
      try {
        set({isLoading: true})
        const response = await axios.put(`${BaseUrl}/api/inventory/${id}`, data)
        set({productById: response.data[0], isLoading: false})
        console.log(response.data);
        return response.data;
      } catch (error) {
        set({error: error.response?.data?.message || error.message, isLoading: false})
        return null;
      }
    }
  })
);

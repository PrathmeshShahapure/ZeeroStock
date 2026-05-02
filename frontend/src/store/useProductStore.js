import { create } from 'zustand'
import axios from 'axios'

const BaseUrl =  import.meta.env.MODE === 'development' ? 'http://localhost:3000' : '';

let lastparams = "";
let controller;
export const useProductStore = create((set)=>({
    products: [],
    isLoading: false,
    error: null,
    productById: [],

    fetchProducts: async (params={ }) =>{

    

      const currentParams = JSON.stringify(params);
      if(currentParams === lastparams){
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
          return res.data
        } catch (error) {
          set({
            error: error.response?.data?.message || error.message
          })
        } finally {
          set({ isLoading: false })
        }
      },
}))


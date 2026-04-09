import { create } from 'zustand'
import axios from 'axios'

const BaseUrl =  import.meta.env.MODE === 'development' ? 'http://localhost:3000' : '';

export const useProductStore = create((set)=>({
    products: [],
    isLoading: false,
    error: null,
    productById: [],

    fetchProducts: async (params={ q: '', category: '', minPrice: '', maxPrice: '' }) =>{

        try {
            set({isLoading: true})
            const response = await axios.get(`${BaseUrl}/api/inventory`, { params,  headers: {
                "Cache-Control": "no-cache" 
              }})            
            set({ products: response.data })
        } catch (error) {
            set({ error: error.response?.data?.message || error.message ,isLoading: false })
        }
        finally {
            set({ isLoading: false })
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


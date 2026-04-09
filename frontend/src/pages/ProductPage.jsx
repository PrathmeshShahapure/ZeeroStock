import React from 'react'
import { useParams } from 'react-router-dom'
import { useProductStore } from '../store/useProductStore';
import { useEffect } from 'react';

const ProductPage = () => {
    const {id} = useParams();
    const fetchProductById = useProductStore((state) => state.fetchProductById);
    useEffect(()=>{
        fetchProductById(id);
    },[fetchProductById, id]);
    const productById = useProductStore((state) => state.productById);
    console.log(productById);
    const date = new Date(productById.created_at);
    const formatted = date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
  return (
    <div className="mt-[58px] sm:mt-[60px] md:mt-13
    mx-auto max-w-[412px] sm:max-w-[640px] md:max-w-[768px]
     lg:max-w-[960px] px-4 sm:px-6 md:px-8 lg:px-13">

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-30'>
           <div className='col-span-1'>
            <img src={productById.image_url} alt={productById.product_name} className='w-full h-full object-cover' />
           </div>
           <div className='col-span-1 mt-20'>
            <h1 className='text-2xl font-bold text-[#0A2540]'>{productById.product_name}</h1>
            <p className='text-sm text-gray-500'>{productById.category}</p>
            <div className='flex justify-between gap-2 my-5'> 
            <p className='text-xl font-bold text-[#43C786]'> Price: ₹ {productById.price}</p>
            <p className='text-xl font-bold text-[#43C786]'> Quantity: {productById.quantity}</p>
            </div>
            <p className='text-sm text-gray-800'>Added on: {formatted}</p>
           </div>
        </div>
     </div>
  )
}

export default ProductPage
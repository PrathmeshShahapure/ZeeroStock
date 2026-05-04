import React from 'react'
import { useState } from 'react'
import { useProductStore } from '../store/useProductStore'
import { toast } from 'react-hot-toast'
import { useInventoryStore } from '../store/useInventoryStore'

const AddProductForm = () => {
  const postData = useProductStore((state) => state.postData);
  const fetchInventory = useInventoryStore((state) => state.fetchInventory);
  const [formData, setFormData] = useState({
    productName: '',
    imageUrl: '',
    supplierId: '',
    quantity: '',
    price: '',
    category: 'Electronics',
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    const data={
      product_name: formData.productName,
      image_url: formData.imageUrl,
      supplier_id: formData.supplierId,
      quantity: formData.quantity,
      price: formData.price,
      category: formData.category,  
    }
    console.log(data);
    const response = await postData('/api/inventory/create-product', data);
     await fetchInventory();
    console.log(response);
    if(response){
      toast.success("Product added successfully");
      setFormData({
        productName: '',
        imageUrl: '',
        supplierId: '',
        quantity: '',
        price: '',
        category: 'Electronics',
      });
    }else{
      toast.error("Product Adding Failed");
    }
}
  return (
    <form onSubmit={handleSubmit} className='bg-white rounded-2xl shadow-[0px_0px_27px_0px_rgba(0,0,0,0.25)] p-4'>
    <h2 className='text-xl text-center font-bold text-[#0A2540]'>Add Product</h2>
    <div className='space-y-2 mt-5'>
     
      <label htmlFor='productName' className='text-sm font-semibold text-[#0A2540]'>Product Name</label>
      <input type='text' id='productName' name='productName' 
      value={formData.productName}
      onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
      className='w-full h-8 bg-[rgba(251,251,251,0.65)] border  rounded-xl p-4' />
      <label htmlFor='imageUrl' className='text-sm font-semibold text-[#0A2540]'>Image URL</label>
      <input type='text' id='imageUrl' name='imageUrl' 
      value={formData.imageUrl}
      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
      className='w-full h-8 bg-[rgba(251,251,251,0.65)] border  rounded-xl p-4' />
    
      <div className='flex  gap-2  '> 
      <label htmlFor='supplierId' className='text-sm font-semibold text-[#0A2540]'>Supplier ID
      <input type='number' id='supplierId' name='supplierId'
      value={formData.supplierId}
      onChange={(e) => setFormData({ ...formData, supplierId: e.target.value })}
       className='w-full h-8 bg-[rgba(251,251,251,0.65)] border  rounded-xl p-4' />
       </label>
       <label htmlFor='quantity' className='text-sm font-semibold text-[#0A2540]'>Quantity
       <input type='number' id='quantity' name='quantity'
       
       value={formData.quantity}
       onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
       className='w-full h-8 bg-[rgba(251,251,251,0.65)] border  rounded-xl p-4' />
       </label>
     
      </div>
      <label htmlFor='category' className='text-sm font-semibold text-[#0A2540]'>Category
      <select name='category' id='category' 
       value={formData.category}
       onChange={(e) => setFormData({ ...formData, category: e.target.value })}
      className='w-full   border  rounded-xl p-2 text-black'>
        <option value='Electronics'>Electronics</option>
        <option value='Fashion'>Fashion</option>
        <option value='Furniture'>Furniture</option>
        <option value='Sports'>Sports</option>
      </select>
      </label>
      <label htmlFor='price' className='text-sm font-semibold text-[#0A2540]'>Price
      <input type='number' min='1' id='price' name='price'
      value={formData.price}
      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
       className='w-full h-8 bg-[rgba(251,251,251,0.65)] border  rounded-xl p-4' />
       </label>
    </div>
    <button type='submit' className='mt-2 w-full hover:cursor-pointer bg-[#0A2540] text-white px-4 py-2 rounded-xl'>Add Product</button>
  </form>
  )
}

export default AddProductForm
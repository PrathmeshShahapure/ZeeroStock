import React from 'react'
import { useState } from 'react'
import { useProductStore } from '../store/useProductStore'
import { useInventoryStore } from '../store/useInventoryStore'
import { toast } from 'react-hot-toast'

const AddSupplierForm = () => {
  const postData = useProductStore((state) => state.postData);
  const fetchInventory = useInventoryStore((state) => state.fetchInventory);
  const [formData, setFormData] = useState({
    name: '',
    city: '',
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    const data={
      name: formData.name,
      city: formData.city,
    }
    console.log(data);
    const response = await postData('/api/inventory/create-supplier', data);
    await fetchInventory();
    console.log(response);
    if(response){
        const supplierId = response[0]?.supplier_id; 
      toast.success(`Supplier added successfully`);
      toast(`You can use this Supplier ID: ${supplierId}`, {
        icon: '🎉',
        duration: 4000,
      });
      setFormData({
        name: '',
        city: '',
      });
    }else{
      toast.error("Failed to add supplier");
    }
}
  return (
    <form onSubmit={handleSubmit} className='bg-white rounded-2xl shadow-[0px_0px_27px_0px_rgba(0,0,0,0.25)] p-4'>
    <h2 className='text-xl text-center font-bold text-[#0A2540]'>Add Supplier</h2>
    <div className='space-y-2 mt-5'>
     
      <label htmlFor='name' className='text-sm font-semibold text-[#0A2540]'>Name</label>
      <input type='text' id='name' name='name' 
      value={formData.name}
      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      className='w-full h-8 bg-[rgba(251,251,251,0.65)] border  rounded-xl p-4' />
      <label htmlFor='city' className='text-sm font-semibold text-[#0A2540]'>City</label>
      <input type='text' id='city' name='city' 
      value={formData.city}
      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
      className='w-full h-8 bg-[rgba(251,251,251,0.65)] border  rounded-xl p-4' />
    </div>
    <button type='submit' className='mt-2 w-full hover:cursor-pointer bg-[#0A2540] text-white px-4 py-2 rounded-xl'>Add Supplier</button>
  </form>
  )
}

export default AddSupplierForm
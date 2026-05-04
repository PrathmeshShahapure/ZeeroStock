import React from "react";
import { useParams } from "react-router-dom";
import { useProductStore } from "../store/useProductStore";
import { useEffect } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const ProductPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const fetchProductById = useProductStore((state) => state.fetchProductById);
  const deleteProductById = useProductStore((state) => state.deleteProductById);

  useEffect(() => {
    fetchProductById(id);
  }, [fetchProductById, id]);
  const productById = useProductStore((state) => state.productById);
  if (!productById) {
    return <p className="text-center mt-20">Loading...</p>;
  }
  console.log(productById);
  const formatted = productById?.created_at
  ? new Date(productById.created_at).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  : "";

  const handleDelete = async (id ) => {
    const response = await deleteProductById(id);
    if(response){
      toast.success("Product deleted successfully");
      navigate("/");
    }else{
      toast.error("Product deletion failed");
    }
  }


  return (
    <div
      className="mt-[58px] sm:mt-[60px] md:mt-13
    mx-auto max-w-[412px] sm:max-w-[640px] md:max-w-[768px]
     lg:max-w-[960px] px-4 sm:px-6 md:px-8 lg:px-13"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-30">
        <div className="col-span-1">
          <img
            src={productById?.image_url}
            alt={productById?.product_name}
            className="w-full h-full object-cover"
          />
        </div> 
        <div className="col-span-1 mt-20">
          <h1 className="text-2xl font-bold text-[#0A2540]">
            {productById?.product_name}
          </h1>
          <p className="text-sm text-gray-500">{productById.category}</p>
          <div className="flex justify-between gap-2 my-5">
            <p className="text-xl font-bold text-[#43C786]">
              Price: ₹ {productById.price}
            </p>
            <p className="text-xl font-bold text-[#43C786]">
              Quantity: {productById.quantity}
            </p>
          </div>
          <p className="text-sm text-gray-800">Added on: {formatted}</p>
          <div className="mt-10 flex justify-between gap-2">
        <button onClick={() => navigate(`/edit-product/${id}`)} className="bg-[#0A2540] text-white px-4 py-2 rounded-xl hover:cursor-pointer">Edit </button>
        <button 
        onClick={() => handleDelete(id)}
        className="bg-[#0A2540] text-white px-4 py-2 rounded-xl hover:cursor-pointer">Delete </button>
      </div>
        </div>
      </div>
     
    </div>
  );
};

export default ProductPage;

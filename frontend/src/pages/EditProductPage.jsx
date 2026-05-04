import { useParams } from "react-router-dom";
import { useProductStore } from "../store/useProductStore";
import { useEffect } from "react";
import { toast } from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fetchProductById = useProductStore((s) => s.fetchProductById);
  const updateProductById = useProductStore((s) => s.updateProductById);
  const fetchProducts = useProductStore((s) => s.fetchProducts);
  const product = useProductStore((s) => s.productById);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // fetch existing data
  useEffect(() => {
    fetchProductById(id);
  }, [id]);

  useEffect(() => {
    if (product) {
      reset({
        product_name: product.product_name,
        supplier_id: product.supplier_id,
        quantity: product.quantity,
        price: product.price,
      });
    }
  }, [product, reset]);

  const onSubmit = async (data) => {
    const formattedData = {
      ...data,
      image_url: product.image_url,
      category: product.category,
      supplier_id: Number(data.supplier_id),
      quantity: Number(data.quantity),
      price: Number(data.price),
    };

    const res = await updateProductById(id, formattedData);

    if (res) {
      toast.success("Product updated successfully");
      await fetchProducts({}, true);
      navigate(`/`);
    } else {
      toast.error("Update failed");
      navigate(`/`);
    }
  };
  if (!product) {
    return <p className="text-center mt-20">Loading...</p>;
  }
  return (
    <div
      className="mt-[58px] sm:mt-[60px] md:mt-13
    mx-auto max-w-[412px] sm:max-w-[640px] md:max-w-[768px]
     lg:max-w-[960px] px-4 sm:px-6 md:px-8 lg:px-13 w-full min-w-0"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full min-w-0 max-w-full"
      >
        <h1 className="text-2xl mt-20 font-bold text-[#0A2540] text-center">
          Edit Product
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
            <div className="col-span-1 min-w-0">
              <img
                src={product?.image_url}
                alt={product?.product_name}
                className="w-full h-full object-cover max-w-full"
              />
            </div>
            <div className="col-span-1 mt-20 min-w-0">
              <input
                type="text"
                {...register("product_name", {
                  required: "Product name is required",
                })}
                className="w-full min-w-0 max-w-full box-border text-2xl font-bold text-[#0A2540]"
              />
              {errors.product_name && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.product_name.message}
                </p>
              )}

              <p className="text-sm text-gray-500">{product?.category}</p>
              <div className="flex justify-between gap-2 my-5 min-w-0">
                <div className="w-1/2 min-w-0 pr-1">
                  <input
                    type="number"
                    inputMode="decimal"
                    {...register("price", {
                      required: "Price is required",
                      min: 1,
                    })}
                    className="w-full min-w-0 max-w-full box-border text-xl font-bold text-[#43C786]"
                  />
                  {errors.price && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.price.message}
                    </p>
                  )}
                </div>
                <div className="w-1/2 min-w-0 pl-1">
                  <input
                    type="number"
                    inputMode="numeric"
                    {...register("quantity", {
                      required: "Quantity is required",
                      min: 1,
                    })}
                    className=" w-full min-w-0 max-w-full box-border text-xl font-bold text-[#43C786]"
                  />
                  {errors.quantity && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.quantity.message}
                    </p>
                  )}
                </div>
              </div>
              {/* <p className="text-sm text-gray-800">Added on: {formatted}</p> */}
              <div className="mt-10 flex justify-between gap-2">
                <button
                  onClick={() => navigate(`/`)}
                  type="button"
                  className="bg-[#0A2540] text-white px-4 py-2 rounded-xl hover:cursor-pointer"
                >
                  cancel{" "}
                </button>
                <button
                  type="submit"
                  className="bg-[#0A2540] text-white px-4 py-2 rounded-xl hover:cursor-pointer"
                >
                  save{" "}
                </button>
              </div>
            </div>
        </div>
      </form>
    </div>
  );
};
export default EditProductPage;

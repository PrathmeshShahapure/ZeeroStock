import React from "react";
import { useEffect, useState } from "react";
import { useProductStore } from "../store/useProductStore.js";
import { SearchIcon, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const products = useProductStore((state) => state.products);
  const isLoading = useProductStore((state) => state.isLoading);
  const error = useProductStore((state) => state.error);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "Electronics", "Fashion", "Furniture", "Sports"];

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  useEffect(() => {
    const setTimeoutId = setTimeout(() => {
      const params = {
        q: search || undefined,
        category:
          selectedCategory === "All"
            ? undefined
            : selectedCategory || undefined,
        minPrice: minPrice !== "" ? Number(minPrice) : undefined,
        maxPrice: maxPrice !== "" ? Number(maxPrice) : undefined,
      };
      console.log("fetching products called");
      console.log(`selectedCategory: ${selectedCategory}  `);
      fetchProducts(params);
    }, 500);
    return () => clearTimeout(setTimeoutId);
  }, [fetchProducts, search, selectedCategory, minPrice, maxPrice]);

  return (
    <div
      className="mt-[58px] sm:mt-[60px] md:mt-13
       mx-auto max-w-[412px] sm:max-w-[640px] md:max-w-[768px]
        lg:max-w-[960px] px-4 sm:px-6 md:px-8 lg:px-13"
    >
      <div className="mt-30 space-x-2 flex items-center w-[70%] h-8 mx-auto bg-[rgba(251,251,251,0.65)] shadow-[0px_0px_27px_0px_rgba(0,0,0,0.25)] rounded-2xl p-4">
        <SearchIcon className="w-4 h-4 text-gray-700 opacity-80 " />
        <input
          type="text"
          name="search"
          placeholder="Search Industrial Equipment, Electronics, etc"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-6  border-none outline-none text-xs sm:text-[11px] md:text-[12px] font-semibold text-gray-700 opacity-80"
        />
      </div>
      <div className=" mt-10 space-x-2 ">
        {categories.map((category) => (
          <button
            key={category}
            className={`mt-2 hover:cursor-pointer text-white px-4 py-2 rounded-lg 
             ${category === selectedCategory ? "bg-[#0A2540]" : "bg-[#43C786]"}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
        <input
          type="number"
          name="minPrice"
          min="0"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => {
            const value = Number(e.target.value);
            if (value >= 0 || value==="") {
              setMinPrice(e.target.value);
            }
          }}
          className="w-[20%] min-w-[100px]  h-4 bg-[rgba(251,251,251,0.65)] shadow-[0px_0px_27px_0px_rgba(0,0,0,0.25)] rounded-2xl p-4"
        />
        <input
          type="number"
          name="maxPrice"
          min="0"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => {
            const value = Number(e.target.value);
            if (value > 0 || value==="") {
              setMaxPrice(value);
            }
          }}
          className="w-[20%] min-w-[100px] mt-2 h-4 bg-[rgba(251,251,251,0.65)] shadow-[0px_0px_27px_0px_rgba(0,0,0,0.25)] rounded-2xl p-4"
        />
      </div>

      <div className="mt-10">
        {isLoading ? (
          <Loader2 className="w-6 h-6 text-[#43C786] opacity-80 animate-spin mx-auto" />
        ) : error ? (
          <p className="text-red-500 text-center text-base font-semibold">
            {error}
          </p>
        ) : products.length === 0 ? (
          <p className="text-gray-500 text-center text-base font-semibold">
            No products found
          </p>
        ) : (
          <div className=" mb-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-4">
            {products.map((product) => {
              return (
                <div
                  key={product.id}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="bg-white rounded-2xl shadow-[0px_0px_27px_0px_rgba(0,0,0,0.25)]
              hover:scale-102 hover:cursor-pointer  transition-all duration-300"
                >
                  <img
                    src={product.image_url}
                    alt={product.product_name}
                    className="w-full h-40 object-cover rounded-t-2xl"
                  />
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-black ">
                      {product.product_name}
                    </h3>
                    <p className="text-2xl font-bold text-[#0A2540]">
                      {" "}
                      ₹ {product.price}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;

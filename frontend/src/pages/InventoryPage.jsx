import React from "react";
import AddProductForm from "../components/AddProductForm";
import AddSupplierForm from "../components/AddSupplierForm";
import { useInventoryStore } from "../store/useInventoryStore";
import { useEffect } from "react";

const ProductsPage = () => {
  const fetchInventory = useInventoryStore((state) => state.fetchInventory);
  useEffect(() => {
    console.log("fetching inventory called");
    fetchInventory();
  }, []);
  const inventory = useInventoryStore((state) => state.inventory);
  console.log(inventory);

  return (
    <div
      className="mt-[58px] sm:mt-[60px] md:mt-13
    mx-auto max-w-[412px] sm:max-w-[640px] md:max-w-[768px]
     lg:max-w-[960px] px-4 sm:px-6 md:px-8 lg:px-13"
    >
      <div className="mt-30 grid grid-cols-1 sm:grid-cols-2   gap-4">
        <AddProductForm />
        <AddSupplierForm />
      </div>
      <div className="my-10 ">
        <h1 className="text-2xl font-bold text-[#0A2540] my-5">Inventory</h1>
        <table className="w-full">
          <thead>
            <tr className="border border-gray-200 text-center ">
              <th className="py-1">Supplier ID</th>
              <th>Name</th>
              <th>Total Inventory Value</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item) => (
              <tr
                key={item.supplier_id}
                className="border border-gray-200 text-center "
              >
                <td className="py-1">{item.supplier_id}</td>
                <td>{item.name}</td>
                <td>{item.total_inventory_value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsPage;

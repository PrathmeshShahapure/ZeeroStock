import { sql } from "../config/db.js";

const getAllProducts = async (req, res) => {
    try {
      const { q, category, minPrice, maxPrice } = req.query;
  
      // Edge case
      const min =
      minPrice !== undefined && minPrice !== ""
        ? Number(minPrice)
        : undefined;
    
    const max =
      maxPrice !== undefined && maxPrice !== ""
        ? Number(maxPrice)
        : undefined;
    console.log(min, max);
        if (
          (min !== undefined && isNaN(min)) ||
          (max !== undefined && isNaN(max))
        ) {
          return res.status(400).json({
            message: "Invalid price values"
          });
        }

        if (min != undefined && max != undefined && min > max) {
          return res.status(400).json({
            message: "Min price cannot be greater than max price"
          });
        }
  
      let result;
    
      const hasFilters =q ||category ||min !== undefined || max !== undefined;
      if (hasFilters) {
        result = await sql`
          SELECT *
          FROM inventory
          WHERE 
            (${q && q.trim() !== "" ? sql`LOWER(product_name) LIKE LOWER(${`%${q}%`})` : sql`TRUE`})
            AND (${category && category.trim() !== "" ? sql`category = ${category}` : sql`TRUE`})
            AND (${min !== undefined ? sql`price >= ${min}` : sql`TRUE`})
            AND (${max !== undefined ? sql`price <= ${max}` : sql`TRUE`})
          ORDER BY created_at DESC
        `;
      } else {
        // No filters → return all
        result = await sql`
          SELECT * FROM inventory
          ORDER BY created_at DESC
        `;
      }
      res.json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: error.message });
    }
  };

export const getAllInventory = async (req, res) => {
    try {
        const inventory = await sql`SELECT s.supplier_id,s.name,sum(i.quantity*i.price) as total_Inventory_Value 
        FROM suppliers s
        LEFT JOIN inventory i ON s.supplier_id = i.supplier_id
        GROUP BY s.supplier_id,s.name
        ORDER BY total_Inventory_Value DESC`;
        res.status(200).json(inventory);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


const getProductById = async (req,res) => {
    try {
        const { id } = req.params;
        const product = await sql`SELECT * FROM inventory WHERE id = ${id}`;
        console.log(product);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const createProduct = async (req, res) => {
    try {
      const { supplier_id, product_name, category, quantity, price , image_url} = req.body;
      console.log("BODY:", req.body);
  
      //  Basic validation
      if (!supplier_id || !product_name || quantity == null || price == null || image_url == null) {
        return res.status(400).json({ message: "Missing required fields" });
      }
  
      if (quantity < 0) {
        return res.status(400).json({ message: "Quantity cannot be negative" });
      }
  
      if (price <= 0) {
        return res.status(400).json({ message: "Price must be greater than 0" });
      }
  
      //  Check if supplier exists
      const supplier = await sql`
        SELECT * FROM suppliers WHERE supplier_id= ${supplier_id}
      `;
  
      if (supplier.length === 0) {
        return res.status(400).json({ message: "Invalid supplier_id" });
      }
  
      //  Insert product
      const result = await sql`
        INSERT INTO inventory 
        (supplier_id, product_name, category, quantity, price, image_url)
        VALUES (${supplier_id}, ${product_name}, ${category}, ${quantity}, ${price}, ${image_url})
        RETURNING *
      `;
  
      res.status(201).json(result[0]);
  
    } catch (error) {
        console.error(error); 
        res.status(500).json({ message: error.message });
      }
  };

const updateProduct = async (req,res) => {
    try {
        const { id } = req.params;
        const { product_name, image_url, category, supplier_id, quantity, price } = req.body;
        const product = await sql`UPDATE inventory SET product_name = ${product_name}, image_url = ${image_url}, category = ${category}, supplier_id = ${supplier_id}, quantity = ${quantity}, price = ${price} WHERE id = ${id}`;
        res.status(200).json({ message: "Product updated successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const deleteProduct = async (req,res) => {
    try {
        const { id } = req.params;
        const product = await sql`DELETE FROM inventory WHERE id = ${id}`;
        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
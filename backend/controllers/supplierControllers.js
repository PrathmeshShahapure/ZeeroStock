import { sql } from "../config/db.js";

export const createSupplier = async (req, res) => {
    try {
        const { name, city } = req.body;
        const supplier = await sql`INSERT INTO suppliers (name, city) VALUES (${name}, ${city}) RETURNING supplier_id`;
        return res.status(201).json(supplier);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
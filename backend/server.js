import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";   
import path from "path";

import inventoryRoutes from "./routes/inventoryRoutes.js";
import { sql } from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT ;
const __dirname= path.resolve();

app.use(express.json()); 
app.use(cors());
app.use(helmet({contentSecurityPolicy: false})); // it is used to secure the app by setting various HTTP headers
app.use(morgan("dev")); // it is used to log the requests to the console

app.use("/api/inventory", inventoryRoutes);

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "/frontend/dist")));
    app.get("/{/*path}", (req, res) => res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html")));
}

async function initDB() {
    try {
       await sql`
       CREATE TABLE IF NOT EXISTS inventory (
        id SERIAL PRIMARY KEY,
        product_name VARCHAR(255) NOT NULL,
        image_url TEXT NOT NULL,
        category TEXT NOT NULL,
        supplier_id INT REFERENCES suppliers(supplier_id) ON DELETE CASCADE,
        quantity INT NOT NULL CHECK (quantity >= 0),
        price DECIMAL(10,2) NOT NULL CHECK (price > 0),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
       );
       ` 
       console.log("DB connected successfully");
    } catch (error) {
        console.error("Error connecting to the database", error);
        process.exit(1);
    }
}

 initDB().then(() => {
    app.listen(PORT, () => 
        console.log(`Server is running on port ${PORT}`)
    );
 }).catch((error) => {
    console.error("Error initializing the database", error);
    process.exit(1);
 });

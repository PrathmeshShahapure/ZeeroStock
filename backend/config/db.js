import {neon} from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();

export const sql = neon(process.env.DATABASE_URL); //this sql function is used to connect to the database
// it is used to execute the queries on the database 
// it returns a promise that resolves to a database connection 


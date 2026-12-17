import "dotenv/config";
import express from "express";
import pg from "pg";

const { Pool } = pg;
const app = express();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

app.use(express.json());

app.get("/api/health", async (_req, res) => {
    try {
        const result = await pool.query(
            "SELECT current_database() AS database, NOW() AS time"
        );

        res.json({
            message: "Your API reached PostgreSQL!",
            ...result.rows[0],
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database connection failed" });
    }
});

app.get("/api/hello", (_req, res) => {
    console.log("Someone requested /api/hello");

    res.json({
        message: "Christian's API is working!",
    });
});

app.listen(3000, "127.0.0.1", () => {
    console.log("API listening at http://localhost:3000");
});
import "dotenv/config";
import cors from 'cors'
import express from "express";

import "./config/connection.js";

import noteRoutes from "./routes/noteRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;
app.use (cors({origin:"http://localhost:5173"}));
app.use(express.json());

app.use("/api/notes", noteRoutes);
app.use("/api/users", userRoutes);

app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import orgRoutes from "./routes/org.routes.js";
import adminRoutes from "./routes/admin.routes.js";

console.log("CURRENT WORKING DIRECTORY =", process.cwd());

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/org", orgRoutes);
app.use("/admin", adminRoutes);

app.listen(5000, () => console.log("Server running on 5000"));

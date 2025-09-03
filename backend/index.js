import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { PORT, mongoDBUrl } from "./config.js";
import patientsRoute from "./routes/patientsRoute.js";

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use("/patients", patientsRoute);

// Connect to MongoDB
mongoose
    .connect(mongoDBUrl)
    .then(() => {
        console.log("✅ App connected to database");

        // Start server only after DB connection
        app.listen(PORT, () => {
            console.log(`🚀 App is listening on Port: ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("❌ Database connection failed:", error.message);
    });

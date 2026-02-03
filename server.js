import express from "express"
import color from "colors"
import dotenv from "dotenv"
import morgan from "morgan"
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoute.js"
import categoryRoute from "./routes/categoryRoutes.js"
import productRoutes from "./routes/productRoutes.js"
import mongoose from "mongoose";
import cors from 'cors'

dotenv.config()

// database config
connectDB();

const app = express()

// middlewares
app.use(cors())
app.use(express.json())

// routes
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/category", categoryRoute)
app.use("/api/v1/product", productRoutes)

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server Running on ${PORT}`.bgCyan.white);
})

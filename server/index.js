import express from "express"
import cors from "cors"
import connectDB from "./config/db.js"
import dotenv from "dotenv"
import authRoutes from "./routes/authRoutes.js"
import expenseRoutes from "./routes/expenses.js"
import analyticsRoute from "./routes/analytics.js"


dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())
connectDB()

app.use("/api/auth", authRoutes)
app.use("/api/expenses", expenseRoutes)
app.use("/api/analytics", analyticsRoute)



app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on http://localhost:${process.env.PORT}`)
})
import express from "express"
import uploadRoutes from "./routes/uploadRoute.js"
import connectDB from "./db/connect.js"
import dotenv from "dotenv"

dotenv.config()
const app = express()
const PORT = process.env.PORT || 6500
app.use(express.json())

app.use(express.json())

app.use("/api/upload", uploadRoutes)

app.listen(PORT, () => {
    console.log(`Server Running ${PORT}`)
    connectDB()
})
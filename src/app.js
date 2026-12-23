import express from "express"
import uploadRoutes from "./routes/uploadRoute.js"
import { upload } from "./util/multer.js"

const app = express()

app.use(express.json())

app.use("/api/upload", upload.single("productImage") , uploadRoutes)
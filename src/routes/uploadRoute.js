import express from "express"
import { multipleUploadController, singleUploadController } from "../controller/uploadController.js";
import { upload } from "../util/multer.js";

const uploadRoutes = express.Router();

uploadRoutes.post("/single", upload.single("productImage") , singleUploadController)
uploadRoutes.post("/multiple", multipleUploadController)

export default uploadRoutes
import express from "express"
import { multipleUploadController, singleUploadController } from "../controller/uploadController.js";

const uploadRoutes = express.Router();

uploadRoutes.post("/single", singleUploadController)
uploadRoutes.post("/multiple", multipleUploadController)

export default uploadRoutes
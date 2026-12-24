import cloudinary from "../config/cloudinary.js";
import { Product } from "../models/userModel.js";

const singleUploadController = async (req, res) => {
  try {
    const file = req.file;
    const { title, description, price } = req.body;

    if (!file) {
      return res.status(400).send("File is Required");
    }

    console.log("file:", file);

    const cloudResponse = await cloudinary.uploader.upload(file.path, {
      folder: "users",
    });

    console.log("cloud Response: ", cloudResponse);

    const product = await Product.create({
      title,
      description,
      image: cloudResponse.secure_url,
    });

    res.status(201).json({
      status: true,
      message: "Product created successfully",
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};
const multipleUploadController = async (req, res) => {
  try {
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

export { singleUploadController, multipleUploadController };

import cloudinary from "../config/cloudinary.js";

const singleUploadController = async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).send("File is Required");
    }

    console.log("file:", file);

    const cloudResponse = await cloudinary.uploader.upload(file.path, {
      folder: "users",
    });

    console.log("cloud Response: ", cloudResponse);

    const user = await User.create({
      name,
      email,
      profileImage: cloudResponse.secure_url,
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

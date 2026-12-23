const singleUploadController = async (req, res) => {
  try {

    const file = req.file

    if (!file) {
        return res.status(400).send("File is Required")
    }

    res.status(201).json({
      status: true,
      message: "Product created successfully",
      user,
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

const singleUploadController = (req, res) => {
    try {
        
    } catch (error) {
        return res.status(400).json({
            status: false,
            message: error.message
        })
    }
}
const multipleUploadController = (req, res) => {
    try {
        
    } catch (error) {
        return res.status(400).json({
            status: false,
            message: error.message
        })
    }
}

export {singleUploadController, multipleUploadController}
import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    title: String,
    description: String,
    price: String,
    image: {
        String
    }
})

export const Product = mongoose.model("Product", productSchema)

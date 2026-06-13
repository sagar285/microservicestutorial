const Product = require('../models/product.model');
const { getUserById } = require('../services/user.service');

const createProduct = async (req, res) => {
    console.log("fhfhfhfhf",req.body)
    const { name, price, description, category } = req.body;
    try{
        if(!name || !price || !description || !category){
            return res.status(400).json({ message: "All fields are required" });
        }
        const product = await Product.create({ 
            name, price, description, category, user:req.headers['x-user-id'] 
        });
        res.status(201).json({ message: "Product created successfully", product });
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

const getProducts = async (req, res) => {
    try{
        const products = await Product.find();
     
        const updatedProducts = await Promise.all(products.map(async (product) => {
            const user = await getUserById(product.user);
            return { ...product.toObject(), user:user.user };
        }));
        res.status(200).json({ updatedProducts });
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}



module.exports = { createProduct, getProducts };
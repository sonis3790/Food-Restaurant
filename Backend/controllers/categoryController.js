const Category = require('../models/categoryModel');
// const cloudinary = require('cloudinary').v2;
const cloudinary = require('../config/cloudinary');


// create category 

const addCategory = async(req,res) => {
    try {
        // upload data using postman
        const {name} = req.body;
        if(!name || !req.file){
            return res.status(401).json({message : 'Name and Image are required', success : false})
        }

        // user already exist
        const alreadyExist = await Category.findOne({name});
        if(alreadyExist){
            return res.status(401).json({message : 'category already exist', success : false})
        }

        const result = await cloudinary.uploader.upload(req.file.path);
        const newCategory = await Category.create({
            name,
            image : result.secure_url
        })

        return res.status(201).json({message : 'Category added', success : true, category : newCategory})
    } catch (error) {
        console.log(error)
        return res.status(501).json({message : 'Internal server error', success : false})
    }
}


// allCategory get


const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });

    return res.status(200).json({ success: true, categories });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
      success: false
    });
  }
};



// updateCategories

const updateCategories = async(req,res) => {
    try {
        const {id} = req.params;
        const {name} = req.body;

        const category = await Category.findById(id)
        if(!category){
            return res.status(401).json({message : 'Category not found', success : false})
        }

        if(req.file){
          const result = await cloudinary.uploader.upload(req.file.path);
          category.image = result.secure_url;
        }

        if(name){
            category.name = name;
        } 
        await category.save()
        return res.status(200).json({message : 'category updated', success : true, category})

    } catch (error) {
        console.log(error)
       return res.status(501).json({message : 'Internal server error', success : false})
    }
}

const deleteCategories = async(req,res) => {
    try{
        const {id} = req.params;
        const category = await Category.findByIdAndDelete(id);
        if(!category){
            return res.status(401).json({message : 'Category not found'})
        }
        return res.status(200).json({message : 'delete successfully', success: true})
    }catch(error){
        console.log(error)
        return res.status(501).json({message : 'Internal server error', success : false})
    }
}

module.exports = {addCategory, getAllCategories, updateCategories, deleteCategories}
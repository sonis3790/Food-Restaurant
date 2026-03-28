const Menu = require('../models/menuModel');
const cloudinary = require('../config/cloudinary');

//  add menu items
const addMenuItem = async(req,res) => {
    try{
        const {name,description,price,category} = req.body;
        if(!name || !price || !description || !category || !req.file){
            return res.status(401).json({message : "All fields are required", success : false})
        }

        console.log("FILE:", req.file);
console.log("PATH:", req.file?.path);
        const result = await cloudinary.uploader.upload(req.file.path);

        const newMenuItem = await Menu.create({
            name,
            price,
            description,
            category,
            image : result.secure_url
        })
        
        return res.status(201).json({message : 'add menu successful', success : true, newMenuItem})

    }catch(error){
        console.log(error)
        return res.status(501).json({message : 'internal server error', success : false})
    }
}

// get menu items

const getAllMenuItem = async(req,res) => {
    try{
        const menuItems = await Menu.find().populate("category", "name").sort({createdAt : -1})
        return res.status(200).json({ success: true, menuItems });

    }catch(error){
        console.log(error)
        return res.status(501).json({message : 'internal server error', success : false})
    }
}

// update menu items
 
const updatemenuItems = async(req,res) => {
    try{

        const {id} = req.params;
        const {name, description, price, category, isAvailable} = req.body;
        const menuItem = await Menu.findById(id);
        if(!menuItem){
            return res.status(400).json({message : 'Menu item not found', success : false})
        }

        if(req.file){
                  const result = await cloudinary.uploader.upload(req.file.path);
                  category.image = result.secure_url;
        }

        if(name) menuItem.name = name;
        if(description) menuItem.description = description;
        if(price) menuItem.price = price;
        if(category) menuItem.category = category;
        if(isAvailable !== undefined) menuItem.isAvailable = isAvailable;

        await menuItem.save();
        return res.status(200).json({message : 'Menu item updated', success : true})
    }catch(error){
        console.log(error)
        return res.status(501).json({message : 'Internal server error'})
    }
}

// delete menu items

const deletemenuItems = async(req,res) => {
    try{
        const {id} = req.params;
        const menuItem = await Menu.findByIdAndDelete(id);
        if(!menuItem){
            return res.status(401).json({message : 'menuItem not found'});
        }
        return res.status(200).json({message : 'delete successfully', success: true})
    }catch(error){
        console.log(error)
        return res.status(501).json({message : 'Internal server error', success : false})
    }
}


module.exports = {addMenuItem, getAllMenuItem, updatemenuItems, deletemenuItems}
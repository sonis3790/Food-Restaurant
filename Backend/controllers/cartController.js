const Cart = require('../models/cartModel')
const Menu = require('../models/menuModel')

// const addCart = async(req,res) => {
//     try{
//         const {menuItemId, quantity} = req.body;
//         const {id} = req.user;

//         const menuItem = await Menu.findById(menuItemId);
//         if(!menuItem){
//             return res.status(401).json({message :'menu item is not found'})
//         }
    // console.log(menuItem)
//         let cart = await Cart.findOne({user : id});
//         if(!cart){
//             cart = new Cart({user : id, items : []})
//         }

//         const existingItem = await cart.items.find((item) => item.menuItem.toString() === undefined)
//         if(existingItem) {
//             existingItem.quantity += quantity ;

//         }else{
//             cart.items.push({menuItem : menuItemId, quantity})
//         }
        
//         await cart.save();
//         return res.status(200).json({message : 'item added to cart'})

//     }catch(error){
//         console.log(error)
//         return res.status(501).json({message : 'internal server error', success : false})
//     }
// }

 const addCart = async (req, res) => {
  try {
    const { menuItemId, quantity } = req.body;
    const { id } = req.user;

    const menuItem = await Menu.findById(menuItemId);
    if (!menuItem) {
      return res.status(400).json({ message: "menu item is not found" });
    }

    let cart = await Cart.findOne({ user: id });
    if (!cart) {
      cart = new Cart({ user: id, items: [] }); 
    }

    const existingItem = cart.items.find(
      (item) => item.menuItem.toString() === menuItemId
    );

    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      cart.items.push({ menuItem: menuItemId, quantity: Number(quantity) });
    }

    await cart.save();

    return res.status(200).json({ message: "item added to cart", success: true });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "internal server error",
      success: false,
    });
  }
};

// get

const getCart = async(req,res) => {
    try{
        const {id} = req.user;
        const cart = await Cart.findOne({user : id}).populate('items.menuItem')
        // console.log("cart",cart);
        
        if(!cart){
            return res.status(401).json({message :'cart item is not found'})
        }

        return res.status(200).json({message : 'cart item is blinking', cart, success : true})
    }catch(error){
        console.log(error)
        return res.status(501).json({message : 'internal server error', success : false})
    }
}


const removeCarts = async(req,res) => {
    try{
        const {id} = req.user;
        const {menuItem} = req.body;
        const cart = await Cart.findOne({user : id})
        if(!cart){
            return res.status(401).json({message :'cart not found'})
        }
        cart.items = cart.items.filter((item) => item.menuItem.toString() !== menuItemId) 
        await cart.save()
        return res.status(200).json({message : 'item removed from cart', success : true})
    }catch(error){
        console.log(error)
        return res.status(501).json({message : 'internal server error', success : false})
    }
}

module.exports = {addCart,getCart,removeCarts}
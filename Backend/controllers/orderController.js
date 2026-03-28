// const Order = require('../models/orderModel');
// const Cart = require('../models/cartModel')

// const placeOrder= async(req,res) => {
//     try{
//         const {id} = req.user;
//         const {address} = req.body;
//         if(!address){
//             return res.status(400).json({message : 'delivery address is required',success : false})
//         }

//         const cart = await Cart.findOne({user : id}).populate('items.menuItem')
//         if(!cart || cart.items.length === 0){
//             return res.status(400).json({message : 'your cart is empty'})
//         }

//         const totalAmount = cart.items.reduce((sum, item) => sum+item.menuItem.price * item.quantity, 0)
//         const newOrder = await Order.create({
//             user : id,
//             item : cart.items.map((i) => {
//                 menuItem : i.menuItem._id,
//                 quantity : i.quantity
//             })
//         })

//         cart.items = []
//         await cart.save()

//         return res.status(200).json({message : 'order placed successfully', success : true})

//     }catch(error){
//         console.log(error)
//         return res.status(501).json({message : 'internal server error', success : false})
//     }
// }

// module.exports = placeOrder;

const Order = require('../models/orderModel');
const Cart = require('../models/cartModel');

const placeOrder = async (req, res) => {
  try {
    const { id } = req.user;
    const { address, paymentMethod } = req.body;

    if (!address) {
      return res.status(400).json({ message: 'delivery address is required', success: false });
    }

    const cart = await Cart.findOne({ user: id }).populate('items.menuItem');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'your cart is empty' });
    }

    const totalAmount = cart.items.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );

    const newOrder = await Order.create({
      user: id,

      items: cart.items.map(i => ({
        menuItem: i.menuItem._id,
        quantity: i.quantity,
        price: i.menuItem.price
      })),
      totalAmount,
      address,
      paymentMethod
    });

    cart.items = [];
    await cart.save();

    return res.status(200).json({
      message: 'order placed successfully',
      success: true,
      order: newOrder
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: 'internal server error', success: false });
  }
};


const getUserOrders = async(req,res) => {
    try{    
        const {id} = req.user;
        const orders = await Order.find({user : id}).sort({createdAt : -1});
        res.status(200).json({message : 'order show succesully', success : true, orders})
    }catch(error){
        console.log(error)
        return res.status(501).json({message : 'internal server error', success : false})
    }
}

const getAllOrders = async(req,res) => {
    try{
        const order = await Order.find().populate('user').sort({createdAt : -1})
        // console.log(order)
        return res.status(200).json({message : 'all orders', success: true, orders: order})
    }catch(error){
        console.log(error)
        return res.status(501).json({message : 'internal server error', success : false})
    }
}

const updateOrders = async(req,res) => {
    try{
        const {orderId} = req.params;
        const {status} = req.body;
        const order = await Order.findById(orderId);
        if(!order){
            return res.status(404).json({message : 'Order not found'})
        }

        order.status = status;
        await order.save()
        return res.status(200).json({message : 'update orders successful', success: true})
    }catch(error){
        console.log(error)
        return res.status(501).json({message : 'internal server error', success : false})
    }
}

module.exports = {placeOrder, getUserOrders, getAllOrders,updateOrders}         
import WishList from "../models/wishList.model.js";
import Product from "../models/product.model.js";
import CustomError from "../middlewares/error_handler.middleware.js";
import { asyncHandler } from "../utils/asynchandler.utils.js";

//creating wishlist
export const create = asyncHandler(async(req ,res)=>{
    const {product_id} = req.body;
    const {_id:user} = req.user;

    let wishlist = null;
    let new_wishlist = null;
    const product = await Product.findById(product_id);

  if (!product) {
    throw new CustomError("Product not found", 404);
  }
  // check if wishlist already exists

  wishlist = await WishList.findOne({ user, product: product_id });

  if (wishlist) {
    await wishlist.deleteOne();
  } else {
    new_wishlist = await WishList.create({ user, product: product._id });
  }

  res.status(201).json({
    message: `${product.name} ${wishlist ? 'removed from wishlist' : 'Added to wishlist'}`,
    data: new_wishlist ,
    status: "success",
  });
})

// get all wishlist items for logged in user
export const getAll = asyncHandler(async (req, res) => {
  const { _id: user } = req.user;

  const wishlist = await WishList.find({ user }).populate('product');

  res.status(200).json({
    message: "Wishlist fetched",
    status: "success",
    data: wishlist,
  });
})

//clear all
export const clear  = asyncHandler(async(req,res)=>{
  const user = req.user._id
  const deleted = await WishList.deleteMany({user})

  if(!deleted){
    throw new CustomError('Error clearing list',500)
  }
  res.status(200).json({
    message:'Wishlist deleted',
    data:null,
    status: success
  })
})
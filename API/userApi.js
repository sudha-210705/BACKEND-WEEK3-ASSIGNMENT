import exp from "express";
import { hash } from "bcryptjs";
import { UserModel } from '../models/usermodel.js';
import { ProductModel } from '../models/productmodel.js'
import { Types } from "mongoose";
export const userRoute = exp.Router();
//Create User
userRoute.post("/users", async (req, res) => {
  //get user from req
  let newUser = req.body;
    //run validator
  await new UserModel(newUser).validate();

  //hash password
  let hashedPassword = await hash(newUser.password, 10);
  //replace plain password with hashed password
  newUser.password = hashedPassword;
  //create new user document
  let newUserDocument = new UserModel(newUser);
  //save
  await newUserDocument.save({validateBeforeSave:false});
  //res
  res.status(201).json({ message: "User created" });
});

// //Add product to user's cart
 userRoute.put("/user-cart/user-id/:uid/product-id/:pid", async (req, res) => {
//   //read uid and pid from url parameters
  let { uid, pid } = req.params; //{ uid:"" , pid:""}
//   //check user
  let user = await UserModel.findById(uid);
  if (!user) {
    return res.status(401).json({ message: "User not found" });
   }
//   //check product
   let product = await ProductModel.findById(pid);
   console.log("product", product);
  if (!product) {
    return res.status(401).json({ message: "Product not found" });
  }
//   //perform update
  let modifiedUser = await UserModel.findByIdAndUpdate(
    uid,
    { $push: { cart: { product: pid } } },
     { new: true },
   ).populate("cart.product");
   //res
   res.status(200).json({ message: "Product added to cart", payload: modifiedUser });
 });

//Read user by id
userRoute.get("/users/:uid", async (req, res) => {
  let { uid } = req.params;

  //find user
  let userObj = await UserModel.findById(uid).populate("cart.product", "productName price");
  //res
  res.status(200).json({ message: "user", payload: userObj });
});

//cart1={product:{}}   ====> cart1.product

// cart2= [ {product:""},{prodduct:""}]  ===>cart2.product


userRoute.put(
  "/user-cart/user-id/:uid/product-id/:pid",
  async (req, res, next) => {
    try {
      const { uid, pid } = req.params;

      const user = await UserModel.findById(uid);
      if (!user)
        return res.status(404).json({ message: "User not found" });

      const product = await ProductModel.findById(pid);
      if (!product)
        return res.status(404).json({ message: "Product not found" });

      const cartItem = user.cart.find(
        item => item.product.toString() === pid
      );

      let updatedUser;

      if (cartItem) {
        updatedUser = await UserModel.findOneAndUpdate(
          { _id: uid, "cart.product": pid },
          { $inc: { "cart.$.quantity": 1 } },
          { new: true }
        ).populate("cart.product");
      } else {
        updatedUser = await UserModel.findByIdAndUpdate(
          uid,
          { $push: { cart: { product: pid, quantity: 1 } } },
          { new: true }
        ).populate("cart.product");
      }

      res.status(200).json({
        message: "Cart updated",
        payload: updatedUser.cart
      });
    } catch (err) {
      next(err);
    }
  }
);
// });

















  // if(productId==prod._id) {
  //   console.log("euqal")
  // }
  // else {
  //   console.log("not euqal")
  // }
// if(prod._id.equals(productId)){
//   console.log("eq")

// }
// else {
//   console.l
//   ("not eq")
// };
























//     let cartItem=await UserModel.findByIdAndUpdate(user)
//     if(!cartItem) {
//          cartItem.Quantity+=1
//     }
//     cartItem.Quantity=cartItem.Quantity+1

//     res.status(200).json({message:"product quantity is:",payload:cartItem})

// })






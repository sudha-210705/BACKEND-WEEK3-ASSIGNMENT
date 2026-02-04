



import exp from 'express'
import { ProductModel } from '../models/productmodel.js'

export const productRoute=exp.Router()

//route to create new product
productRoute.post('/products',async(req,res)=>{
    //get product from req
    let productObj=req.body
    //create product Document
    let productDocument=new ProductModel(productObj)
     await productDocument.save()
     //send res
     res.status(201).json({message:"Product Created"})
})


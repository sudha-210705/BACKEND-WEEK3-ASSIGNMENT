import {Schema,model} from 'mongoose'

//product schema
const productSchema=new Schema({
   productName:{
 type:String,
 required:[true,"name is compulsary"]
   },
   price:{
    type:Number,
    required:[true,"price required"]
   },
   brand:{
    type:String,
    require:[true,"brand is required"]
   },
   
},{
    strict:"throw",
    timestamps:true,
    versionKey:false
})

export const ProductModel=model("product",productSchema) //creates products collection
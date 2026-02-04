import { Schema, model } from "mongoose";

const userSchema = new Schema({
  username: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  cart: [
    {
      product: {
        type: Schema.Types.ObjectId,
        ref: "product",
        required: true
      },
      quantity: {
        type: Number,
        default: 1
      }
    }
  ]
});

export const UserModel = model("user", userSchema);

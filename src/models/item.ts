import mongoose from "mongoose";
import { type } from "node:os";
import { number } from "zod";
const itemS=new mongoose.Schema(

{

    name:{type:String ,required:true},
    quantity:{type:Number,required:true}
}//أنا بحدد شكل البيانات اللي الـ Item هيتخزن بيه في MongoDB.

) 
const Item=mongoose.model('Item',itemS)//اعمل Model اسمه Item باستخدام الـ Schema اللي اسمه itemS.
//الـ Model هو اللي هتستخدمه بعد كده في التعامل مع MongoDB.

//Mongoose هي المكتبة، Schema بيحدد شكل البيانات، Model هو اللي أستخدمه في الكود للتعامل مع البيانات الموجودة في MongoDB.
//فبتعمل Model لكل نوع بيانات:
/*

const User = mongoose.model("User", userSchema);

const Product = mongoose.model("Product", productSchema);

const Item = mongoose.model("Item", itemSchema);

*/
//الي جاي خاص بال Auth
const userschema=new mongoose.Schema({
email:{type:String ,required:true,unique:true},
password:{type:String,required:true,unique:true},
role:{

    type:String,
    enum:["admin","user"],
    default:"user"

}
},{timestamps:true}//علشان لو فيه عمليه جديه تجيلي بالتاريخ والوقت بتاعها
);
const User=mongoose.model("User",userschema)

export default User
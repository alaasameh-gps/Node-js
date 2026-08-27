"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const itemS = new mongoose_1.default.Schema({
    name: { type: String, required: true },
    quantity: { type: Number, required: true }
} //أنا بحدد شكل البيانات اللي الـ Item هيتخزن بيه في MongoDB.
);
const Item = mongoose_1.default.model('Item', itemS); //اعمل Model اسمه Item باستخدام الـ Schema اللي اسمه itemS.
//الـ Model هو اللي هتستخدمه بعد كده في التعامل مع MongoDB.
//Mongoose هي المكتبة، Schema بيحدد شكل البيانات، Model هو اللي أستخدمه في الكود للتعامل مع البيانات الموجودة في MongoDB.
//فبتعمل Model لكل نوع بيانات:
/*

const User = mongoose.model("User", userSchema);

const Product = mongoose.model("Product", productSchema);

const Item = mongoose.model("Item", itemSchema);

*/
exports.default = Item;

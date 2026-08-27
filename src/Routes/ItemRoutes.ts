import express from "express";
import Item from "../models/item"
import { promises } from "node:dns";
import validate from "../middlewares/validate";
import { creatItemValidator } from "../validators/itemValidator";



const Router=express.Router()

//creat new item
Router.post("/",validate(creatItemValidator ) ,async (req, res) => {
    // POST → بنستخدمه لإضافة بيانات جديدة
    // "/" → الـ route/path اللي هيستقبل الطلب
    // async → لأننا هنتعامل مع عملية غير متزامنة زي الحفظ في MongoDB
    // req → الطلب اللي جاي من العميل
    // res → الرد اللي السيرفر هيرجعه للعميل

    const { name, quantity} = req.body;
    // بنجيب name و quantitiy من البيانات اللي العميل بعتها في الـ request body

    const item = new Item({
    name,
    quantity
});
    // بنعمل Document جديد باستخدام الـ Item Model اللي عملناه بـ Mongoose

    await item.save();
    // بنحفظ الـ Document الجديد في MongoDB
    // await → استنى لحد ما عملية الحفظ تخلص

    res.status(201).json(item);
    // بنرجع Response للعميل
    // 201 → معناها Created، يعني تم إنشاء البيانات بنجاح
    // json(item) → بنرجع الـ item للعميل بصيغة JSON
});
/*Router.get("/:id",async(req,res)=>{

const items=await Item.find();

res.json(items)
})*/
Router.get("/:id",async(req,res):Promise<any>=>{
    const item= await Item.findById(req.params.id);
    if(!item) return res.status(404).json({message:"item not fond"})
    res.json(item)
})
//لو عاوزين نجيب item واحد بس بال id
//علشان نعمل update
Router.put("/:id",async(req,res):Promise<any>=>{
    const item= await Item.findByIdAndUpdate(req.params.id,req.body,{new:true});
    if(!item) return res.status(404).json({message:"item not fond"})
    res.json(item)
})
Router.delete("/:id",async(req,res):Promise<any>=>{
    const item= await Item.findByIdAndDelete(req.params.id);
    if(!item) return res.status(404).json({message:"item not fond"})
    res.json(item)
})
export default Router
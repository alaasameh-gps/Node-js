"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const item_1 = __importDefault(require("../models/item"));
const validate_1 = __importDefault(require("../middlewares/validate"));
const itemValidator_1 = require("../validators/itemValidator");
const Router = express_1.default.Router();
//creat new item
Router.post("/", (0, validate_1.default)(itemValidator_1.creatItemValidator), (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // POST → بنستخدمه لإضافة بيانات جديدة
    // "/" → الـ route/path اللي هيستقبل الطلب
    // async → لأننا هنتعامل مع عملية غير متزامنة زي الحفظ في MongoDB
    // req → الطلب اللي جاي من العميل
    // res → الرد اللي السيرفر هيرجعه للعميل
    const { name, quantity } = req.body;
    // بنجيب name و quantitiy من البيانات اللي العميل بعتها في الـ request body
    const item = new item_1.default({
        name,
        quantity
    });
    // بنعمل Document جديد باستخدام الـ Item Model اللي عملناه بـ Mongoose
    yield item.save();
    // بنحفظ الـ Document الجديد في MongoDB
    // await → استنى لحد ما عملية الحفظ تخلص
    res.status(201).json(item);
    // بنرجع Response للعميل
    // 201 → معناها Created، يعني تم إنشاء البيانات بنجاح
    // json(item) → بنرجع الـ item للعميل بصيغة JSON
}));
/*Router.get("/:id",async(req,res)=>{

const items=await Item.find();

res.json(items)
})*/
Router.get("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const item = yield item_1.default.findById(req.params.id);
    if (!item)
        return res.status(404).json({ message: "item not fond" });
    res.json(item);
}));
//لو عاوزين نجيب item واحد بس بال id
//علشان نعمل update
Router.put("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const item = yield item_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item)
        return res.status(404).json({ message: "item not fond" });
    res.json(item);
}));
Router.delete("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const item = yield item_1.default.findByIdAndDelete(req.params.id);
    if (!item)
        return res.status(404).json({ message: "item not fond" });
    res.json(item);
}));
exports.default = Router;

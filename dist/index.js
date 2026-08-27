"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express")); //مكتبة Express هي مكتبة لتطوير تطبيقات الويب في Node.js، وتوفر واجهة سهلة لإنشاء خوادم الويب والتعامل مع الطلبات والاستجابات.
const db_1 = __importDefault(require("./config/db"));
const ItemRoutes_1 = __importDefault(require("./Routes/ItemRoutes"));
const errorHandler_1 = __importDefault(require("./middlewares/errorHandler"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 5000;
app.use(express_1.default.json()); //middleware
app.use('/api/items', ItemRoutes_1.default);
(0, db_1.default)(); /*معناها: اتصل بقاعدة البيانات MongoDB باستخدام الدالة connectDB اللي موجودة في ملف db.ts  */
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
}); /*معناها:c

يا Express، شغّل السيرفر على Port 5000، ولما يشتغل اطبع الرسالة داخل الـ console: "Server is running on http://localhost:5000"   */
//get//بتحصل على البيانات من السيرفر
app.get("/", (req, res) => {
    res.send("Hello, World!");
}); //res//السيرفر بيرد على العميل بالبيانات المطلوبة
//req//العميل بيبعت طلب للسيرفر عشان يحصل على البيانات المطلوبة
//"/"//بتحدد المسار اللي العميل بيبعت عليه الطلب
//post//بتبعت البيانات للسيرفر
//put//بتعدل البيانات الموجودة على السيرفر
//delete//بتحذف البيانات من السيرفر 
//endpoint//بتحدد المسار اللي العميل بيبعت عليه الطلب
//Route
//api/item post//انشاء حاجه جديده
//api/item get//عرض كل الحاجات
//api/item/:id get//عرض حاجه معينه
//api/item/:id put//تعديل حاجه معينه
//api/item/:id delete//حذف حاجه معينه   
//database//بتخزن البيانات على السيرفر
//sql//بتخزن البيانات على شكل جداول
//nosql//بتخزن البيانات على شكل مستندات
//OR/M//بتحول البيانات من شكل جداول الى شكل مستندات
//mongoose//بتحول البيانات من شكل جداول الى شكل مستندات  ده اللي بيتعامل مع قاعده البيانات
// ============================================================
// Test Error Route
// ============================================================
// app.get()
// بنستخدمها لإنشاء Route يستقبل HTTP GET Request.
//
// "/test-err"
// ده الـ Endpoint اللي هنستخدمه لاختبار الـ Error Handler.
//
// (req, res, next)
// دي Callback Function، وExpress بيمرر لها 3 أشياء:
//
// req  → الـ Request القادم من الـ Client
// res  → الـ Response الذي نرسله للـ Client
// next → Function تستخدم للانتقال إلى Middleware آخر
//        أو لإرسال Error إلى Error Handler.
app.get("/test-err", (req, res, next) => {
    // ==========================================================
    // إنشاء Error تجريبي
    // ==========================================================
    // new Error()
    // بنستخدمها لإنشاء Error Object جديد.
    //
    // النص الموجود داخل Error هو رسالة الخطأ.
    //
    // لذلك:
    //
    // err.message
    // ستكون قيمتها:
    // "this is a test error"
    const err = new Error("this is a test error");
    // ==========================================================
    // إرسال الـ Error إلى Error Handler
    // ==========================================================
    // next(err)
    // هنا بنقول لـ Express:
    //
    // "حصل Error، ابعته إلى Error Handling Middleware."
    //
    // Express هيأخذ err ويرسله إلى الـ Error Handler
    // الموجود في المشروع.
    //
    // مهم جدًا:
    //
    // next()
    // معناها: كمل للـ Middleware التالي بشكل طبيعي.
    //
    // next(err)
    // معناها: حصل Error، روح إلى Error Handler.
    next(err);
});
app.use(errorHandler_1.default);

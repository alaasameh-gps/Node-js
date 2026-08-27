//ء. الكود ده عبارة عن Error Handling Middleware في Express + TypeScript، ووظيفته إنه يمسك أي Error حصل في الـ API ويرجع Response منظم بدل ما السيرفر ينهار أو يرجع رسالة عشوائية.

// بنستورد الـ Types اللي محتاجينها من Express
import { Request, Response, NextFunction } from "express";



// ======================================================
// Error Handler Middleware
// ======================================================

// الـ errorHandler هو Middleware مخصص للتعامل مع الأخطاء
// اللي بتحصل أثناء تنفيذ الـ API والـ Routes.
//
// مهم جدًا:
// Error Middleware في Express لازم يكون عنده 4 Parameters:
//
// 1- error → الخطأ اللي حصل
// 2- req   → الـ Request القادم من الـ Client
// 3- res   → الـ Response اللي هنرجعه للـ Client
// 4- next  → للانتقال إلى Middleware آخر
//
// وجود الـ 4 Parameters هو اللي بيخلي Express يعرف
// إن الـ Middleware ده مخصص للتعامل مع الـ Errors.

const errorHandler = (
  error: any,          // الخطأ الذي حدث
  req: Request,        // بيانات الـ Request
  res: Response,       // الـ Response الذي سيرسله السيرفر
  next: NextFunction   // الانتقال إلى Middleware آخر
) => {


  // ======================================================
  // طباعة تفاصيل الخطأ في الـ Terminal
  // ======================================================

  // error.stack يعرض تفاصيل الخطأ كاملة
  // ومنها مكان حدوث الخطأ في الكود.
  //
  // مفيد جدًا أثناء الـ Debugging
  // لأننا نعرف الخطأ حصل فين بالضبط.

  console.error(error.stack);


  // ======================================================
  // إرسال Response للـ Client
  // ======================================================

  // status(500)
  // معناها أن السيرفر حصل فيه Internal Server Error.
  //
  // 500 = Internal Server Error
  //
  // وبعد status(500) بنستخدم json()
  // لإرسال البيانات للـ Client بصيغة JSON.

  res.status(500).json({

    // message هنا مجرد وصف عام للخطأ
    message: "error",

    // error.message تحتوي على رسالة الخطأ الحقيقية
    // الموجودة داخل الـ Error Object.
    //
    // مثال:
    // لو الخطأ كان:
    // new Error("Item not found")
    //
    // هتكون:
    // error.message = "Item not found"

    error: error.message
  });


  // ملاحظة:
  // هنا لا نحتاج إلى next()
  // لأننا بالفعل قمنا بإرسال Response للـ Client.
};


// ======================================================
// Export
// ======================================================

// بنعمل Export للـ errorHandler
// عشان نقدر نستخدمه في index.ts أو app.ts
//
// مثال:
// import errorHandler from "./middlewares/errorHandler";

export default errorHandler;
/*تستخدم الـ Middleware لما يكون عندك كود عايز يتنفذ قبل ما الطلب يوصل للـ Controller، وغالبًا يكون كود مش خاص بعملية واحدة فقط.

فكر فيها كأنها بوابة تفتيش قبل الوصول للكود الأساسي*/
import { Request, Response, NextFunction , RequestHandler} from "express";
import jwt from "jsonwebtoken";

// ======================================================
// الفكرة العامة:
//
// verifyToken هو Middleware وظيفته التأكد أن المستخدم
// عنده JWT Token صحيح قبل السماح له بالدخول إلى Route محمي.
//
// مسار الـ Request:
//
// Request
//    ↓
// verifyToken
//    ↓
// هل يوجد Token؟
//    ↓
// هل الـ Token صحيح؟
//    ↓
// نعم → req.user = decoded → next() → Controller
// لا  → Error Response
// ======================================================


export const verifyToken :RequestHandler= (
  req: Request,        // الـ Request القادم من المستخدم
  res: Response,       // الـ Response الذي سنرسله للمستخدم
  next: NextFunction   // دالة تسمح للطلب بالانتقال للخطوة التالية
) => {

  // ======================================================
  // 1) الحصول على Authorization Header
  //
  // المستخدم المفروض يرسل الـ Token بهذا الشكل:
  //
  // Authorization: Bearer eyJhbGciOiJIUzI1Ni...
  //
  // req.headers.authorization
  // هي التي تحتوي على قيمة الـ Authorization Header
  // ======================================================

  const authHeader = req.headers.authorization;


  // ======================================================
  // 2) التأكد أن الـ Authorization Header موجود
  //    وأنه يبدأ بكلمة Bearer
  //
  // لو المستخدم لم يرسل Token
  // أو أرسل Header بطريقة غير صحيحة
  // نرجع له 401 Unauthorized
  // ======================================================

  if (!authHeader || !authHeader.startsWith("Bearer ")) {

    return res.status(401).json({
      message: "Unauthorized"
    });
  }


  // ======================================================
  // 3) استخراج الـ Token فقط
  //
  // authHeader تكون مثلاً:
  //
  // "Bearer abc123"
  //
  // عندما نستخدم split(" "):
  //
  // "Bearer abc123".split(" ")
  //
  // تصبح:
  //
  // ["Bearer", "abc123"]
  //
  // [0] = Bearer
  // [1] = الـ Token
  //
  // لذلك نستخدم [1]
  // ======================================================

  const token = authHeader.split(" ")[1];


  // ======================================================
  // 4) محاولة التحقق من صحة الـ Token
  //
  // jwt.verify() تتأكد أن:
  //
  // - الـ Token صحيح
  // - لم يتم التلاعب به
  // - تم توقيعه باستخدام نفس JWT_SECRET
  // - ولم تنتهِ صلاحيته إذا كان فيه expiration
  //
  // process.env.JWT_SECRET
  // هو الـ Secret الموجود في ملف .env
  // ======================================================

  try {

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    );


    // ======================================================
    // 5) تخزين البيانات الموجودة داخل الـ Token
    //    في req.user
    //
    // decoded يحتوي على البيانات التي كانت داخل JWT
    //
    // مثلاً لو عملنا Token يحتوي على:
    //
    // {
    //   userId: "123",
    //   email: "test@gmail.com"
    // }
    //
    // بعد jwt.verify()
    // decoded سيحتوي على هذه البيانات.
    //
    // بنحطها في req.user عشان نقدر نستخدمها
    // بعد كده داخل الـ Controller.
    // ======================================================

    (req as any).user = decoded;


    // ======================================================
    // 6) السماح للـ Request أن يكمل
    //
    // next() معناها:
    //
    // "الـ Token صحيح، كمل للـ Middleware أو Controller التالي"
    // ======================================================

    next();

  } catch (error) {

    // ======================================================
    // 7) لو حصل Error أثناء التحقق من الـ Token
    //
    // ممكن يكون السبب:
    //
    // - Token غير صحيح
    // - Token تم التلاعب به
    // - Token منتهي الصلاحية
    // - JWT_SECRET مختلف
    //
    // لذلك نمنع المستخدم من الوصول.
    // ======================================================

    console.error("Token verification error:", error);

    return res.status(403).json({
      message: "Forbidden"
    });
  }
};

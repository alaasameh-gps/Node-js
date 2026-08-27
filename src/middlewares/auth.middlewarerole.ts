import { Request, Response, NextFunction } from "express";

// بنضيف user للـ Request
// علشان الـ authentication middleware بيحط بيانات المستخدم هنا
interface AuthRequest extends Request {
    user?: any;
}

// checkRole تستقبل الـ Roles المسموح لها بالدخول
// مثال: checkRole(["admin"])
export const checkRole = (roles: string[]) => {

    // بترجع Middleware
    return (
        req: AuthRequest,
        res: Response,
        next: NextFunction
    ): void => {

        // بنشوف هل Role المستخدم موجودة
        // ضمن الـ Roles المسموح بها
        if (!roles.includes(req.user?.role)) {

            // لو مش مسموح → نرجع 403 Forbidden
            res.status(403).json({
                message: "Forbidden"
            });

            // نوقف تنفيذ الـ Middleware
            // علشان الطلب مايروحش للـ Controller
            return;
        }

        // لو المستخدم مسموح له
        // نكمل للـ Middleware أو الـ Controller اللي بعده
        next();
    };
};
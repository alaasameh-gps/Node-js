"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.creatItemValidator = void 0;
const zod_1 = require("zod");
exports.creatItemValidator = zod_1.z.object({
    name: zod_1.z.string().min(1, "name is required"),
    quantity: zod_1.z.number().min(1, "number >0 ")
});

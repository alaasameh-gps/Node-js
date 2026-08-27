import{z}from"zod"
export const creatItemValidator=z.object({
name:z.string().min(1,"name is required"),
quantity:z.number().min(1,"number >0 ")
});
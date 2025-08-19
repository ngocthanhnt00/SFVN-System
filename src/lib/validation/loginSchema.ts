import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email({ message: "Email không hợp lệ" }).min(1, "Email không được để trống"),
  password: z.string().min(6, "Password phải có ít nhất 6 ký tự"),
});
export type LoginInput = z.infer<typeof loginSchema>;

import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(1, "Tên là bắt buộc"),
  email: z.string().email("Email không hợp lệ"),
  phone: z.string().min(10, "SDT phải có ít nhất 10 số").max(10, "SDT phải có ít nhất 10 số"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
});

export type RegisterInput = z.infer<typeof registerSchema>;

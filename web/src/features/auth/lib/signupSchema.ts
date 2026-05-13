import { noUrlCheck, StringNoHTMLNonEmpty } from "@langfuse/shared";
import * as z from "zod";

export const passwordSchema = z
  .string()
  .min(8, { message: "密码至少需要 8 个字符。" })
  .regex(/[A-Za-z]/, {
    message:
      "请选择更安全的密码，需同时包含字母、数字和特殊字符。",
  })
  .regex(/[0-9]/, {
    message:
      "请选择更安全的密码，需同时包含字母、数字和特殊字符。",
  })
  .regex(/[^A-Za-z0-9]/, {
    message:
      "请选择更安全的密码，需同时包含字母、数字和特殊字符。",
  });

export const nameSchema = StringNoHTMLNonEmpty.max(
  100,
  "姓名最多 100 个字符",
)
  .transform((value) => value.normalize("NFC").replace(/[\u2018\u2019]/g, "'"))
  .refine((value) => noUrlCheck(value), {
    message: "输入内容不应包含 URL",
  })
  .refine((value) => /^\p{L}[\p{L}\p{M}\p{N}\s.'\-]*$/u.test(value), {
    message:
      "姓名须以字母开头，且只能包含字母、数字、空格、连字符、撇号与句号",
  });

export const signupSchema = z.object({
  name: nameSchema,
  email: z.email({ message: "邮箱格式无效" }),
  password: passwordSchema,
  referralSource: z.string().optional(),
});

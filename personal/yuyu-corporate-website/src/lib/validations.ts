import { z } from "zod"

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(1, "お名前を入力してください")
    .min(2, "お名前は2文字以上で入力してください"),
  
  company: z
    .string()
    .min(1, "会社名を入力してください"),
  
  email: z
    .string()
    .min(1, "メールアドレスを入力してください")
    .email("有効なメールアドレスを入力してください"),
  
  phone: z
    .string()
    .min(1, "電話番号を入力してください")
    .regex(/^[0-9\-\+\(\)\s]+$/, "有効な電話番号を入力してください"),
  
  companySize: z
    .string()
    .optional(),
  
  industry: z
    .string()
    .optional(),
  
  message: z
    .string()
    .min(1, "お問い合わせ内容を入力してください")
    .min(10, "お問い合わせ内容は10文字以上で入力してください"),
  
  challenges: z
    .string()
    .optional(),
  
  privacyConsent: z
    .boolean()
    .refine(val => val === true, "プライバシーポリシーに同意してください")
})

export type ContactFormData = z.infer<typeof contactFormSchema>

export const companySizeOptions = [
  { value: "1-10", label: "1-10名" },
  { value: "11-50", label: "11-50名" },
  { value: "51-100", label: "51-100名" },
  { value: "101-500", label: "101-500名" },
  { value: "500+", label: "500名以上" }
]

export const industryOptions = [
  { value: "tech", label: "IT・技術" },
  { value: "ecommerce", label: "EC・小売" },
  { value: "finance", label: "金融・保険" },
  { value: "healthcare", label: "医療・ヘルスケア" },
  { value: "education", label: "教育・EdTech" },
  { value: "manufacturing", label: "製造業" },
  { value: "consulting", label: "コンサルティング" },
  { value: "media", label: "メディア・広告" },
  { value: "real-estate", label: "不動産" },
  { value: "food", label: "飲食・フード" },
  { value: "other", label: "その他" }
]
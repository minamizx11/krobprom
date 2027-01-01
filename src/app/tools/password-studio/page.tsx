import { createToolMetadata } from "@/lib/toolMetadata";
import { PasswordStudioClient } from "./PasswordStudioClient";

export const metadata = createToolMetadata("password-studio", {
  title: "สร้างรหัสผ่านปลอดภัย (Web Crypto API & วัดค่า Entropy)",
  description:
    "สุ่มรหัสผ่านความปลอดภัยสูงด้วย Web Crypto API (ไม่มี Modulo Bias) ความยาว 8–64 ตัว ตัดอักขระคล้ายกัน พร้อมวัดค่า Entropy (bits) ในเบราว์เซอร์ 100%",
});

export default function PasswordStudioPage() {
  return <PasswordStudioClient />;
}

import { createToolMetadata } from "@/lib/toolMetadata";
import { YamaneSampleSizeClient } from "./YamaneSampleSizeClient";

export const metadata = createToolMetadata("yamane-sample-size", {
  title: "คำนวณขนาดกลุ่มตัวอย่างวิจัย (Taro Yamane & Cochran)",
  description:
    "คำนวณขนาดกลุ่มตัวอย่างงานวิจัยทั้งสูตร Taro Yamane (ทราบประชากร) และ Cochran (ไม่ทราบประชากร) พร้อมปรับเผื่ออัตราตอบกลับ %",
});

export default function YamaneSampleSizePage() {
  return <YamaneSampleSizeClient />;
}

import { createToolMetadata } from "@/lib/toolMetadata";
import { CsvJsonConverterClient } from "./CsvJsonConverterClient";

export const metadata = createToolMetadata("csv-json-converter", {
  title: "แปลงไฟล์ CSV ↔ JSON ออนไลน์ (RFC 4180)",
  description:
    "แปลงข้อมูล CSV เป็น JSON และ JSON เป็น CSV รองรับภาษาไทย เครื่องหมายคำพูดและคอมม่าในช่อง พร้อมอัปโหลดและดาวน์โหลดในเครื่อง 100%",
});

export default function CsvJsonConverterPage() {
  return <CsvJsonConverterClient />;
}

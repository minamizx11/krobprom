import { createToolMetadata } from "@/lib/toolMetadata";
import { BreakevenShopClient } from "./BreakevenShopClient";

export const metadata = createToolMetadata("breakeven-shop", {
  title: "คำนวณจุดคุ้มทุนร้านค้า / คาเฟ่ (Breakeven Point)",
  description:
    "คำนวณกำไรส่วนเกินต่อชิ้น (Contribution Margin) และจำนวนชิ้น/ยอดขายที่ต้องทำได้ต่อเดือนและต่อวันเพื่อให้ร้านคืนทุน",
});

export default function BreakevenShopPage() {
  return <BreakevenShopClient />;
}

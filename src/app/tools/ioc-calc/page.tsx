import { createToolMetadata } from "@/lib/toolMetadata";
import { IocCalcClient } from "./IocCalcClient";

export const metadata = createToolMetadata("ioc-calc");

export default function IocCalcPage() {
  return <IocCalcClient />;
}

import React from "react";
import {
  FileCheck2,
  ClipboardCheck,
  ShieldCheck,
  Building2,
  Zap,
  CalendarDays,
  SearchCheck,
  UserSquare2,
  FileDown,
  QrCode,
  PenTool,
  Files,
  FileSignature,
  ImageDown,
  MapPinOff,
  ScanQrCode,
  Calculator,
  Wallet,
  Home,
  Car,
  PiggyBank,
  Banknote,
  FileSpreadsheet,
  Percent,
  Store,
  Languages,
  Ruler,
  KeyRound,
  Fuel,
  FileBadge,
  Wind,
  Map,
  Clock,
  Luggage,
} from "lucide-react";
import type { ToolItem } from "@/data/tools";

const ICON_COMPONENTS: Record<
  ToolItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  FileCheck2,
  ClipboardCheck,
  ShieldCheck,
  Building2,
  Zap,
  CalendarDays,
  SearchCheck,
  UserSquare2,
  FileDown,
  QrCode,
  PenTool,
  Files,
  FileSignature,
  ImageDown,
  MapPinOff,
  ScanQrCode,
  Calculator,
  Wallet,
  Home,
  Car,
  PiggyBank,
  Banknote,
  FileSpreadsheet,
  Percent,
  Store,
  Languages,
  Ruler,
  KeyRound,
  Fuel,
  FileBadge,
  Wind,
  Map,
  Clock,
  Luggage,
};

interface ToolIconProps {
  name: ToolItem["iconName"];
  className?: string;
}

export function ToolIcon({ name, className }: ToolIconProps) {
  const Icon = ICON_COMPONENTS[name];
  return <Icon className={className} />;
}

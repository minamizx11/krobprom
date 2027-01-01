"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateIpv4Subnet } from "@/lib/studentWave15Calc";

const PRESETS = ["192.168.1.10/24", "10.0.0.1/16", "172.16.40.5/20", "192.168.10.65/26", "203.150.1.5/28"];

export function SubnetCidrCalcClient() {
  const [cidr, setCidr] = useState("192.168.1.10/24");
  const res = useMemo(() => calculateIpv4Subnet(cidr), [cidr]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณ IPv4 Subnet & CIDR (Network Calculator)"
      description="กรอกเลข IP/CIDR เพื่อหา Network Address, Broadcast, Subnet Mask, Wildcard Mask และช่วง IP ที่ใช้งานได้ทันที"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              IPv4 Address / CIDR Prefix (เช่น 192.168.1.10/24)
            </label>
            <input
              type="text"
              value={cidr}
              onChange={(e) => setCidr(e.target.value)}
              spellCheck={false}
              className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 font-mono text-xl font-bold text-[#1E293B]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setCidr(p)}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {!res.valid ? (
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 text-sm text-[#B45309]">
            {res.error}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase text-[#0F766E]">Usable Host Range</div>
                <div className="mt-1 font-mono text-xl font-extrabold text-[#1E293B]">
                  {res.firstUsable} — {res.lastUsable}
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${res.isPrivate ? "bg-[#0F766E] text-white" : "bg-[#D97706] text-white"}`}
              >
                {res.isPrivate ? "Private IP (RFC 1918)" : "Public IP"}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "Network Address", value: `${res.networkAddress}/${res.prefix}` },
                { label: "Broadcast Address", value: res.broadcastAddress },
                { label: "Subnet Mask", value: res.subnetMask },
                { label: "Wildcard Mask", value: res.wildcardMask },
                { label: "จำนวน IP ทั้งหมด", value: res.totalAddresses?.toLocaleString("th-TH") },
                { label: "จำนวน Usable Hosts", value: res.usableHosts?.toLocaleString("th-TH") },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div className="text-xs text-slate-500">{item.label}</div>
                  <div className="mt-1 font-mono text-base font-bold text-[#1E293B]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}

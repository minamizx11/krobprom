"use client";

import React, { useMemo, useState } from "react";
import {
  SearchCheck,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  ExternalLink,
  PhoneCall,
  AlertTriangle,
  FileWarning,
  RotateCcw,
} from "lucide-react";
import {
  IMPERSONATED_AGENCIES,
  OFFICIAL_VERIFICATION_LINKS,
  SCAM_RULES,
  URL_SHORTENER_HOSTS,
} from "@/data/scamRules";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const SAMPLE_SCAM_SMS =
  "แจ้งเตือนด่วน! บัญชีของคุณมีส่วนเกี่ยวข้องกับการฟอกเงินและบัญชีม้า จะถูกอายัดบัญชีภายใน 24 ชั่วโมง กรุณากดลิงก์ bit.ly/verify-now เพื่อยืนยันตัวตนด่วน และส่งรหัส OTP เพื่อตรวจสอบเส้นทางการเงิน ห้ามบอกใครเพราะเป็นความลับทางราชการ";

function validateThai13DigitChecksum(raw: string): {
  digitsOnly: string;
  status: "empty" | "incomplete" | "valid" | "invalid";
  expectedCheckDigit?: number;
  actualCheckDigit?: number;
} {
  const digitsOnly = raw.replace(/\D/g, "");
  if (digitsOnly.length === 0) {
    return { digitsOnly, status: "empty" };
  }
  if (digitsOnly.length !== 13) {
    return { digitsOnly, status: "incomplete" };
  }

  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += Number(digitsOnly[i]) * (13 - i);
  }
  const expectedCheckDigit = (11 - (sum % 11)) % 10;
  const actualCheckDigit = Number(digitsOnly[12]);

  return {
    digitsOnly,
    status: expectedCheckDigit === actualCheckDigit ? "valid" : "invalid",
    expectedCheckDigit,
    actualCheckDigit,
  };
}

function analyzeLinksInText(text: string): {
  officialGoThLinks: string[];
  suspiciousLinks: string[];
} {
  const urlRegex =
    /(?:https?:\/\/|www\.)[^\s<>"')]+|\b(?:bit\.ly|tinyurl\.com|shorturl\.at|rb\.gy|is\.gd|cutt\.ly|rebrand\.ly|t\.ly|line\.me)\/[^\s<>"')]+/gi;
  const rawMatches = text.match(urlRegex) ?? [];

  const officialGoThLinks: string[] = [];
  const suspiciousLinks: string[] = [];

  for (const raw of rawMatches) {
    const cleaned = raw.replace(/[.,;:!?]+$/, "");
    const withProtocol = /^https?:\/\//i.test(cleaned)
      ? cleaned
      : `https://${cleaned}`;

    try {
      const parsed = new URL(withProtocol);
      const host = parsed.hostname.toLowerCase();
      const isShortener = URL_SHORTENER_HOSTS.some(
        (shortHost) => host === shortHost || host.endsWith(`.${shortHost}`)
      );

      if (!isShortener && host.endsWith(".go.th") && host.length > 6) {
        officialGoThLinks.push(cleaned);
      } else {
        suspiciousLinks.push(cleaned);
      }
    } catch {
      suspiciousLinks.push(cleaned);
    }
  }

  return { officialGoThLinks, suspiciousLinks };
}

export function ScamCheckClient() {
  const { showToast } = useToast();

  // 1. Offline 13-digit Checksum
  const [idInput, setIdInput] = useState<string>("");
  const idCheck = useMemo(() => validateThai13DigitChecksum(idInput), [idInput]);

  // 2. Offline SMS/Chat Scanner
  const [messageText, setMessageText] = useState<string>("");

  const scanResult = useMemo(() => {
    const trimmed = messageText.trim();
    const normalized = trimmed.toLowerCase();
    if (!normalized) {
      return {
        matches: [],
        matchedAgencies: [] as string[],
        agencyImpersonationFlagged: false,
        officialGoThLinks: [] as string[],
        suspiciousLinks: [] as string[],
        score: 0,
        level: "idle" as const,
      };
    }

    const matches = SCAM_RULES.map((rule) => {
      const hitKeywords = rule.keywords.filter((kw) =>
        normalized.includes(kw.toLowerCase())
      );
      return { rule, hitKeywords };
    }).filter((m) => m.hitKeywords.length > 0);

    const { officialGoThLinks, suspiciousLinks } = analyzeLinksInText(trimmed);

    const matchedAgencies = IMPERSONATED_AGENCIES.filter((agency) =>
      normalized.includes(agency.toLowerCase())
    );

    const hasOtherRiskSignal = matches.length > 0 || suspiciousLinks.length > 0;
    const agencyImpersonationFlagged =
      matchedAgencies.length > 0 && hasOtherRiskSignal;

    const rawScore =
      matches.reduce((sum, m) => sum + m.rule.weight, 0) +
      (suspiciousLinks.length > 0 ? 15 : 0) +
      (agencyImpersonationFlagged ? 20 : 0);
    const score = Math.min(100, rawScore);

    const level =
      score >= 50
        ? ("high" as const)
        : score >= 20
          ? ("medium" as const)
          : ("low" as const);

    return {
      matches,
      matchedAgencies,
      agencyImpersonationFlagged,
      officialGoThLinks,
      suspiciousLinks,
      score,
      level,
    };
  }, [messageText]);

  const handleLoadSampleSms = () => {
    setMessageText(SAMPLE_SCAM_SMS);
    showToast("โหลดข้อความตัวอย่างมิจฉาชีพเพื่อทดสอบสแกนแล้ว", "info");
  };

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="ศูนย์รวมเช็กความน่าเชื่อถือก่อนโอนเงิน"
      description="ตรวจสูตร Checksum เลข 13 หลักแบบ Offline สแกนคำต้องสงสัยใน SMS หรือแชตหลอกโอนเงิน พร้อมลิงก์ตรงเช็กนิติบุคคล DBD และเลข อย. (ไม่มีระบบโพสต์ประจานบุคคลเพื่อคุ้มครองข้อมูลส่วนบุคคล)"
      disclaimer="เครื่องมือนี้ช่วยคัดกรองความเสี่ยงเบื้องต้นในเครื่องของคุณเท่านั้น การผ่านสูตรเลข 13 หลักไม่ได้ยืนยันว่าบุคคลนั้นมีตัวตนจริงหรือไม่ใช่มิจฉาชีพ โปรดตรวจสอบชื่อบัญชีและแหล่งที่มาก่อนโอนทุกครั้ง"
    >
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Tool A: 13-Digit Checksum Validator */}
          <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
                <SearchCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#1E293B]">
                  1. ตรวจสูตรเลข 13 หลัก (Offline)
                </h2>
                <p className="text-xs text-slate-500">
                  เช็กความถูกต้องตามสูตร Mod-11 (บัตรประชาชน / เลขทะเบียนนิติบุคคล)
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="id13-input"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                กรอกเลข 13 หลัก (มีหรือไม่มีขีดก็ได้)
              </label>
              <input
                id="id13-input"
                type="text"
                inputMode="numeric"
                maxLength={20}
                value={idInput}
                onChange={(e) => setIdInput(e.target.value)}
                placeholder="เช่น 0105560012345 หรือ 1-2345-67890-12-1"
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-mono font-semibold text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
              />
              <p className="mt-1 text-[11px] text-slate-400">
                กรอกแล้ว {idCheck.digitsOnly.length} / 13 หลัก • ไม่มีการบันทึกหรือส่งข้อมูลออกนอกเครื่อง
              </p>
            </div>

            {idCheck.status === "valid" && (
              <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-4 flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F766E] mt-0.5" />
                <div className="text-xs text-[#115E59] space-y-1">
                  <p className="font-bold text-sm">
                    รูปแบบเลข 13 หลักถูกต้องตามสูตร Checksum
                  </p>
                  <p className="leading-relaxed">
                    เลขหลักที่ 13 ({idCheck.actualCheckDigit}) ตรงกับค่าคำนวณทางคณิตศาสตร์
                    อย่างไรก็ตาม หากเป็นเลขทะเบียนบริษัท แนะนำนำไปค้นหาชื่อกิจการต่อที่ DBD DataWarehouse ด้านล่าง
                  </p>
                </div>
              </div>
            )}

            {idCheck.status === "invalid" && (
              <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 flex items-start gap-2.5">
                <XCircle className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" />
                <div className="text-xs text-amber-950 space-y-1">
                  <p className="font-bold text-sm">
                    เลข 13 หลักไม่ถูกต้องตามสูตร Checksum!
                  </p>
                  <p className="leading-relaxed">
                    เลขหลักสุดท้ายไม่ตรงตามสูตรมาตรฐาน อาจพิมพ์ผิดหรือเป็นเลขที่ถูกสร้าง/ปลอมแปลงขึ้นมา
                    ไม่ควรโอนเงินหากคู่กรณีส่งเลขที่ไม่ถูกต้องให้
                  </p>
                </div>
              </div>
            )}

            {idCheck.status === "incomplete" && (
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs text-slate-600">
                กรุณากรอกตัวเลขให้ครบ 13 หลักเพื่อตรวจสอบสูตร Checksum
              </div>
            )}
          </div>

          {/* Tool B: Offline SMS / Chat Red-Flag Scanner */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706]">
                  <FileWarning className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#1E293B]">
                    2. สแกนคำต้องสงสัยใน SMS / แชต (Offline)
                  </h2>
                  <p className="text-xs text-slate-500">
                    วางข้อความที่ได้รับเพื่อตรวจจับแพตเทิร์นที่มิจฉาชีพใช้บ่อย
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleLoadSampleSms}
                  className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1.5 text-xs font-semibold text-[#B45309] hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  ลองข้อความตัวอย่าง
                </button>
                {messageText && (
                  <button
                    type="button"
                    onClick={() => setMessageText("")}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    ล้าง
                  </button>
                )}
              </div>
            </div>

            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="วางข้อความ SMS, ข้อความไลน์ หรือแชตชวนลงทุน/แจ้งพัสดุ/อ้างเจ้าหน้าที่ ที่นี่..."
              aria-label="ข้อความที่ต้องการตรวจสอบ"
              className="w-full rounded-xl border border-[#CBD5E1] p-3.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
            />

            {scanResult.level !== "idle" && (
              <div className="space-y-3">
                <div
                  className={`rounded-xl border p-4 flex items-start gap-3 ${
                    scanResult.level === "high"
                      ? "border-[#FDE68A] bg-[#FFFBEB]"
                      : scanResult.level === "medium"
                        ? "border-[#FDE68A] bg-white"
                        : "border-[#99F6E4] bg-[#F0FDFA]"
                  }`}
                >
                  {scanResult.level === "low" ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F766E] mt-0.5" />
                  ) : (
                    <ShieldAlert className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#1E293B]">
                        {scanResult.level === "high"
                          ? "ระดับความเสี่ยงสูงมาก — เข้าข่ายข้อความมิจฉาชีพ!"
                          : scanResult.level === "medium"
                            ? "พบสัญญาณเตือนบางอย่าง — ควรตรวจสอบเพิ่มเติมก่อนเชื่อ"
                            : "ยังไม่พบคำต้องสงสัยหลักในฐานข้อมูล"}
                      </p>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          scanResult.level === "low"
                            ? "bg-[#0F766E] text-white"
                            : "bg-[#D97706] text-white"
                        }`}
                      >
                        คะแนนเสี่ยง {scanResult.score}/100
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      {scanResult.level === "low"
                        ? "แม้ไม่พบคำต้องสงสัยหลัก แต่ห้ามกดลิงก์แปลกปลอมและห้ามโอนเงินให้คนแปลกหน้าเด็ดขาด"
                        : "ห้ามกดลิงก์ ห้ามโอนเงิน และห้ามให้รหัส OTP หากอ้างเป็นหน่วยงานรัฐให้โทรเช็กเบอร์ทางการด้วยตนเอง"}
                    </p>
                  </div>
                </div>

                {(scanResult.matches.length > 0 ||
                  scanResult.agencyImpersonationFlagged ||
                  scanResult.suspiciousLinks.length > 0) && (
                  <div className="space-y-2">
                    {scanResult.agencyImpersonationFlagged && (
                      <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB]/70 p-3.5 text-xs space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 font-bold text-[#B45309]">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            พบการอ้างชื่อหน่วยงานรัฐร่วมกับสัญญาณเสี่ยง
                          </span>
                        </div>
                        <p className="font-semibold text-amber-950">
                          หน่วยงานที่ถูกอ้างถึง:{" "}
                          {scanResult.matchedAgencies
                            .map((a) => `“${a}”`)
                            .join(", ")}
                        </p>
                        <p className="text-amber-950/80 leading-relaxed">
                          มิจฉาชีพมักแอบอ้างชื่อหน่วยงานรัฐร่วมกับคำเร่งรัด ข่มขู่ หรือแนบลิงก์แปลกปลอม
                          ควรโทรตรวจสอบกับเบอร์ทางการของหน่วยงานโดยตรง
                        </p>
                      </div>
                    )}

                    {scanResult.suspiciousLinks.length > 0 && (
                      <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB]/70 p-3.5 text-xs space-y-1.5">
                        <span className="inline-flex items-center gap-1 font-bold text-[#B45309]">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          พบลิงก์ย่อหรือลิงก์ที่ไม่ใช่โดเมนทางการ (.go.th)
                        </span>
                        <p className="font-mono text-[11px] text-amber-950 break-all">
                          {scanResult.suspiciousLinks.join(", ")}
                        </p>
                        <p className="text-amber-950/80 leading-relaxed">
                          หลีกเลี่ยงการกดลิงก์ย่อหรือลิงก์ที่ส่งผ่าน SMS/แชต
                          หากต้องทำธุรกรรมให้พิมพ์ชื่อเว็บไซต์ทางการด้วยตนเอง
                        </p>
                      </div>
                    )}

                    {scanResult.matches.map(({ rule, hitKeywords }) => (
                      <div
                        key={rule.id}
                        className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB]/70 p-3.5 text-xs space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 font-bold text-[#B45309]">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            {rule.category}
                          </span>
                        </div>
                        <p className="font-semibold text-amber-950">
                          พบคำต้องสงสัย:{" "}
                          {hitKeywords.map((kw) => `“${kw}”`).join(", ")}
                        </p>
                        <p className="text-amber-950/80 leading-relaxed">
                          {rule.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {scanResult.level === "low" &&
                  (scanResult.matchedAgencies.length > 0 ||
                    scanResult.officialGoThLinks.length > 0) && (
                    <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA]/60 p-3 text-xs text-[#115E59] space-y-1">
                      {scanResult.matchedAgencies.length > 0 && (
                        <p>
                          พบการกล่าวถึงหน่วยงาน ({scanResult.matchedAgencies.join(", ")})
                          โดยไม่พบคำเร่งรัด ข่มขู่ ขอ OTP หรือลิงก์แปลกปลอมร่วมด้วย
                        </p>
                      )}
                      {scanResult.officialGoThLinks.length > 0 && (
                        <p>
                          พบเฉพาะลิงก์โดเมนทางการ (.go.th):{" "}
                          <span className="font-mono">
                            {scanResult.officialGoThLinks.join(", ")}
                          </span>{" "}
                          (ไม่นับเป็นลิงก์ต้องสงสัย)
                        </p>
                      )}
                    </div>
                  )}
              </div>
            )}
          </div>
        </div>

        {/* Section 3: Official Verification Links (DBD & FDA) */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#1E293B]">
              3. ตรวจสอบกับฐานข้อมูลหน่วยงานทางการโดยตรง
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              กดเพื่อเปิดเว็บไซต์ทางการของหน่วยงานรัฐในแท็บใหม่ เพื่อเช็กนิติบุคคลและเลข อย.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {OFFICIAL_VERIFICATION_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[#99F6E4] bg-[#F0FDFA]/60 p-5 hover:border-[#0F766E] hover:bg-[#F0FDFA] transition-all"
              >
                <div>
                  <span className="inline-block rounded-full bg-white border border-[#99F6E4] px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                    {item.badge}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-[#115E59] group-hover:text-[#0F766E]">
                    {item.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-600 mt-0.5">
                    {item.agency}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                  <span>เปิดระบบตรวจสอบทางการ</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>

          {/* Emergency AOC 1441 */}
          <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="text-xs text-amber-950">
              <p className="font-bold text-sm text-[#B45309]">
                เผลอโอนเงินให้มิจฉาชีพไปแล้ว? แจ้งอายัดบัญชีทันทีภายใน 1 ชั่วโมง
              </p>
              <p className="mt-0.5">
                โทรศูนย์ปฏิบัติการแก้ไขปัญหาอาชญากรรมออนไลน์ (AOC) สายด่วน 1441 ตลอด 24 ชั่วโมง
              </p>
            </div>
            <a
              href="tel:1441"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#B45309] transition-colors"
            >
              <PhoneCall className="h-4 w-4" />
              โทรสายด่วน AOC 1441
            </a>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

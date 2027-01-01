import { describe, expect, it } from "vitest";
import {
  calculateIpv4Subnet,
  calculateWcagContrast,
  decodeBase64Utf8,
  decodeJwtToken,
  encodeBase64Utf8,
  explainCronExpression,
  formatJsonText,
  formatSqlQuery,
  generateUlid,
  generateUuidV4,
  renderSafeMarkdownToHtml,
  runRegexTest,
} from "./studentWave15Calc";

describe("studentWave15Calc", () => {
  it("formats valid JSON and reports invalid JSON", () => {
    const ok = formatJsonText('{"name":"KrobProm","count":15}', 2);
    expect(ok.valid).toBe(true);
    expect(ok.topLevelType).toContain("Object (2 keys)");
    const bad = formatJsonText("{bad json}");
    expect(bad.valid).toBe(false);
  });

  it("matches regex patterns and captures groups", () => {
    const res = runRegexTest("(\\d{2})-(\\d{2})", "g", "dates: 01-05 and 12-31");
    expect(res.valid).toBe(true);
    expect(res.matches).toHaveLength(2);
    expect(res.matches[0].groups).toEqual(["01", "05"]);
  });

  it("encodes and decodes UTF-8 Thai text in Base64", () => {
    const encoded = encodeBase64Utf8("ครบพร้อม 2027");
    const decoded = decodeBase64Utf8(encoded);
    expect(decoded.ok).toBe(true);
    expect(decoded.value).toBe("ครบพร้อม 2027");
  });

  it("decodes a standard 3-part JWT token", () => {
    const header = encodeBase64Utf8(JSON.stringify({ alg: "HS256", typ: "JWT" })).replace(/=/g, "");
    const payload = encodeBase64Utf8(JSON.stringify({ sub: "1234", role: "student" })).replace(/=/g, "");
    const res = decodeJwtToken(`${header}.${payload}.signature123`);
    expect(res.valid).toBe(true);
    expect(res.header?.alg).toBe("HS256");
    expect(res.payload?.role).toBe("student");
  });

  it("explains 5-field cron expressions", () => {
    const res = explainCronExpression("30 9 * * 1-5");
    expect(res.valid).toBe(true);
    expect(res.summary).toContain("09:30");
    expect(res.summary).toContain("จันทร์–ศุกร์");
  });

  it("calculates IPv4 CIDR subnet accurately", () => {
    const res = calculateIpv4Subnet("192.168.1.42/24");
    expect(res.valid).toBe(true);
    expect(res.networkAddress).toBe("192.168.1.0");
    expect(res.broadcastAddress).toBe("192.168.1.255");
    expect(res.subnetMask).toBe("255.255.255.0");
    expect(res.usableHosts).toBe(254);
    expect(res.isPrivate).toBe(true);
  });

  it("formats SQL queries cleanly and escapes HTML in Markdown", () => {
    const sql = formatSqlQuery("select id, name from users where active = 1 and role = 'dev' order by id");
    expect(sql).toContain("SELECT");
    expect(sql).toContain("\nFROM");
    expect(sql).toContain("\nWHERE");
    const html = renderSafeMarkdownToHtml("# Hello <script>alert(1)</script>");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });

  it("computes WCAG contrast ratio and generates valid UUID/ULID", () => {
    const contrast = calculateWcagContrast("#0F766E", "#FFFFFF");
    expect(contrast.valid).toBe(true);
    expect(contrast.ratio).toBeGreaterThan(5);
    expect(contrast.aaNormal).toBe(true);

    const uuid = generateUuidV4();
    expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    const ulid = generateUlid();
    expect(ulid).toMatch(/^[0-9A-HJKMNP-TV-Z]{26}$/);
  });
});

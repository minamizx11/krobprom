"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { Search, X, CornerDownLeft } from "lucide-react";
import {
  TOOL_COUNT,
  getCategoryLabel,
  loadIndexedTools,
  type IndexedToolItem,
} from "@/data/toolMeta";
import { ToolIcon } from "@/components/ToolIcon";

const MAX_VISIBLE_RESULTS = 40;

interface CommandPaletteContextValue {
  isOpen: boolean;
  openPalette: () => void;
  closePalette: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue | null>(
  null
);

export function useCommandPalette(): CommandPaletteContextValue {
  const ctx = useContext(CommandPaletteContext);
  if (!ctx) {
    throw new Error(
      "useCommandPalette must be used within a CommandPaletteProvider"
    );
  }
  return ctx;
}

export function CommandPaletteProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const openPalette = useCallback(() => setIsOpen(true), []);
  const closePalette = useCallback(() => setIsOpen(false), []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, []);

  return (
    <CommandPaletteContext.Provider
      value={{ isOpen, openPalette, closePalette }}
    >
      {children}
    </CommandPaletteContext.Provider>
  );
}

export function CommandPalette() {
  const { isOpen, closePalette } = useCommandPalette();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [indexedTools, setIndexedTools] = useState<IndexedToolItem[] | null>(
    null
  );
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    if (!isOpen || indexedTools) return;
    let active = true;
    loadIndexedTools().then((items) => {
      if (active) setIndexedTools(items);
    });
    return () => {
      active = false;
    };
  }, [isOpen, indexedTools]);

  const { results, totalMatches } = useMemo(() => {
    if (!indexedTools) return { results: [], totalMatches: 0 };
    const q = deferredQuery.trim().toLowerCase();
    if (!q) {
      return {
        results: indexedTools.slice(0, MAX_VISIBLE_RESULTS).map((e) => e.tool),
        totalMatches: indexedTools.length,
      };
    }
    const matched = [];
    let total = 0;
    for (const entry of indexedTools) {
      if (entry.searchText.includes(q)) {
        total += 1;
        if (matched.length < MAX_VISIBLE_RESULTS) {
          matched.push(entry.tool);
        }
      }
    }
    return { results: matched, totalMatches: total };
  }, [deferredQuery, indexedTools]);

  const safeActiveIndex =
    results.length > 0 ? Math.min(activeIndex, results.length - 1) : 0;

  // Lock background scroll and focus input when open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleSelect = useCallback(
    (href: string) => {
      closePalette();
      setQuery("");
      setActiveIndex(0);
      router.push(href);
    },
    [closePalette, router]
  );

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0 ? (prev + 1) % results.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0
            ? (prev - 1 + results.length) % results.length
            : 0
        );
      } else if (e.key === "Enter" && results[safeActiveIndex]) {
        e.preventDefault();
        handleSelect(results[safeActiveIndex].href);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, closePalette, results, safeActiveIndex, handleSelect]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/55 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="ค้นหาเครื่องมือด่วน"
      onClick={closePalette}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-[#0F766E]" />
          <input
            ref={inputRef}
            id="command-palette-search"
            name="commandSearch"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={`ค้นหาจาก ${TOOL_COUNT} เครื่องมือ เช่น เซ็น PDF, ย่อรูป, ลบ GPS, พร้อมเพย์...`}
            aria-label="ค้นหาเครื่องมือด่วน"
            className="w-full bg-transparent text-sm sm:text-base text-[#1E293B] placeholder:text-slate-400 focus:outline-none border-0!"
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label="ปิดหน้าต่างค้นหา"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!indexedTools ? (
            <div className="px-4 py-10 text-center text-sm text-slate-500">
              กำลังโหลดดัชนีเครื่องมือ {TOOL_COUNT} รายการ...
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-slate-500">
              ไม่พบเครื่องมือที่ตรงกับ &ldquo;{query}&rdquo;
            </div>
          ) : (
            <ul role="listbox" className="space-y-1">
              {results.map((tool, index) => {
                const active = index === safeActiveIndex;
                return (
                  <li key={tool.id} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => handleSelect(tool.href)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#F0FDFA] text-[#0F766E]"
                          : "text-[#1E293B] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                          active
                            ? "border-[#99F6E4] bg-white text-[#0F766E]"
                            : "border-[#E2E8F0] bg-[#F8FAFC] text-slate-600"
                        }`}
                      >
                        <ToolIcon name={tool.iconName} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-bold">
                            {tool.name}
                          </span>
                          <span className="hidden sm:inline-block shrink-0 rounded-md border border-[#E2E8F0] bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                            {getCategoryLabel(tool.category)}
                          </span>
                        </div>
                        <p className="truncate text-xs text-slate-500 mt-0.5">
                          {tool.tagline}
                        </p>
                      </div>
                      {active && (
                        <CornerDownLeft className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span>↑↓ เลือก</span>
            <span>Enter เปิดเครื่องมือ</span>
            <span>Esc ปิด</span>
          </div>
          <span className="tabular-nums">
            {totalMatches > results.length
              ? `แสดง ${results.length} จาก ${totalMatches} รายการ`
              : `แสดง ${results.length} รายการ`}
          </span>
        </div>
      </div>
    </div>
  );
}

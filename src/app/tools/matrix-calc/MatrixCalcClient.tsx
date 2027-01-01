"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import {
  matrixDeterminant,
  matrixMultiply,
  matrixTranspose,
} from "@/lib/studentWave13Calc";

function createMatrix(size: number, fill = 0): number[][] {
  return Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => (r === c ? 1 : fill))
  );
}

export function MatrixCalcClient() {
  const [size, setSize] = useState<2 | 3>(2);
  const [matA, setMatA] = useState<number[][]>([[2, 3], [1, 4]]);
  const [matB, setMatB] = useState<number[][]>([[1, 2], [3, 1]]);

  const handleSizeChange = (next: 2 | 3) => {
    setSize(next);
    setMatA(createMatrix(next, 1));
    setMatB(createMatrix(next, 2));
  };

  const updateCell = (
    setter: React.Dispatch<React.SetStateAction<number[][]>>,
    r: number,
    c: number,
    val: number
  ) => {
    setter((prev) =>
      prev.map((row, ri) =>
        ri === r ? row.map((cell, ci) => (ci === c ? val : cell)) : row
      )
    );
  };

  const detA = useMemo(() => matrixDeterminant(matA), [matA]);
  const transA = useMemo(() => matrixTranspose(matA), [matA]);
  const prodAB = useMemo(() => matrixMultiply(matA, matB), [matA, matB]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณเมทริกซ์ 2×2 และ 3×3 (Det / Transpose / Multiply)"
      description="กรอกตัวเลขในเมทริกซ์ A และ B เพื่อคำนวณค่า Determinant, Transpose(A) และผลคูณเมทริกซ์ A × B ทันที"
    >
      <div className="space-y-6">
        <div className="flex gap-2">
          {([2, 3] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => handleSizeChange(n)}
              className={`rounded-xl px-4 py-2 text-sm font-bold cursor-pointer ${
                size === n
                  ? "bg-[#0F766E] text-white"
                  : "border border-[#E2E8F0] bg-white text-slate-700 hover:border-[#99F6E4]"
              }`}
            >
              ขนาด {n}×{n}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-[#0F766E] mb-3">เมทริกซ์ A</h2>
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
              {matA.map((row, r) =>
                row.map((val, c) => (
                  <input
                    key={`a-${r}-${c}`}
                    type="number"
                    value={val}
                    onChange={(e) => updateCell(setMatA, r, c, Number(e.target.value))}
                    className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-2.5 text-center font-mono font-bold text-[#1E293B]"
                  />
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-[#0F766E] mb-3">เมทริกซ์ B</h2>
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
              {matB.map((row, r) =>
                row.map((val, c) => (
                  <input
                    key={`b-${r}-${c}`}
                    type="number"
                    value={val}
                    onChange={(e) => updateCell(setMatB, r, c, Number(e.target.value))}
                    className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-2.5 text-center font-mono font-bold text-[#1E293B]"
                  />
                ))
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5">
            <div className="text-xs font-bold text-[#0F766E]">Determinant det(A)</div>
            <div className="mt-2 text-4xl font-extrabold text-[#115E59]">{detA}</div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <div className="text-xs font-bold text-slate-600 mb-3">Transpose Aᵀ</div>
            <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
              {transA.flat().map((v, idx) => (
                <div key={idx} className="rounded-lg bg-[#F8FAFC] py-2 text-center font-mono text-sm font-bold text-[#1E293B]">
                  {v}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <div className="text-xs font-bold text-[#0F766E] mb-3">ผลคูณ A × B</div>
            <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
              {prodAB.flat().map((v, idx) => (
                <div key={idx} className="rounded-lg bg-[#F0FDFA] py-2 text-center font-mono text-sm font-bold text-[#115E59]">
                  {v}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

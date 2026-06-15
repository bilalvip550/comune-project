"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface Column<T> {
  key: string;
  label: string;
  render?: (row: T) => React.ReactNode;
}

interface DataTableProps<T extends { id: string }> {
  columns: Column<T>[];
  data: T[];
  renderExpanded?: (row: T) => React.ReactNode;
  pageSize?: number;
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  renderExpanded,
  pageSize = 10,
}: DataTableProps<T>) {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);

  const sorted = [...data];
  if (sortKey) {
    sorted.sort((a, b) => {
      const av = (a as Record<string, unknown>)[sortKey];
      const bv = (b as Record<string, unknown>)[sortKey];
      const cmp = String(av ?? "").localeCompare(String(bv ?? ""));
      return sortAsc ? cmp : -cmp;
    });
  }

  const totalPages = Math.ceil(sorted.length / pageSize);
  const pageData = sorted.slice(page * pageSize, (page + 1) * pageSize);

  function toggleSort(key: string) {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  }

  return (
    <div className="card-sharp overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {renderExpanded && <th className="w-8 p-3" />}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="cursor-pointer p-3 text-right font-semibold text-gray-600 hover:text-green"
                  onClick={() => toggleSort(col.key)}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (renderExpanded ? 1 : 0)} className="p-8 text-center text-gray-400">
                  لا توجد بيانات
                </td>
              </tr>
            ) : (
              pageData.map((row) => (
                <React.Fragment key={row.id}>
                  <tr className="border-t border-gray-100 hover:bg-gray-50">
                    {renderExpanded && (
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => setExpanded(expanded === row.id ? null : row.id)}
                          className="text-gray-400 hover:text-green"
                        >
                          {expanded === row.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>
                      </td>
                    )}
                    {columns.map((col) => (
                      <td key={col.key} className="p-3">
                        {col.render
                          ? col.render(row)
                          : String((row as Record<string, unknown>)[col.key] ?? "—")}
                      </td>
                    ))}
                  </tr>
                  {renderExpanded && expanded === row.id && (
                    <tr className="border-t border-gray-100 bg-gray-50">
                      <td colSpan={columns.length + 1} className="p-4">
                        {renderExpanded(row)}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-gray-100 p-4">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className={cn("text-sm font-semibold", page === 0 ? "text-gray-300" : "text-green hover:underline")}
          >
            ← السابق
          </button>
          <span className="text-sm text-gray-500">{page + 1} / {totalPages}</span>
          <button
            type="button"
            disabled={page >= totalPages - 1}
            onClick={() => setPage(page + 1)}
            className={cn("text-sm font-semibold", page >= totalPages - 1 ? "text-gray-300" : "text-green hover:underline")}
          >
            التالي →
          </button>
        </div>
      )}
    </div>
  );
}

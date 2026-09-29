"use client";

import { useEffect, useRef, useState } from "react";
import Status, { type StatusState } from "./Status";

type Cell = string | number | boolean;
type Row = Record<string, Cell>;

const SAMPLE: unknown = [
  { name: "Atal", age: 21, city: "Jaipur", website: "atalrawat.in" },
  { name: "Rahul", age: 24, city: "Delhi", website: "example.com" },
  { name: "Aman", age: 22, city: "Mumbai", website: "example.org" },
];

const IDLE: StatusState = { kind: "info", message: "Paste JSON data to get started." };

function normalizeValue(v: unknown): Cell {
  if (v === null || v === undefined) return "";
  if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") return v;
  if (Array.isArray(v)) {
    return v.map((i) => (typeof i === "object" && i !== null ? JSON.stringify(i) : String(i))).join(", ");
  }
  return JSON.stringify(v);
}

function flatten(obj: Record<string, unknown>, prefix = "", out: Row = {}): Row {
  for (const [key, value] of Object.entries(obj)) {
    const k = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      flatten(value as Record<string, unknown>, k, out);
    } else {
      out[k] = normalizeValue(value);
    }
  }
  return out;
}

function toRows(data: unknown): Row[] {
  const one = (item: unknown): Row =>
    item !== null && typeof item === "object" && !Array.isArray(item)
      ? flatten(item as Record<string, unknown>)
      : { value: normalizeValue(item) };
  return Array.isArray(data) ? data.map(one) : [one(data)];
}

function parse(text: string): Row[] {
  const t = text.trim();
  if (!t) throw new Error("Please enter JSON data.");
  let data: unknown;
  try {
    data = JSON.parse(t);
  } catch {
    throw new Error("Invalid JSON. Please check commas, brackets, quotes and property names.");
  }
  if (data === null || typeof data !== "object") throw new Error("JSON must contain an object or an array of objects.");
  const rows = toRows(data);
  if (!rows.length) throw new Error("The JSON does not contain any records.");
  return rows;
}

export default function JsonToExcel() {
  const [input, setInput] = useState<string>("");
  const [rows, setRows] = useState<Row[]>([]);
  const [status, setStatus] = useState<StatusState>(IDLE);
  const [busy, setBusy] = useState<boolean>(false);
  const urlRef = useRef<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const revoke = (): void => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setDownloadUrl(null);
  };
  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); }, []);

  const validate = (text: string): Row[] | null => {
    revoke();
    try {
      const r = parse(text);
      setRows(r);
      setStatus({ kind: "success", message: `Valid JSON. ${r.length} row(s) ready for conversion.` });
      return r;
    } catch (e) {
      setRows([]);
      setStatus({ kind: "error", message: e instanceof Error ? e.message : "Invalid JSON." });
      return null;
    }
  };

  const convert = async (): Promise<void> => {
    const r = validate(input);
    if (!r) return;
    setBusy(true);
    try {
      const XLSX = await import("xlsx");
      const ws = XLSX.utils.json_to_sheet(r);
      const cols = Array.from(new Set(r.flatMap((row) => Object.keys(row))));
      ws["!cols"] = cols.map((c) => {
        const max = r.reduce((m, row) => Math.max(m, String(row[c] ?? "").length), c.length);
        return { wch: Math.min(Math.max(max + 2, 10), 40) };
      });
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Data");
      const buf: ArrayBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const blob = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setDownloadUrl(url);
      setStatus({ kind: "success", message: "Excel file generated successfully." });
    } catch {
      setStatus({ kind: "error", message: "Unable to generate the Excel file. Please check your JSON and try again." });
    } finally {
      setBusy(false);
    }
  };

  const columns = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));

  return (
    <div className="space-y-5">
      <div>
        <label className="label" htmlFor="json">JSON data</label>
        <textarea
          id="json"
          spellCheck={false}
          className="field min-h-[220px] font-mono text-xs"
          placeholder='[{"name":"Atal","city":"Jaipur"}]'
          value={input}
          onChange={(e) => { setInput(e.target.value); revoke(); setRows([]); setStatus({ kind: "info", message: "JSON changed. Click Validate JSON to check it." }); }}
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-ghost" onClick={() => { const s = JSON.stringify(SAMPLE, null, 2); setInput(s); validate(s); }}>Load Sample</button>
        <button type="button" className="btn-ghost" onClick={() => validate(input)}>Validate JSON</button>
        <button type="button" className="btn-primary" disabled={busy} onClick={convert}>{busy ? "Converting…" : "Convert to Excel"}</button>
        <button type="button" className="btn-ghost" onClick={() => { setInput(""); setRows([]); revoke(); setStatus(IDLE); }}>Clear</button>
      </div>
      <Status status={status} />

      {rows.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-100 text-gray-800">
              <tr>{columns.map((c) => <th key={c} className="whitespace-nowrap px-3 py-2 font-semibold">{c}</th>)}</tr>
            </thead>
            <tbody>
              {rows.slice(0, 50).map((r, i) => (
                <tr key={i} className="border-t border-gray-100">
                  {columns.map((c) => <td key={c} className="whitespace-nowrap px-3 py-2 text-gray-600">{String(r[c] ?? "")}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length > 50 && <p className="border-t border-gray-100 p-2 text-center text-xs text-gray-500">Preview shows first 50 rows. The Excel file includes all {rows.length}.</p>}
        </div>
      )}

      {downloadUrl && (
        <a href={downloadUrl} download="atalrawat-json-data.xlsx" className="btn-primary">Download Excel (.xlsx)</a>
      )}
    </div>
  );
}

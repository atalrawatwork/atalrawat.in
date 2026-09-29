"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Status, { type StatusState } from "./Status";

const MAX_BYTES = 50 * 1024 * 1024;
const IDLE: StatusState = { kind: "info", message: "Select a PDF file to get started." };

const isPdf = (f: File): boolean => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf");
const outputName = (n: string): string => `${n.replace(/\.[^.]+$/, "")}-clean.pdf`;

export default function PdfWatermarkRemover() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<StatusState>(IDLE);
  const [busy, setBusy] = useState<boolean>(false);
  const [wipeMeta, setWipeMeta] = useState<boolean>(true);
  const [result, setResult] = useState<{ url: string; name: string; removed: number } | null>(null);
  const urlRef = useRef<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const revoke = (): void => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setResult(null);
  };
  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); }, []);

  const onSelect = (e: ChangeEvent<HTMLInputElement>): void => {
    revoke();
    const f = e.target.files?.[0] ?? null;
    if (!f) { setFile(null); setStatus({ kind: "info", message: "No PDF file selected." }); return; }
    if (!isPdf(f)) { setFile(null); e.target.value = ""; setStatus({ kind: "error", message: "Please select a valid PDF file." }); return; }
    if (f.size > MAX_BYTES) { setFile(null); e.target.value = ""; setStatus({ kind: "error", message: "The PDF file is larger than the 50 MB limit." }); return; }
    setFile(f);
    setStatus({ kind: "info", message: `PDF selected: ${f.name} (${(f.size / 1024 / 1024).toFixed(2)} MB)` });
  };

  const run = async (): Promise<void> => {
    revoke();
    if (!file) { setStatus({ kind: "error", message: "Please select a PDF file first." }); return; }
    setBusy(true);
    setStatus({ kind: "info", message: "Reading and processing your PDF…" });
    try {
      const { PDFDocument, PDFName, PDFDict } = await import("pdf-lib");
      const doc = await PDFDocument.load(await file.arrayBuffer());
      const subtypeKey = PDFName.of("Subtype");
      const watermarkName = PDFName.of("Watermark");
      let removed = 0;

      for (const page of doc.getPages()) {
        const annots = page.node.Annots();
        if (!annots) continue;
        for (let i = annots.size() - 1; i >= 0; i--) {
          const annot = annots.lookup(i);
          if (annot instanceof PDFDict && annot.get(subtypeKey) === watermarkName) {
            annots.remove(i);
            removed++;
          }
        }
      }

      if (wipeMeta) {
        doc.setTitle("");
        doc.setAuthor("");
        doc.setSubject("");
        doc.setKeywords([]);
        doc.setCreator("");
        doc.setProducer("");
      }

      const bytes = await doc.save();
      const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: "application/pdf" }));
      urlRef.current = url;
      setResult({ url, name: outputName(file.name), removed });
      setStatus(
        removed > 0
          ? { kind: "success", message: `Removed ${removed} watermark annotation(s).` }
          : { kind: "info", message: "No watermark annotations were found. This PDF's watermark is probably baked into the page content, which this browser tool cannot safely remove." },
      );
    } catch (e) {
      const msg = e instanceof Error && /encrypt/i.test(e.message) ? "This PDF is password-protected and cannot be processed." : "Unable to process this PDF.";
      setStatus({ kind: "error", message: msg });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="label" htmlFor="pdf">Select PDF file</label>
        <input ref={inputRef} id="pdf" type="file" accept=".pdf,application/pdf" onChange={onSelect} className="field file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-white" />
      </div>
      <label className="flex items-center gap-3 text-sm text-gray-700">
        <input type="checkbox" checked={wipeMeta} onChange={(e) => setWipeMeta(e.target.checked)} className="h-4 w-4 accent-violet-600" />
        Also clear document metadata (title, author, producer)
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-primary" disabled={busy || !file} onClick={run}>{busy ? "Processing…" : "Remove Watermark"}</button>
        <button type="button" className="btn-ghost" onClick={() => { setFile(null); revoke(); if (inputRef.current) inputRef.current.value = ""; setStatus(IDLE); }}>Clear</button>
      </div>
      <Status status={status} />
      {result && (
        <a href={result.url} download={result.name} className="btn-primary">Download PDF</a>
      )}
      <div className="notice notice-info text-xs leading-5">
        <strong className="text-gray-800">What this tool does:</strong> it removes watermarks stored as PDF annotations. Watermarks
        flattened into page content (most stamped or scanned ones) are not removed. Use it only on files you own or are allowed to edit.
      </div>
    </div>
  );
}

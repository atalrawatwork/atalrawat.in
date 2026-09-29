"use client";

import { useState } from "react";
import QRCode from "qrcode";
import Status, { type StatusState } from "./Status";

type QrType = "text" | "url" | "email" | "wifi" | "vcard";
type WifiSecurity = "WPA" | "WEP" | "nopass";

interface FormState {
  type: QrType;
  text: string;
  emailAddress: string;
  emailSubject: string;
  emailBody: string;
  wifiName: string;
  wifiPassword: string;
  wifiSecurity: WifiSecurity;
  wifiHidden: boolean;
  vName: string;
  vPhone: string;
  vEmail: string;
  vWebsite: string;
  vOrg: string;
  size: number;
  dark: string;
  light: string;
}

const INITIAL: FormState = {
  type: "text", text: "", emailAddress: "", emailSubject: "", emailBody: "",
  wifiName: "", wifiPassword: "", wifiSecurity: "WPA", wifiHidden: false,
  vName: "", vPhone: "", vEmail: "", vWebsite: "", vOrg: "",
  size: 300, dark: "#111111", light: "#ffffff",
};

const IDLE: StatusState = { kind: "info", message: "Enter your information and generate a QR code." };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeWifi = (v: string): string => v.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/:/g, "\\:");
const escapeVCard = (v: string): string => v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
const withProtocol = (v: string): string => (/^https?:\/\//i.test(v) ? v : `https://${v}`);

function assertUrl(value: string, message: string): string {
  const full = withProtocol(value);
  try {
    const u = new URL(full);
    if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error();
  } catch {
    throw new Error(message);
  }
  return full;
}

function buildContent(f: FormState): string {
  switch (f.type) {
    case "text": {
      const v = f.text.trim();
      if (!v) throw new Error("Please enter some text.");
      return v;
    }
    case "url": {
      const v = f.text.trim();
      if (!v) throw new Error("Please enter a website URL.");
      return assertUrl(v, "Please enter a valid website URL.");
    }
    case "email": {
      const a = f.emailAddress.trim();
      if (!a) throw new Error("Please enter an email address.");
      if (!EMAIL_RE.test(a)) throw new Error("Please enter a valid email address.");
      const p = new URLSearchParams();
      if (f.emailSubject.trim()) p.set("subject", f.emailSubject.trim());
      if (f.emailBody) p.set("body", f.emailBody);
      const q = p.toString();
      return `mailto:${a}${q ? `?${q}` : ""}`;
    }
    case "wifi": {
      const n = f.wifiName.trim();
      if (!n) throw new Error("Please enter the Wi-Fi network name.");
      if (f.wifiSecurity !== "nopass" && !f.wifiPassword) throw new Error("Please enter the Wi-Fi password.");
      return `WIFI:T:${escapeWifi(f.wifiSecurity)};S:${escapeWifi(n)};P:${escapeWifi(f.wifiPassword)};H:${f.wifiHidden};;`;
    }
    case "vcard": {
      const n = f.vName.trim();
      if (!n) throw new Error("Please enter the contact name.");
      const email = f.vEmail.trim();
      if (email && !EMAIL_RE.test(email)) throw new Error("Please enter a valid contact email.");
      const site = f.vWebsite.trim();
      const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${escapeVCard(n)}`];
      if (f.vPhone.trim()) lines.push(`TEL:${escapeVCard(f.vPhone.trim())}`);
      if (email) lines.push(`EMAIL:${escapeVCard(email)}`);
      if (site) lines.push(`URL:${escapeVCard(assertUrl(site, "Please enter a valid website."))}`);
      if (f.vOrg.trim()) lines.push(`ORG:${escapeVCard(f.vOrg.trim())}`);
      lines.push("END:VCARD");
      return lines.join("\n");
    }
  }
}

export default function QrGenerator() {
  const [f, setF] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<StatusState>(IDLE);
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]): void =>
    setF((prev) => ({ ...prev, [key]: value }));

  const generate = async (): Promise<void> => {
    try {
      const content = buildContent(f);
      const url = await QRCode.toDataURL(content, {
        width: f.size,
        margin: 2,
        errorCorrectionLevel: "H",
        color: { dark: f.dark, light: f.light },
      });
      setDataUrl(url);
      setStatus({ kind: "success", message: "QR code generated successfully." });
    } catch (e) {
      setDataUrl(null);
      setStatus({ kind: "error", message: e instanceof Error ? e.message : "Unable to generate the QR code." });
    }
  };

  const reset = (): void => {
    setF(INITIAL);
    setDataUrl(null);
    setStatus(IDLE);
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="label" htmlFor="qrType">QR Code Type</label>
        <select id="qrType" className="field" value={f.type} onChange={(e) => { set("type", e.target.value as QrType); setDataUrl(null); setStatus(IDLE); }}>
          <option value="text">Text</option>
          <option value="url">Website URL</option>
          <option value="email">Email</option>
          <option value="wifi">Wi-Fi</option>
          <option value="vcard">Contact / vCard</option>
        </select>
      </div>

      {(f.type === "text" || f.type === "url") && (
        <div>
          <label className="label" htmlFor="qrText">{f.type === "url" ? "Website URL" : "Text"}</label>
          <textarea id="qrText" className="field min-h-[100px]" value={f.text} onChange={(e) => set("text", e.target.value)} placeholder={f.type === "url" ? "atalrawat.in" : "Enter text"} />
        </div>
      )}

      {f.type === "email" && (
        <div className="space-y-4">
          <div><label className="label" htmlFor="ea">Email Address</label><input id="ea" type="email" className="field" value={f.emailAddress} onChange={(e) => set("emailAddress", e.target.value)} placeholder="name@example.com" /></div>
          <div><label className="label" htmlFor="es">Subject</label><input id="es" className="field" value={f.emailSubject} onChange={(e) => set("emailSubject", e.target.value)} /></div>
          <div><label className="label" htmlFor="eb">Message</label><textarea id="eb" className="field" value={f.emailBody} onChange={(e) => set("emailBody", e.target.value)} /></div>
        </div>
      )}

      {f.type === "wifi" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="wn">Network Name</label><input id="wn" className="field" value={f.wifiName} onChange={(e) => set("wifiName", e.target.value)} /></div>
          <div><label className="label" htmlFor="wp">Password</label><input id="wp" className="field" value={f.wifiPassword} onChange={(e) => set("wifiPassword", e.target.value)} /></div>
          <div><label className="label" htmlFor="ws">Security</label>
            <select id="ws" className="field" value={f.wifiSecurity} onChange={(e) => set("wifiSecurity", e.target.value as WifiSecurity)}>
              <option value="WPA">WPA / WPA2</option><option value="WEP">WEP</option><option value="nopass">No Password</option>
            </select></div>
          <div><label className="label" htmlFor="wh">Hidden Network</label>
            <select id="wh" className="field" value={String(f.wifiHidden)} onChange={(e) => set("wifiHidden", e.target.value === "true")}>
              <option value="false">No</option><option value="true">Yes</option>
            </select></div>
        </div>
      )}

      {f.type === "vcard" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="vn">Full Name</label><input id="vn" className="field" value={f.vName} onChange={(e) => set("vName", e.target.value)} /></div>
          <div><label className="label" htmlFor="vp">Phone</label><input id="vp" type="tel" className="field" value={f.vPhone} onChange={(e) => set("vPhone", e.target.value)} /></div>
          <div><label className="label" htmlFor="ve">Email</label><input id="ve" type="email" className="field" value={f.vEmail} onChange={(e) => set("vEmail", e.target.value)} /></div>
          <div><label className="label" htmlFor="vw">Website</label><input id="vw" className="field" value={f.vWebsite} onChange={(e) => set("vWebsite", e.target.value)} /></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="vo">Organization</label><input id="vo" className="field" value={f.vOrg} onChange={(e) => set("vOrg", e.target.value)} /></div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div><label className="label" htmlFor="qs">Size</label>
          <select id="qs" className="field" value={f.size} onChange={(e) => set("size", Number(e.target.value))}>
            {[200, 300, 400, 500].map((s) => <option key={s} value={s}>{s} × {s}px</option>)}
          </select></div>
        <div><label className="label" htmlFor="qd">QR Color</label><input id="qd" type="color" className="field !h-12 !p-1" value={f.dark} onChange={(e) => set("dark", e.target.value)} /></div>
        <div><label className="label" htmlFor="ql">Background</label><input id="ql" type="color" className="field !h-12 !p-1" value={f.light} onChange={(e) => set("light", e.target.value)} /></div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-primary" onClick={generate}>Generate QR Code</button>
        <button type="button" className="btn-ghost" onClick={reset}>Clear</button>
      </div>

      <Status status={status} />

      {dataUrl ? (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUrl} alt="Generated QR code" className="mx-auto max-w-full rounded-lg" width={f.size} height={f.size} />
          <a href={dataUrl} download="atalrawat-qr-code.png" className="btn-primary mt-5">Download PNG</a>
        </div>
      ) : null}
    </div>
  );
}

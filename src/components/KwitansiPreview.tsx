import { useState } from "react";
import { KwitansiData } from "../types/kwitansi";

interface Props {
  data: KwitansiData;
}

type PrintMode = "a5" | "a4-half";

function Checkbox({ checked }: { checked: boolean }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 13,
        height: 13,
        border: "1px solid #555",
        marginRight: 4,
        verticalAlign: "middle",
        backgroundColor: "#fff",
        flexShrink: 0,
        fontSize: 11,
        lineHeight: 1,
        fontWeight: "bold",
        color: "#000",
      }}
    >
      {checked ? "✓" : ""}
    </span>
  );
}

function Underline({
  value,
  minWidth = 80,
  flex = false,
}: {
  value?: string;
  minWidth?: number;
  flex?: boolean;
}) {
  return (
    <span
      style={{
        display: "inline-block",
        borderBottom: "1px solid #333",
        minWidth,
        flex: flex ? 1 : undefined,
        padding: "0 3px",
        fontSize: 11,
        lineHeight: 1.35,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}
    >
      {value || "\u00A0"}
    </span>
  );
}

function splitTerbilang(text: string, maxChars = 66): [string, string] {
  const trimmed = text.trim();
  if (trimmed.length <= maxChars) return [trimmed, ""];
  const cut = trimmed.lastIndexOf(" ", maxChars);
  if (cut <= 0) return [trimmed.slice(0, maxChars), trimmed.slice(maxChars)];
  return [trimmed.slice(0, cut), trimmed.slice(cut + 1)];
}

function KwitansiSheet({
  data,
  copyLabel,
  heightMm,
}: {
  data: KwitansiData;
  copyLabel?: string;
  heightMm: number;
}) {
  const [terbilangLine1, terbilangLine2] = splitTerbilang(data.terbilang);
  const cardText =
    data.jenisPembayaran === "card"
      ? [data.cardNo1, data.cardNo2, data.cardNo3, data.cardNo4].filter(Boolean).join(" - ")
      : "";

  return (
    <div
      className="kwitansi-sheet"
      style={{
        width: "210mm",
        height: `${heightMm}mm`,
        padding: "5.5mm 7.5mm",
        backgroundColor: "#fff",
        fontFamily: "Arial, sans-serif",
        fontSize: 11,
        color: "#222",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      <div>
        {/* HEADER — real <img> so it prints correctly (background-image won't print) */}
        <div style={{ position: "relative", height: 58, overflow: "hidden" }}>
          <img
            src="./telkomsel-header.png"
            alt="Telkomsel Header"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "fill",
              display: "block",
            }}
          />
          {/* Dynamic receipt number overlaid on the existing underline in the image */}
          <div
            style={{
              position: "absolute",
              left: "79%",
              right: 14,
              top: 0,
              bottom: 6,
              display: "flex",
              alignItems: "flex-end",
              overflow: "hidden",
              zIndex: 1,
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: "#fff",
                fontWeight: "bold",
                whiteSpace: "nowrap",
                lineHeight: 1,
              }}
            >
              {data.nomor}
            </span>
          </div>
        </div>

        {/* TITLE */}
        <div
          style={{
            position: "relative",
            textAlign: "center",
            fontSize: 18,
            fontWeight: "bold",
            padding: "6px 0 5px",
            letterSpacing: 1,
          }}
        >
          KUITANSI PEMBAYARAN
          {copyLabel && (
            <span
              style={{
                position: "absolute",
                right: 0,
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: 9.5,
                fontWeight: 600,
                letterSpacing: 0,
                color: "#555",
                border: "1px solid #bbb",
                borderRadius: 3,
                padding: "1px 6px",
              }}
            >
              {copyLabel}
            </span>
          )}
        </div>

        {/* MAIN CONTENT BOX */}
        <div
          style={{
            border: "1px solid #bbb",
            borderRadius: 4,
            padding: "7px 11px",
          }}
        >
          {/* Telah diterima dari */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 126 }}>Telah diterima dari</span>
            <span>:</span>
            <Underline value={data.terimaDari} flex />
          </div>

          {/* Nama */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 126, paddingLeft: 14 }}>Nama</span>
            <span>:</span>
            <Underline value={data.nama} flex />
          </div>

          {/* MSISDN */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 126, paddingLeft: 14 }}>MSISDN</span>
            <span>:</span>
            <span style={{ whiteSpace: "nowrap" }}>08 -</span>
            <Underline value={data.msisdn} flex />
          </div>

          {/* No. ICCID */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 126, paddingLeft: 14 }}>No. ICCID</span>
            <span>:</span>
            <span style={{ whiteSpace: "nowrap" }}>6210 -</span>
            <Underline value={data.noIccid} flex />
          </div>

          {/* No. Seri */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 5, gap: 4 }}>
            <span style={{ minWidth: 126, paddingLeft: 14 }}>No. Seri</span>
            <span>:</span>
            <Underline value={data.noSeriDari} flex minWidth={120} />
            <span style={{ margin: "0 4px" }}>sd.</span>
            <Underline value={data.noSeriSd} flex minWidth={120} />
            <span style={{ marginLeft: 8, whiteSpace: "nowrap" }}>Jumlah unit :</span>
            <Underline value={data.jumlahUnit} minWidth={64} />
          </div>

          {/* Untuk Pembayaran */}
          <div style={{ display: "flex", marginBottom: 5, gap: 4 }}>
            <span style={{ minWidth: 126 }}>Untuk Pembayaran</span>
            <span style={{ marginRight: 4 }}>:</span>
            {/* Left checkboxes */}
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: 2.5 }}>
                <Checkbox checked={data.pembayaran.tagihanKartuHalo} />
                <span>Tagihan KartuHalo</span>
              </div>
              <div style={{ marginBottom: 2.5 }}>
                <Checkbox checked={data.pembayaran.kartuHaloPsb} />
                <span>KartuHalo (PSB/GK/No. Pilih/No. Cantik)</span>
              </div>
              <div style={{ marginBottom: 2.5 }}>
                <Checkbox checked={data.pembayaran.pascabayar} />
                <span>Pascabayar (GK/Perdana/Vo. Nom.)</span>
              </div>
              <div style={{ marginBottom: 2.5 }}>
                <Checkbox checked={data.pembayaran.kartuPrabayar} />
                <span>Kartu Prabayar (GK/Perdana/Vo. Nom.)</span>
              </div>
              <div>
                <Checkbox checked={data.pembayaran.fitur} />
                <span>Fitur (CLIR/Print Bill/Lainnya)</span>
              </div>
            </div>
            {/* Right checkboxes */}
            <div style={{ width: 215, flexShrink: 0 }}>
              <div style={{ marginBottom: 2.5, display: "flex", alignItems: "flex-start" }}>
                <Checkbox checked={data.pembayaran.device} />
                <span style={{ marginRight: 4 }}>Device</span>
                <span style={{ marginRight: 4 }}>:</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 3, marginBottom: 2 }}>
                    <span>Jenis</span>
                    <Underline value={data.deviceJenis} flex minWidth={70} />
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 3 }}>
                    <span>Imei</span>
                    <Underline value={data.deviceImei} flex minWidth={75} />
                  </div>
                </div>
              </div>
              <div style={{ marginBottom: 2.5, display: "flex", alignItems: "flex-end", gap: 3 }}>
                <Checkbox checked={data.pembayaran.service} />
                <span style={{ marginRight: 2 }}>Service</span>
                <Underline value={data.serviceDetail} flex minWidth={90} />
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 3 }}>
                <Checkbox checked={data.pembayaran.lainnya} />
                <span style={{ marginRight: 2 }}>Lainnya</span>
                <Underline value={data.lainnyaDetail} flex minWidth={90} />
              </div>
            </div>
          </div>

          {/* Jumlah Transaksi */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 126 }}>Jumlah Transaksi</span>
            <span>:</span>
            <span>Rp.</span>
            <Underline value={data.jumlahTransaksi} flex />
          </div>

          {/* Jenis Pembayaran */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 126 }}>Jenis Pembayaran</span>
            <span style={{ marginRight: 2 }}>:</span>
            <Checkbox checked={data.jenisPembayaran === "tunai"} />
            <span style={{ marginRight: 8, whiteSpace: "nowrap" }}>Tunai</span>
            <Checkbox checked={data.jenisPembayaran === "card"} />
            <span style={{ whiteSpace: "nowrap" }}>Card No.</span>
            <Underline value={cardText} minWidth={128} />
            <span style={{ marginLeft: 4 }} />
            <Checkbox checked={data.jenisPembayaran === "transfer"} />
            <span style={{ whiteSpace: "nowrap" }}>Transfer/Cek/BG. No.</span>
            <Underline
              value={data.jenisPembayaran === "transfer" ? data.transferNo : ""}
              flex
              minWidth={75}
            />
          </div>

          {/* Terbilang */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 2, gap: 4 }}>
            <span style={{ minWidth: 126 }}>Terbilang</span>
            <span>:</span>
            <Underline value={terbilangLine1} flex />
          </div>
          <div style={{ display: "flex", marginLeft: 134 }}>
            <Underline value={terbilangLine2} flex />
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ display: "flex", gap: 12, alignItems: "flex-end", marginTop: 6 }}>
        {/* Catatan */}
        <div style={{ flex: 1, fontSize: 9, color: "#333", lineHeight: 1.4 }}>
          <div style={{ fontWeight: "bold", marginBottom: 1 }}>Catatan :</div>
          <div>1. Bukti pembayaran ini sah dengan paraf dan nama kasir serta stempel Telkomsel.</div>
          <div>2. Barang yang sudah dibeli tidak dapat ditukar atau dikembalikan</div>
          <div>3. Lembar 1 : Pelanggan</div>
          <div>4. Lembar 2 : Telkomsel</div>
        </div>
        {/* Date & Signature */}
        <div style={{ width: 205, flexShrink: 0, textAlign: "right" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "flex-end",
              gap: 4,
              marginBottom: 6,
            }}
          >
            <Underline
              value={data.tanggalHari ? `${data.tanggalHari} ${data.tanggalBulan}` : ""}
              minWidth={110}
            />
            <span style={{ whiteSpace: "nowrap" }}>20</span>
            <Underline value={data.tanggalTahun} minWidth={28} />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "flex-end",
              gap: 4,
              marginTop: 28,
            }}
          >
            <span>(</span>
            <Underline value="" minWidth={130} />
            <span>)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function KwitansiPreview({ data }: Props) {
  const [printMode, setPrintMode] = useState<PrintMode>("a5");

  return (
    <div className="flex flex-col items-center">
      {/* Pilihan Ukuran Cetak (disembunyikan saat print) */}
      <div className="no-print print:hidden w-full max-w-[210mm] mb-4 bg-white border border-gray-200 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="text-sm font-medium text-gray-700">
          Format Kertas Cetak:
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setPrintMode("a5")}
            className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors ${
              printMode === "a5"
                ? "bg-red-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            A5 Langsung (1 Lembar — 210 × 148 mm)
          </button>
          <button
            type="button"
            onClick={() => setPrintMode("a4-half")}
            className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors ${
              printMode === "a4-half"
                ? "bg-red-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            A4 Bagi 2 (2 Lembar: Pelanggan &amp; Telkomsel)
          </button>
        </div>
      </div>

      {/* Area Pratinjau & Cetak */}
      <div
        id="kwitansi-print-area"
        className="w-full flex justify-center overflow-x-auto pb-4 print:overflow-visible print:pb-0"
      >
        <div
          id="kwitansi-print"
          style={{
            backgroundColor: "#fff",
            boxShadow: "0 2px 16px rgba(0,0,0,0.15)",
            width: "210mm",
          }}
        >
          {printMode === "a5" ? (
            <KwitansiSheet data={data} heightMm={148} />
          ) : (
            <div>
              <KwitansiSheet data={data} copyLabel="Lembar 1 : Pelanggan" heightMm={147.5} />
              <div
                style={{
                  borderTop: "1px dashed #888",
                  width: "100%",
                  height: 0,
                }}
              />
              <KwitansiSheet data={data} copyLabel="Lembar 2 : Telkomsel" heightMm={147.5} />
            </div>
          )}
        </div>
      </div>

      <style>{`
        @page {
          size: ${printMode === "a5" ? "A5 landscape" : "A4 portrait"};
          margin: 0;
        }
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: #fff !important;
          }
          .no-print {
            display: none !important;
          }
          #kwitansi-print-area {
            display: block !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
          }
          #kwitansi-print {
            width: 210mm !important;
            margin: 0 !important;
            box-shadow: none !important;
          }
          .kwitansi-sheet {
            page-break-inside: avoid;
            break-inside: avoid;
          }
          #kwitansi-print img {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
}

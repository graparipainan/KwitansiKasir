import { KwitansiData } from "../types/kwitansi";

interface Props {
  data: KwitansiData;
}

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

function Underline({ value, minWidth = 180 }: { value?: string; minWidth?: number }) {
  return (
    <span
      style={{
        display: "inline-block",
        borderBottom: "1px solid #333",
        minWidth,
        padding: "0 2px",
        fontSize: 11,
      }}
    >
      {value || "\u00A0"}
    </span>
  );
}

export default function KwitansiPreview({ data }: Props) {
  const red = "#e30613";
  const fontSize = 11;

  return (
    <div className="flex justify-center">
      <div
        id="kwitansi-print"
        style={{
          width: 740,
          backgroundColor: "#fff",
          fontFamily: "Arial, sans-serif",
          fontSize,
          color: "#222",
          boxShadow: "0 2px 16px rgba(0,0,0,0.15)",
        }}
      >
        {/* HEADER — real <img> so it prints correctly (background-image won't print) */}
        <div style={{ position: "relative", height: 62, overflow: "hidden" }}>
          <img
            src="/telkomsel-header.png"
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
            textAlign: "center",
            fontSize: 20,
            fontWeight: "bold",
            padding: "8px 0 6px",
            letterSpacing: 1,
          }}
        >
          KUITANSI PEMBAYARAN
        </div>

        {/* MAIN CONTENT BOX */}
        <div
          style={{
            margin: "0 12px 10px",
            border: "1px solid #bbb",
            borderRadius: 4,
            padding: "8px 12px",
          }}
        >
          {/* Telah diterima dari */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 130 }}>Telah diterima dari</span>
            <span>:</span>
            <Underline value={data.terimaDari} minWidth={480} />
          </div>

          {/* Nama */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 130, paddingLeft: 16 }}>Nama</span>
            <span>:</span>
            <Underline value={data.nama} minWidth={480} />
          </div>

          {/* MSISDN */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 130, paddingLeft: 16 }}>MSISDN</span>
            <span>:</span>
            <span>08 -</span>
            <Underline value={data.msisdn} minWidth={450} />
          </div>

          {/* No. ICCID */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 130, paddingLeft: 16 }}>No. ICCID</span>
            <span>:</span>
            <span>6210 -</span>
            <Underline value={data.noIccid} minWidth={436} />
          </div>

          {/* No. Seri */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 6, gap: 4 }}>
            <span style={{ minWidth: 130, paddingLeft: 16 }}>No. Seri</span>
            <span>:</span>
            <Underline value={data.noSeriDari} minWidth={160} />
            <span style={{ margin: "0 4px" }}>sd.</span>
            <Underline value={data.noSeriSd} minWidth={160} />
            <span style={{ marginLeft: 8, whiteSpace: "nowrap" }}>Jumlah unit :</span>
            <Underline value={data.jumlahUnit} minWidth={60} />
          </div>

          {/* Untuk Pembayaran */}
          <div style={{ display: "flex", marginBottom: 6, gap: 4 }}>
            <span style={{ minWidth: 130 }}>Untuk Pembayaran</span>
            <span style={{ marginRight: 4 }}>:</span>
            {/* Left checkboxes */}
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: 3 }}>
                <Checkbox checked={data.pembayaran.tagihanKartuHalo} />
                <span>Tagihan KartuHalo</span>
              </div>
              <div style={{ marginBottom: 3 }}>
                <Checkbox checked={data.pembayaran.kartuHaloPsb} />
                <span>KartuHalo (PSB/GK/No. Pilih/No. Cantik)</span>
              </div>
              <div style={{ marginBottom: 3 }}>
                <Checkbox checked={data.pembayaran.pascabayar} />
                <span>Pascabayar (GK/Perdana/Vo. Nom.)</span>
              </div>
              <div style={{ marginBottom: 3 }}>
                <Checkbox checked={data.pembayaran.kartuPrabayar} />
                <span>Kartu Prabayar (GK/Perdana/Vo. Nom.)</span>
              </div>
              <div>
                <Checkbox checked={data.pembayaran.fitur} />
                <span>Fitur (CLIR/Print Bill/Lainnya)</span>
              </div>
            </div>
            {/* Right checkboxes */}
            <div style={{ width: 200, flexShrink: 0 }}>
              <div style={{ marginBottom: 3, display: "flex", alignItems: "flex-start" }}>
                <Checkbox checked={data.pembayaran.device} />
                <span style={{ marginRight: 4 }}>Device</span>
                <span style={{ marginRight: 4 }}>:</span>
                <div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 2, marginBottom: 2 }}>
                    <span>Jenis</span>
                    <Underline value={data.deviceJenis} minWidth={90} />
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 2 }}>
                    <span>Imei</span>
                    <Underline value={data.deviceImei} minWidth={97} />
                  </div>
                </div>
              </div>
              <div style={{ marginBottom: 3, display: "flex", alignItems: "flex-end", gap: 2 }}>
                <Checkbox checked={data.pembayaran.service} />
                <span style={{ marginRight: 4 }}>Service</span>
                <Underline value={data.serviceDetail} minWidth={100} />
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 2 }}>
                <Checkbox checked={data.pembayaran.lainnya} />
                <span style={{ marginRight: 4 }}>Lainnya</span>
                <Underline value={data.lainnyaDetail} minWidth={100} />
              </div>
            </div>
          </div>

          {/* Jumlah Transaksi */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 130 }}>Jumlah Transaksi</span>
            <span>:</span>
            <span>Rp.</span>
            <Underline value={data.jumlahTransaksi} minWidth={450} />
          </div>

          {/* Jenis Pembayaran */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 4, gap: 4 }}>
            <span style={{ minWidth: 130 }}>Jenis Pembayaran</span>
            <span style={{ marginRight: 4 }}>:</span>
            <Checkbox checked={data.jenisPembayaran === "tunai"} />
            <span style={{ marginRight: 8 }}>Tunai</span>
            <Checkbox checked={data.jenisPembayaran === "card"} />
            <span style={{ marginRight: 4 }}>Card No.</span>
            <Underline
              value={
                data.jenisPembayaran === "card"
                  ? [data.cardNo1, data.cardNo2, data.cardNo3, data.cardNo4].filter(Boolean).join(" - ")
                  : ""
              }
              minWidth={120}
            />
            <span style={{ marginLeft: 4, marginRight: 4 }}>-</span>
            <span style={{ marginRight: 4 }}>-</span>
            <span style={{ marginRight: 4 }}>-</span>
            <Checkbox checked={data.jenisPembayaran === "transfer"} />
            <span style={{ marginRight: 4 }}>Transfer/Cek/BG. No.</span>
            <Underline value={data.jenisPembayaran === "transfer" ? data.transferNo : ""} minWidth={100} />
          </div>

          {/* Terbilang */}
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 2, gap: 4 }}>
            <span style={{ minWidth: 130 }}>Terbilang</span>
            <span>:</span>
            <Underline value={data.terbilang} minWidth={480} />
          </div>
          <div style={{ display: "flex", marginLeft: 140 }}>
            <Underline value="" minWidth={486} />
          </div>
        </div>

        {/* FOOTER */}
        <div style={{ margin: "0 12px 12px", display: "flex", gap: 12 }}>
          {/* Catatan */}
          <div style={{ flex: 1, fontSize: 9, color: "#333" }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Catatan :</div>
            <div>1. Bukti pembayaran ini sah dengan paraf dan nama kasir serta stempel Telkomsel.</div>
            <div>2. Barang yang sudah dibeli tidak dapat ditukar atau dikembalikan</div>
            <div>3. Lembar 1 : Pelanggan</div>
            <div>4. Lembar 2 : Telkomsel</div>
          </div>
          {/* Date & Signature */}
          <div style={{ width: 200, flexShrink: 0, textAlign: "right" }}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "flex-end", gap: 4, marginBottom: 8 }}>
              <Underline value={data.tanggalHari ? `${data.tanggalHari} ${data.tanggalBulan}` : ""} minWidth={100} />
              <span style={{ whiteSpace: "nowrap" }}>20</span>
              <Underline value={data.tanggalTahun} minWidth={30} />
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "flex-end", gap: 4, marginTop: 28 }}>
              <span>(</span>
              <Underline value="" minWidth={120} />
              <span>)</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body * {
            visibility: hidden;
          }
          #kwitansi-print, #kwitansi-print * {
            visibility: visible;
          }
          #kwitansi-print {
            position: fixed;
            left: 0;
            top: 0;
            width: 100%;
            box-shadow: none !important;
          }
          #kwitansi-print img {
            display: block !important;
            visibility: visible !important;
          }
        }
      `}</style>
    </div>
  );
}

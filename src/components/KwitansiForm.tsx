import { KwitansiData } from "../types/kwitansi";

interface Props {
  data: KwitansiData;
  onChange: (data: KwitansiData) => void;
  onPreview: () => void;
}

export default function KwitansiForm({ data, onChange, onPreview }: Props) {
  const set = (field: keyof KwitansiData, value: string | boolean) => {
    onChange({ ...data, [field]: value });
  };

  const setPembayaran = (field: keyof KwitansiData["pembayaran"], value: boolean) => {
    onChange({ ...data, pembayaran: { ...data.pembayaran, [field]: value } });
  };

  const inputClass =
    "w-full border border-gray-300 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-red-400";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const sectionClass = "bg-white rounded-lg shadow p-5 mb-4";

  return (
    <div>
      <div className={sectionClass}>
        <h2 className="text-base font-bold text-red-600 mb-4 border-b pb-2">Data Kuitansi</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Nomor Kuitansi</label>
            <input className={inputClass} value={data.nomor} onChange={(e) => set("nomor", e.target.value)} placeholder="Nomor" />
          </div>
          <div>
            <label className={labelClass}>Telah Diterima Dari</label>
            <input className={inputClass} value={data.terimaDari} onChange={(e) => set("terimaDari", e.target.value)} placeholder="Nama perusahaan / instansi" />
          </div>
          <div>
            <label className={labelClass}>Nama</label>
            <input className={inputClass} value={data.nama} onChange={(e) => set("nama", e.target.value)} placeholder="Nama lengkap" />
          </div>
          <div>
            <label className={labelClass}>MSISDN (setelah 08)</label>
            <div className="flex items-center gap-1">
              <span className="text-sm text-gray-600 whitespace-nowrap">08 -</span>
              <input className={inputClass} value={data.msisdn} onChange={(e) => set("msisdn", e.target.value)} placeholder="xxxxxxxxxxx" />
            </div>
          </div>
          <div>
            <label className={labelClass}>No. ICCID (setelah 6210)</label>
            <div className="flex items-center gap-1">
              <span className="text-sm text-gray-600 whitespace-nowrap">6210 -</span>
              <input className={inputClass} value={data.noIccid} onChange={(e) => set("noIccid", e.target.value)} placeholder="xxxxxxxxxxxxxxx" />
            </div>
          </div>
          <div>
            <label className={labelClass}>Jumlah Unit</label>
            <input className={inputClass} value={data.jumlahUnit} onChange={(e) => set("jumlahUnit", e.target.value)} placeholder="Jumlah" />
          </div>
          <div>
            <label className={labelClass}>No. Seri (dari)</label>
            <input className={inputClass} value={data.noSeriDari} onChange={(e) => set("noSeriDari", e.target.value)} placeholder="No. Seri awal" />
          </div>
          <div>
            <label className={labelClass}>No. Seri (s.d.)</label>
            <input className={inputClass} value={data.noSeriSd} onChange={(e) => set("noSeriSd", e.target.value)} placeholder="No. Seri akhir" />
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h2 className="text-base font-bold text-red-600 mb-4 border-b pb-2">Untuk Pembayaran</h2>
        <div className="grid grid-cols-2 gap-x-8 gap-y-3">
          <div className="space-y-3">
            {[
              { key: "tagihanKartuHalo" as const, label: "Tagihan KartuHalo" },
              { key: "kartuHaloPsb" as const, label: "KartuHalo (PSB/GK/No. Pilih/No. Cantik)" },
              { key: "pascabayar" as const, label: "Pascabayar (GK/Perdana/Vo. Nom.)" },
              { key: "kartuPrabayar" as const, label: "Kartu Prabayar (GK/Perdana/Vo. Nom.)" },
              { key: "fitur" as const, label: "Fitur (CLIR/Print Bill/Lainnya)" },
            ].map(({ key, label }) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-red-600"
                  checked={data.pembayaran[key]}
                  onChange={(e) => setPembayaran(key, e.target.checked)}
                />
                <span className="text-sm text-gray-700">{label}</span>
              </label>
            ))}
          </div>
          <div className="space-y-3">
            <div>
              <label className="flex items-center gap-2 cursor-pointer mb-1">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-red-600"
                  checked={data.pembayaran.device}
                  onChange={(e) => setPembayaran("device", e.target.checked)}
                />
                <span className="text-sm font-medium text-gray-700">Device</span>
              </label>
              {data.pembayaran.device && (
                <div className="pl-6 space-y-2">
                  <div>
                    <label className="text-xs text-gray-500">Jenis</label>
                    <input className={inputClass} value={data.deviceJenis} onChange={(e) => set("deviceJenis", e.target.value)} placeholder="Jenis device" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">IMEI</label>
                    <input className={inputClass} value={data.deviceImei} onChange={(e) => set("deviceImei", e.target.value)} placeholder="Nomor IMEI" />
                  </div>
                </div>
              )}
            </div>
            <div>
              <label className="flex items-center gap-2 cursor-pointer mb-1">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-red-600"
                  checked={data.pembayaran.service}
                  onChange={(e) => setPembayaran("service", e.target.checked)}
                />
                <span className="text-sm font-medium text-gray-700">Service</span>
              </label>
              {data.pembayaran.service && (
                <div className="pl-6">
                  <input className={inputClass} value={data.serviceDetail} onChange={(e) => set("serviceDetail", e.target.value)} placeholder="Keterangan service" />
                </div>
              )}
            </div>
            <div>
              <label className="flex items-center gap-2 cursor-pointer mb-1">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-red-600"
                  checked={data.pembayaran.lainnya}
                  onChange={(e) => setPembayaran("lainnya", e.target.checked)}
                />
                <span className="text-sm font-medium text-gray-700">Lainnya</span>
              </label>
              {data.pembayaran.lainnya && (
                <div className="pl-6">
                  <input className={inputClass} value={data.lainnyaDetail} onChange={(e) => set("lainnyaDetail", e.target.value)} placeholder="Keterangan lainnya" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h2 className="text-base font-bold text-red-600 mb-4 border-b pb-2">Jumlah & Pembayaran</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Jumlah Transaksi</label>
            <div className="flex items-center gap-1">
              <span className="text-sm text-gray-600">Rp.</span>
              <input
                className={inputClass}
                value={data.jumlahTransaksi}
                onChange={(e) => set("jumlahTransaksi", e.target.value)}
                placeholder="0"
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Terbilang</label>
            <input className={inputClass} value={data.terbilang} onChange={(e) => set("terbilang", e.target.value)} placeholder="Terbilang dalam huruf" />
          </div>
        </div>

        <div className="mt-4">
          <label className={labelClass}>Jenis Pembayaran</label>
          <div className="flex flex-wrap gap-4 mt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="jenisPembayaran"
                className="accent-red-600"
                checked={data.jenisPembayaran === "tunai"}
                onChange={() => set("jenisPembayaran", "tunai")}
              />
              <span className="text-sm text-gray-700">Tunai</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="jenisPembayaran"
                className="accent-red-600"
                checked={data.jenisPembayaran === "card"}
                onChange={() => set("jenisPembayaran", "card")}
              />
              <span className="text-sm text-gray-700">Card No.</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="jenisPembayaran"
                className="accent-red-600"
                checked={data.jenisPembayaran === "transfer"}
                onChange={() => set("jenisPembayaran", "transfer")}
              />
              <span className="text-sm text-gray-700">Transfer/Cek/BG. No.</span>
            </label>
          </div>

          {data.jenisPembayaran === "card" && (
            <div className="mt-3 flex items-center gap-2">
              <input className="border border-gray-300 rounded px-2 py-1.5 text-sm w-20 focus:outline-none focus:border-red-400" value={data.cardNo1} onChange={(e) => set("cardNo1", e.target.value)} maxLength={4} placeholder="xxxx" />
              <span>-</span>
              <input className="border border-gray-300 rounded px-2 py-1.5 text-sm w-20 focus:outline-none focus:border-red-400" value={data.cardNo2} onChange={(e) => set("cardNo2", e.target.value)} maxLength={4} placeholder="xxxx" />
              <span>-</span>
              <input className="border border-gray-300 rounded px-2 py-1.5 text-sm w-20 focus:outline-none focus:border-red-400" value={data.cardNo3} onChange={(e) => set("cardNo3", e.target.value)} maxLength={4} placeholder="xxxx" />
              <span>-</span>
              <input className="border border-gray-300 rounded px-2 py-1.5 text-sm w-20 focus:outline-none focus:border-red-400" value={data.cardNo4} onChange={(e) => set("cardNo4", e.target.value)} maxLength={4} placeholder="xxxx" />
            </div>
          )}
          {data.jenisPembayaran === "transfer" && (
            <div className="mt-3">
              <input className={inputClass} value={data.transferNo} onChange={(e) => set("transferNo", e.target.value)} placeholder="Nomor Transfer/Cek/BG" />
            </div>
          )}
        </div>
      </div>

      <div className={sectionClass}>
        <h2 className="text-base font-bold text-red-600 mb-4 border-b pb-2">Tanggal</h2>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Tanggal</label>
            <input className={inputClass} value={data.tanggalHari} onChange={(e) => set("tanggalHari", e.target.value)} placeholder="dd" maxLength={2} />
          </div>
          <div>
            <label className={labelClass}>Bulan</label>
            <input className={inputClass} value={data.tanggalBulan} onChange={(e) => set("tanggalBulan", e.target.value)} placeholder="Nama bulan" />
          </div>
          <div>
            <label className={labelClass}>Tahun (setelah 20)</label>
            <input className={inputClass} value={data.tanggalTahun} onChange={(e) => set("tanggalTahun", e.target.value)} placeholder="xx" maxLength={2} />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onPreview}
          className="px-8 py-3 bg-red-600 text-white rounded-lg font-bold text-base hover:bg-red-700 transition-colors shadow"
        >
          Lihat Preview Kuitansi →
        </button>
      </div>
    </div>
  );
}

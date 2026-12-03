export interface KwitansiData {
  nomor: string;
  terimaDari: string;
  nama: string;
  msisdn: string;
  noIccid: string;
  noSeriDari: string;
  noSeriSd: string;
  jumlahUnit: string;
  pembayaran: {
    tagihanKartuHalo: boolean;
    kartuHaloPsb: boolean;
    pascabayar: boolean;
    kartuPrabayar: boolean;
    fitur: boolean;
    device: boolean;
    service: boolean;
    lainnya: boolean;
  };
  deviceJenis: string;
  deviceImei: string;
  serviceDetail: string;
  lainnyaDetail: string;
  jumlahTransaksi: string;
  jenisPembayaran: "tunai" | "card" | "transfer" | "";
  cardNo1: string;
  cardNo2: string;
  cardNo3: string;
  cardNo4: string;
  transferNo: string;
  terbilang: string;
  tanggalHari: string;
  tanggalBulan: string;
  tanggalTahun: string;
}

export const defaultKwitansiData: KwitansiData = {
  nomor: "",
  terimaDari: "",
  nama: "",
  msisdn: "",
  noIccid: "",
  noSeriDari: "",
  noSeriSd: "",
  jumlahUnit: "",
  pembayaran: {
    tagihanKartuHalo: false,
    kartuHaloPsb: false,
    pascabayar: false,
    kartuPrabayar: false,
    fitur: false,
    device: false,
    service: false,
    lainnya: false,
  },
  deviceJenis: "",
  deviceImei: "",
  serviceDetail: "",
  lainnyaDetail: "",
  jumlahTransaksi: "",
  jenisPembayaran: "",
  cardNo1: "",
  cardNo2: "",
  cardNo3: "",
  cardNo4: "",
  transferNo: "",
  terbilang: "",
  tanggalHari: "",
  tanggalBulan: "",
  tanggalTahun: "",
};

export type UnitStatus = "Normal" | "Warning" | "Service Due" | "Service Overdue";

export interface UnitData {
  id: number;
  nomorSeri: string;
  namaUnit: string;
  provinsi: string;
  namaDinas: string;
  namaGapoktan: string;
  unitLocation: string;
  status: UnitStatus;
  // Detail
  tipeUnit: string;
  noRangka: string;
  noMesin: string;
  tipeGPS: string;
  noGPS: string;
  location: string;
  // Dinas detail
  picDinas: string;
  contactPIC: string;
  kabKota: string;
  alamat: string;
  // Gapoktan detail
  picGapoktan: string;
  contactGapoktan: string;
  // Service
  totalHourMeter: number;
  hoursSinceLastService: number;
  nextService: number;
  servicePercentage: number;
  serviceHistory: { name: string; date: string; hourMeter: number }[];
}

export const mockUnits: UnitData[] = [
  {
    id: 1, nomorSeri: "CR-1-23", namaUnit: "AJ-CRX498", provinsi: "Aceh",
    namaDinas: "Dinas Pertanian Aceh Tenggara", namaGapoktan: "Tani Makmur",
    unitLocation: "Sukamulya, Sumedang, Jawa Barat", status: "Normal",
    tipeUnit: "Crawler", noRangka: "1234", noMesin: "5678", tipeGPS: "Oneway", noGPS: "u2345678",
    location: "Sukamulya, Sumedang, Jawa Barat",
    picDinas: "Riskan, Sp., MM", contactPIC: "08123456789", kabKota: "Aceh Tenggara",
    alamat: "Jl. Aceh Tenggara No. 18",
    picGapoktan: "Suwarno", contactGapoktan: "08987654321",
    totalHourMeter: 470, hoursSinceLastService: 270, nextService: 300, servicePercentage: 90,
    serviceHistory: [
      { name: "50 Hours Meter Service", date: "01/01/2026", hourMeter: 55 },
      { name: "100 Hours Meter Service", date: "06/01/2026", hourMeter: 100 },
      { name: "200 Hours Meter Service", date: "20/01/2026", hourMeter: 200 },
    ],
  },
  {
    id: 2, nomorSeri: "CR-1-24", namaUnit: "AJ-CRX498", provinsi: "Aceh",
    namaDinas: "Dinas Pertanian Aceh Tenggara", namaGapoktan: "Tani Makmur",
    unitLocation: "Sukamulya, Sumedang, Jawa Barat", status: "Warning",
    tipeUnit: "Crawler", noRangka: "1235", noMesin: "5679", tipeGPS: "Oneway", noGPS: "u2345679",
    location: "Sukamulya, Sumedang, Jawa Barat",
    picDinas: "Riskan, Sp., MM", contactPIC: "08123456789", kabKota: "Aceh Tenggara",
    alamat: "Jl. Aceh Tenggara No. 18",
    picGapoktan: "Suwarno", contactGapoktan: "08987654321",
    totalHourMeter: 380, hoursSinceLastService: 180, nextService: 200, servicePercentage: 75,
    serviceHistory: [
      { name: "50 Hours Meter Service", date: "15/12/2025", hourMeter: 50 },
      { name: "100 Hours Meter Service", date: "01/01/2026", hourMeter: 100 },
    ],
  },
  {
    id: 3, nomorSeri: "CR-1-25", namaUnit: "AJ-CRX498", provinsi: "Aceh",
    namaDinas: "Dinas Pertanian Aceh Tenggara", namaGapoktan: "Tani Makmur",
    unitLocation: "Sukamulya, Sumedang, Jawa Barat", status: "Service Due",
    tipeUnit: "Crawler", noRangka: "1236", noMesin: "5680", tipeGPS: "Oneway", noGPS: "u2345680",
    location: "Sukamulya, Sumedang, Jawa Barat",
    picDinas: "Riskan, Sp., MM", contactPIC: "08123456789", kabKota: "Aceh Tenggara",
    alamat: "Jl. Aceh Tenggara No. 18",
    picGapoktan: "Suwarno", contactGapoktan: "08987654321",
    totalHourMeter: 520, hoursSinceLastService: 320, nextService: 300, servicePercentage: 100,
    serviceHistory: [
      { name: "50 Hours Meter Service", date: "10/11/2025", hourMeter: 50 },
    ],
  },
  {
    id: 4, nomorSeri: "CR-1-26", namaUnit: "AJ-CRX498", provinsi: "Aceh",
    namaDinas: "Dinas Pertanian Aceh Tenggara", namaGapoktan: "Tani Makmur",
    unitLocation: "Sukamulya, Sumedang, Jawa Barat", status: "Service Overdue",
    tipeUnit: "Crawler", noRangka: "1237", noMesin: "5681", tipeGPS: "Oneway", noGPS: "u2345681",
    location: "Sukamulya, Sumedang, Jawa Barat",
    picDinas: "Riskan, Sp., MM", contactPIC: "08123456789", kabKota: "Aceh Tenggara",
    alamat: "Jl. Aceh Tenggara No. 18",
    picGapoktan: "Suwarno", contactGapoktan: "08987654321",
    totalHourMeter: 650, hoursSinceLastService: 450, nextService: 300, servicePercentage: 100,
    serviceHistory: [
      { name: "50 Hours Meter Service", date: "01/10/2025", hourMeter: 55 },
      { name: "100 Hours Meter Service", date: "20/10/2025", hourMeter: 100 },
    ],
  },
];

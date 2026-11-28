// provinces.js — Indonesia's most populous provinces, mid-2024.
// Population, area and density are the BPS mid-2024 estimates as published
// in the provinces table (Wikipedia, citing BPS); the rest of the 38
// provinces are listed by name on the Regions page. Figures are rounded
// to the nearest hundred people in the source table.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', island: 'Java', population: 50345200, area: 37045, density: 1359 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', population: 41800000, area: 48056, density: 876 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', population: 37892300, area: 34337, density: 1104 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', population: 15588500, area: 72461, density: 215 },
  { name: 'Banten', capital: 'Serang', island: 'Java', population: 12200000, area: 9662, density: 1263 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', population: 10684900, area: 661, density: 16165 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', population: 9550000, area: 46717, density: 204 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', population: 9419600, area: 33570, density: 281 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', population: 8837300, area: 86772, density: 102 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', population: 6728100, area: 89936, density: 75 },
  { name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', population: 5836200, area: 42120, density: 139 },
  { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', population: 5554800, area: 56835, density: 98 },
  { name: 'Bali', capital: 'Denpasar', island: 'Bali', population: 4400000, area: 5780, density: 761 },
  { name: 'West Kalimantan', capital: 'Pontianak', island: 'Kalimantan', population: 5700000, area: 147307, density: 39 },
  { name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', population: 3800000, area: 127346, density: 30 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', island: 'Kalimantan', population: 4300000, area: 37530, density: 115 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', island: 'Java', population: 3759500, area: 3171, density: 1186 },
  { name: 'Jambi', capital: 'Jambi', island: 'Sumatra', population: 3724300, area: 49027, density: 76 },
];

export const PROVINCE_SOURCE = 'BPS mid-2024 estimates (provinces table, citing BPS)';
export const NATIONAL_POPULATION_2024 = 281603799;

// Share of the national population held by one province, in percent.
export function shareOfNational(province) {
  return (province.population / NATIONAL_POPULATION_2024) * 100;
}

// The five largest provinces, for the donut chart on the Regions page.
export function topFive() {
  return [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5);
}

export function findProvince(name) {
  return PROVINCES.find((p) => p.name.toLowerCase() === String(name).toLowerCase());
}

export type ProductCategoryId =
  | 'all'
  | 'DINNERWARE'
  | 'MUG_CUP'
  | 'TEA_SET'
  | 'VASE_DECOR';

export type QuarterFilter = 'all' | 'Q1' | 'Q2' | 'Q3' | 'Q4';

export type MetricMode = 'value' | 'volume';

export interface CategoryMeta {
  id: Exclude<ProductCategoryId, 'all'>;
  name: string;
  shortName: string;
  hsCode: string;
  color: string;
  bgSoft: string;
  textColor: string;
}

export interface CountryMeta {
  code: string;
  name: string;
  region: 'Bắc Mỹ' | 'Châu Á' | 'Châu Âu' | 'Châu Đại Dương';
  flag: string;
  color: string;
  preferredStyle: string;
  preferredColors: string;
  tariffNote: string;
  vnAdvantage: string;
  tierLabel: 'Tier 1 - High Potential' | 'Tier 2 - Growing';
}

export interface TradeFactRecord {
  year: number;
  quarter: Exclude<QuarterFilter, 'all'>;
  countryCode: string;
  categoryId: Exclude<ProductCategoryId, 'all'>;
  importValueUsdM: number; // Triệu USD (Kim ngạch XK gốm sứ VN sang thị trường)
  importVolumeTons: number; // Tấn ước tính
  searchInterestIndex: number; // Google Trends score
  vietnamSharePct: number; // Thị phần XK gốm sứ VN (%)
  avgUnitPriceUsdKg: number; // Đơn giá bình quân USD/kg
}

export interface CompetitorShare {
  countryCode: string;
  origins: {
    name: string;
    sharePct: number;
    color: string;
  }[];
}

export const PRODUCT_CATEGORIES: CategoryMeta[] = [
  {
    id: 'DINNERWARE',
    name: 'Bát đĩa bàn ăn',
    shortName: 'Bát đĩa bàn ăn',
    hsCode: 'HS 6912',
    color: '#4F46E5',
    bgSoft: 'bg-indigo-50',
    textColor: 'text-indigo-700',
  },
  {
    id: 'MUG_CUP',
    name: 'Ly cốc sứ',
    shortName: 'Ly cốc sứ',
    hsCode: 'HS 6911',
    color: '#0284C7',
    bgSoft: 'bg-sky-50',
    textColor: 'text-sky-700',
  },
  {
    id: 'TEA_SET',
    name: 'Bộ ấm chén',
    shortName: 'Bộ ấm chén',
    hsCode: 'HS 6911',
    color: '#0D9488',
    bgSoft: 'bg-teal-50',
    textColor: 'text-teal-700',
  },
  {
    id: 'VASE_DECOR',
    name: 'Lọ hoa mỹ nghệ',
    shortName: 'Lọ hoa mỹ nghệ',
    hsCode: 'HS 6913',
    color: '#64748B',
    bgSoft: 'bg-slate-100',
    textColor: 'text-slate-700',
  },
];

export const COUNTRIES: CountryMeta[] = [
  {
    code: 'USA',
    name: 'Hoa Kỳ',
    region: 'Bắc Mỹ',
    flag: 'USA',
    color: '#4338CA',
    preferredStyle: 'Hiện đại (68.9%), Thủ công mộc mạc (20.0%)',
    preferredColors: 'Trắng (37.2%), Kem tự nhiên (11.3%), Xanh Cobalt (8.6%)',
    tariffNote: 'Tổng NK gốm sứ toàn cầu $2.02 tỷ USD (2023); lũy kế NK từ VN 2019–2023 đạt $366.56M',
    vnAdvantage: 'Thị trường số 1 tuyệt đối (35.60% thị phần XK gốm sứ VN), Google Trends 13.93',
    tierLabel: 'Tier 1 - High Potential',
  },
  {
    code: 'IND',
    name: 'Ấn Độ',
    region: 'Châu Á',
    flag: 'IND',
    color: '#4F46E5',
    preferredStyle: 'Hiện đại, Bát đĩa bàn ăn (ceramic)',
    preferredColors: 'Trắng, Kem, Họa tiết hiện đại',
    tariffNote: 'CAGR 2019–2023 đạt +47.62%/năm — thị trường tăng trưởng nhanh nhất',
    vnAdvantage: 'Điểm tìm kiếm Bát đĩa bàn ăn dẫn đầu (28.37, tăng +32.18% H2/H1)',
    tierLabel: 'Tier 2 - Growing',
  },
  {
    code: 'GBR',
    name: 'Anh',
    region: 'Châu Âu',
    flag: 'GBR',
    color: '#6366F1',
    preferredStyle: 'Truyền thống pha Hiện đại, Bộ ấm trà & Bát đĩa',
    preferredColors: 'Trắng sứ, Xanh lam cổ điển',
    tariffNote: 'UKVFTA miễn giảm thuế quan cho gốm sứ xuất xứ Việt Nam',
    vnAdvantage: 'Thị trường lớn thứ 2 (9.56% thị phần, $15.34M năm 2023)',
    tierLabel: 'Tier 2 - Growing',
  },
  {
    code: 'ITA',
    name: 'Ý',
    region: 'Châu Âu',
    flag: 'ITA',
    color: '#0284C7',
    preferredStyle: 'Nghệ thuật, Lọ hoa & Đĩa trang trí',
    preferredColors: 'Trắng kem, Men rạn, Xanh Cobalt',
    tariffNote: 'EVFTA ưu đãi thuế 0% với C/O EUR.1',
    vnAdvantage: 'Kim ngạch $9.07M (5.65% thị phần), điểm tiềm năng 52.53',
    tierLabel: 'Tier 2 - Growing',
  },
  {
    code: 'KOR',
    name: 'Hàn Quốc',
    region: 'Châu Á',
    flag: 'KOR',
    color: '#0D9488',
    preferredStyle: 'Tối giản trẻ trung, Ly cốc & Bát đĩa Home Café',
    preferredColors: 'Be mờ, Trắng sữa, Pastel',
    tariffNote: 'VKFTA & RCEP thuế suất ưu đãi 0%–2%',
    vnAdvantage: 'Tăng trưởng dương mạnh (+9.65% CAGR 2019–2023), $3.19M năm 2023',
    tierLabel: 'Tier 2 - Growing',
  },
  {
    code: 'NLD',
    name: 'Hà Lan',
    region: 'Châu Âu',
    flag: 'NLD',
    color: '#38BDF8',
    preferredStyle: 'Hiện đại, Tối giản Bắc Âu',
    preferredColors: 'Trắng tinh, Xám đá, Xanh lam',
    tariffNote: 'Cửa ngõ phân phối EU qua cảng Rotterdam, EVFTA 0%',
    vnAdvantage: 'Kim ngạch lớn ($11.98M, chiếm 7.46% thị phần XK VN)',
    tierLabel: 'Tier 2 - Growing',
  },
  {
    code: 'AUS',
    name: 'Úc',
    region: 'Châu Đại Dương',
    flag: 'AUS',
    color: '#14B8A6',
    preferredStyle: 'Thủ công bền vững, Đồ trang trí & Gia dụng',
    preferredColors: 'Đất nung, Màu tự nhiên, Xanh biển',
    tariffNote: 'AANZFTA & CPTPP: thuế suất nhập khẩu 0%',
    vnAdvantage: 'Kim ngạch $9.52M (5.93% thị phần), điểm tiềm năng 49.85',
    tierLabel: 'Tier 2 - Growing',
  },
  {
    code: 'DNK',
    name: 'Đan Mạch',
    region: 'Châu Âu',
    flag: 'DNK',
    color: '#64748B',
    preferredStyle: 'Tối giản Bắc Âu (Scandinavian)',
    preferredColors: 'Trắng, Kem, Xám nhạt',
    tariffNote: 'EVFTA ưu đãi 0%, yêu cầu tiêu chuẩn an toàn chì/cadimi',
    vnAdvantage: 'Duy trì tăng trưởng dương +1.56% CAGR ($4.02M năm 2023)',
    tierLabel: 'Tier 2 - Growing',
  },
  {
    code: 'CHN',
    name: 'Trung Quốc',
    region: 'Châu Á',
    flag: 'CHN',
    color: '#94A3B8',
    preferredStyle: 'Thủ công mỹ nghệ, Bộ ấm chén cao cấp',
    preferredColors: 'Men ngọc, Men rạn, Nâu đất',
    tariffNote: 'ACFTA ưu đãi thuế, nhu cầu dòng gốm thủ công đặc thù',
    vnAdvantage: 'CAGR +15.40%/năm, kim ngạch $1.78M năm 2023',
    tierLabel: 'Tier 2 - Growing',
  },
  {
    code: 'FRA',
    name: 'Pháp',
    region: 'Châu Âu',
    flag: 'FRA',
    color: '#818CF8',
    preferredStyle: 'Thủ công nghệ thuật, Bát đĩa & Lọ hoa',
    preferredColors: 'Trắng kem, Xanh Olive, Men rạn',
    tariffNote: 'EVFTA thuế 0%, Google Trends Bát đĩa tăng +78.95% (H2/H1)',
    vnAdvantage: 'Kim ngạch $12.66M (7.89% thị phần), CAGR dương +1.68%',
    tierLabel: 'Tier 2 - Growing',
  },
  {
    code: 'JPN',
    name: 'Nhật Bản',
    region: 'Châu Á',
    flag: 'JPN',
    color: '#0F766E',
    preferredStyle: 'Tối giản (Wabi-sabi), Bộ ấm chén & Bát đĩa',
    preferredColors: 'Men tro tự nhiên, Trắng sứ',
    tariffNote: 'VJEPA & CPTPP: thuế nhập khẩu 0%',
    vnAdvantage: 'Trends Bát đĩa tăng +195.98%, Ấm chén +112.74%, Lọ hoa +106.78%',
    tierLabel: 'Tier 2 - Growing',
  },
  {
    code: 'ESP',
    name: 'Tây Ban Nha',
    region: 'Châu Âu',
    flag: 'ESP',
    color: '#475569',
    preferredStyle: 'Hiện đại, Đồ gia dụng & Trang trí',
    preferredColors: 'Trắng, Terracotta, Xanh Cobalt',
    tariffNote: 'EVFTA thuế 0%, tăng trưởng ổn định hậu COVID-19',
    vnAdvantage: 'Kim ngạch $2.87M năm 2023, CAGR +4.18%/năm',
    tierLabel: 'Tier 2 - Growing',
  },
];

export const COMPETITOR_SHARES: CompetitorShare[] = [
  {
    countryCode: 'USA',
    origins: [
      { name: 'Trung Quốc', sharePct: 46.2, color: '#64748B' },
      { name: 'Mexico & EU', sharePct: 21.8, color: '#94A3B8' },
      { name: 'Việt Nam', sharePct: 11.4, color: '#4F46E5' },
      { name: 'Thái Lan', sharePct: 8.1, color: '#0D9488' },
      { name: 'Khác', sharePct: 12.5, color: '#CBD5E1' },
    ],
  },
  {
    countryCode: 'GBR',
    origins: [
      { name: 'Trung Quốc', sharePct: 42.1, color: '#64748B' },
      { name: 'EU (BĐN/Đức)', sharePct: 29.5, color: '#94A3B8' },
      { name: 'Việt Nam', sharePct: 10.8, color: '#4F46E5' },
      { name: 'Thái Lan', sharePct: 6.4, color: '#0D9488' },
      { name: 'Khác', sharePct: 11.2, color: '#CBD5E1' },
    ],
  },
  {
    countryCode: 'FRA',
    origins: [
      { name: 'Nội khối EU (Ý/TBN/BĐN)', sharePct: 48.5, color: '#94A3B8' },
      { name: 'Trung Quốc', sharePct: 28.4, color: '#64748B' },
      { name: 'Việt Nam', sharePct: 8.9, color: '#4F46E5' },
      { name: 'Thái Lan', sharePct: 4.8, color: '#0D9488' },
      { name: 'Khác', sharePct: 9.4, color: '#CBD5E1' },
    ],
  },
  {
    countryCode: 'KOR',
    origins: [
      { name: 'Trung Quốc', sharePct: 49.0, color: '#64748B' },
      { name: 'Nhật Bản & EU', sharePct: 20.5, color: '#94A3B8' },
      { name: 'Việt Nam', sharePct: 15.2, color: '#4F46E5' },
      { name: 'Thái Lan', sharePct: 6.8, color: '#0D9488' },
      { name: 'Khác', sharePct: 8.5, color: '#CBD5E1' },
    ],
  },
  {
    countryCode: 'AUS',
    origins: [
      { name: 'Trung Quốc', sharePct: 44.8, color: '#64748B' },
      { name: 'Việt Nam', sharePct: 16.5, color: '#4F46E5' },
      { name: 'EU & Anh', sharePct: 15.9, color: '#94A3B8' },
      { name: 'Thái Lan', sharePct: 9.3, color: '#0D9488' },
      { name: 'Khác', sharePct: 13.5, color: '#CBD5E1' },
    ],
  },
  {
    countryCode: 'JPN',
    origins: [
      { name: 'Trung Quốc', sharePct: 41.5, color: '#64748B' },
      { name: 'Việt Nam', sharePct: 22.6, color: '#4F46E5' },
      { name: 'Thái Lan', sharePct: 14.3, color: '#0D9488' },
      { name: 'EU & Anh', sharePct: 10.2, color: '#94A3B8' },
      { name: 'Khác', sharePct: 11.4, color: '#CBD5E1' },
    ],
  },
];

export const AVAILABLE_YEARS = [2019, 2020, 2021, 2022, 2023] as const;

interface CountryBaseline {
  val2023UsdM: number; // Exact 2023 value from report
  reportedShare2023Pct: number; // Exact 2023 share (%) in report
  cagr1923Pct: number; // Exact CAGR 2019-2023 (%)
  searchScore: number; // Exact Google Trends average score
  potentialScore: number; // Exact market_potential_score
  categoryWeights: Record<Exclude<ProductCategoryId, 'all'>, number>;
  unitPriceUsdKg: number;
}

const COUNTRY_BASELINES: Record<string, CountryBaseline> = {
  USA: {
    val2023UsdM: 57.14,
    reportedShare2023Pct: 35.60,
    cagr1923Pct: -4.39,
    searchScore: 13.93,
    potentialScore: 80.32,
    categoryWeights: { MUG_CUP: 0.35, TEA_SET: 0.25, VASE_DECOR: 0.22, DINNERWARE: 0.18 },
    unitPriceUsdKg: 4.85,
  },
  IND: {
    val2023UsdM: 1.61,
    reportedShare2023Pct: 1.01,
    cagr1923Pct: 47.62,
    searchScore: 9.70,
    potentialScore: 57.93,
    categoryWeights: { DINNERWARE: 0.42, VASE_DECOR: 0.24, MUG_CUP: 0.20, TEA_SET: 0.14 },
    unitPriceUsdKg: 4.20,
  },
  GBR: {
    val2023UsdM: 15.34,
    reportedShare2023Pct: 9.56,
    cagr1923Pct: -5.66,
    searchScore: 9.70,
    potentialScore: 54.64,
    categoryWeights: { TEA_SET: 0.34, DINNERWARE: 0.30, MUG_CUP: 0.20, VASE_DECOR: 0.16 },
    unitPriceUsdKg: 5.25,
  },
  ITA: {
    val2023UsdM: 9.07,
    reportedShare2023Pct: 5.65,
    cagr1923Pct: -1.55,
    searchScore: 9.70,
    potentialScore: 52.53,
    categoryWeights: { VASE_DECOR: 0.36, DINNERWARE: 0.31, MUG_CUP: 0.19, TEA_SET: 0.14 },
    unitPriceUsdKg: 5.60,
  },
  KOR: {
    val2023UsdM: 3.19,
    reportedShare2023Pct: 1.99,
    cagr1923Pct: 9.65,
    searchScore: 9.70,
    potentialScore: 52.16,
    categoryWeights: { MUG_CUP: 0.36, DINNERWARE: 0.31, VASE_DECOR: 0.20, TEA_SET: 0.13 },
    unitPriceUsdKg: 4.95,
  },
  NLD: {
    val2023UsdM: 11.98,
    reportedShare2023Pct: 7.46,
    cagr1923Pct: -7.10,
    searchScore: 9.70,
    potentialScore: 51.25,
    categoryWeights: { DINNERWARE: 0.35, VASE_DECOR: 0.28, MUG_CUP: 0.23, TEA_SET: 0.14 },
    unitPriceUsdKg: 5.35,
  },
  AUS: {
    val2023UsdM: 9.52,
    reportedShare2023Pct: 5.93,
    cagr1923Pct: -6.07,
    searchScore: 9.70,
    potentialScore: 49.85,
    categoryWeights: { VASE_DECOR: 0.34, DINNERWARE: 0.30, MUG_CUP: 0.22, TEA_SET: 0.14 },
    unitPriceUsdKg: 4.70,
  },
  DNK: {
    val2023UsdM: 4.02,
    reportedShare2023Pct: 2.50,
    cagr1923Pct: 1.56,
    searchScore: 9.70,
    potentialScore: 48.19,
    categoryWeights: { DINNERWARE: 0.38, MUG_CUP: 0.27, VASE_DECOR: 0.23, TEA_SET: 0.12 },
    unitPriceUsdKg: 5.50,
  },
  CHN: {
    val2023UsdM: 1.78,
    reportedShare2023Pct: 1.11,
    cagr1923Pct: 15.40,
    searchScore: 9.70,
    potentialScore: 48.15,
    categoryWeights: { TEA_SET: 0.36, VASE_DECOR: 0.31, DINNERWARE: 0.19, MUG_CUP: 0.14 },
    unitPriceUsdKg: 5.10,
  },
  FRA: {
    val2023UsdM: 12.66,
    reportedShare2023Pct: 7.89,
    cagr1923Pct: 1.68,
    searchScore: 4.99,
    potentialScore: 47.58,
    categoryWeights: { VASE_DECOR: 0.35, DINNERWARE: 0.30, MUG_CUP: 0.20, TEA_SET: 0.15 },
    unitPriceUsdKg: 5.65,
  },
  JPN: {
    val2023UsdM: 4.19,
    reportedShare2023Pct: 2.61,
    cagr1923Pct: 2.84,
    searchScore: 12.76,
    potentialScore: 46.80,
    categoryWeights: { TEA_SET: 0.38, DINNERWARE: 0.33, MUG_CUP: 0.17, VASE_DECOR: 0.12 },
    unitPriceUsdKg: 5.90,
  },
  ESP: {
    val2023UsdM: 2.87,
    reportedShare2023Pct: 1.79,
    cagr1923Pct: 4.18,
    searchScore: 6.40,
    potentialScore: 45.90,
    categoryWeights: { DINNERWARE: 0.35, VASE_DECOR: 0.30, MUG_CUP: 0.21, TEA_SET: 0.14 },
    unitPriceUsdKg: 5.15,
  },
};

const QUARTER_SEASONALITY: Record<Exclude<QuarterFilter, 'all'>, number> = {
  Q1: 0.215,
  Q2: 0.238,
  Q3: 0.262,
  Q4: 0.285,
};

// Post-COVID peak in 2021-2022 followed by 2023 inventory adjustment matching report narrative
const YEAR_SHAPE_2019_2023: Record<number, number> = {
  2019: 1.0,
  2020: 0.96,
  2021: 1.18,
  2022: 1.14,
  2023: 1.0,
};

export const TRADE_FACTS: TradeFactRecord[] = (() => {
  const rows: TradeFactRecord[] = [];
  const quarters: Exclude<QuarterFilter, 'all'>[] = ['Q1', 'Q2', 'Q3', 'Q4'];
  const categories: Exclude<ProductCategoryId, 'all'>[] = [
    'DINNERWARE',
    'MUG_CUP',
    'TEA_SET',
    'VASE_DECOR',
  ];

  for (const country of COUNTRIES) {
    const base = COUNTRY_BASELINES[country.code];
    const cagrRate = base.cagr1923Pct / 100;
    // Compute 2019 value from exact 2023 value & CAGR
    const val2019 = base.val2023UsdM / Math.pow(1 + cagrRate, 4);

    for (const year of AVAILABLE_YEARS) {
      const idx = year - 2019;
      let annualUsd: number;
      if (year === 2023) {
        annualUsd = base.val2023UsdM;
      } else if (year === 2019) {
        annualUsd = val2019;
      } else {
        const trendVal = val2019 * Math.pow(1 + cagrRate, idx);
        annualUsd = trendVal * YEAR_SHAPE_2019_2023[year];
      }

      for (const quarter of quarters) {
        const qShare = QUARTER_SEASONALITY[quarter];
        for (const categoryId of categories) {
          const quarterUsd = Number(
            (annualUsd * qShare * base.categoryWeights[categoryId]).toFixed(2)
          );
          const unitPrice = Number((base.unitPriceUsdKg * (1 + idx * 0.015)).toFixed(2));
          const tons = Math.round((quarterUsd * 1000) / unitPrice);

          rows.push({
            year,
            quarter,
            countryCode: country.code,
            categoryId,
            importValueUsdM: quarterUsd,
            importVolumeTons: tons,
            searchInterestIndex: base.searchScore,
            vietnamSharePct: base.reportedShare2023Pct,
            avgUnitPriceUsdKg: unitPrice,
          });
        }
      }
    }
  }

  return rows;
})();

export interface CountrySummaryRow {
  country: CountryMeta;
  importValueUsdM: number;
  prevImportValueUsdM: number;
  yoyGrowthPct: number;
  cagr1923Pct: number;
  importVolumeTons: number;
  marketSharePct: number;
  avgSearchIndex: number;
  avgVnSharePct: number;
  potentialScore: number;
  topCategory: CategoryMeta;
  categoryBreakdown: Record<Exclude<ProductCategoryId, 'all'>, number>;
  tier: 'star' | 'anchor' | 'emerging' | 'stable';
}

export function computeCountrySummaries(params: {
  selectedYear: number | 'all';
  selectedQuarter: QuarterFilter;
  selectedCategory: ProductCategoryId;
  selectedCountries: string[];
}): CountrySummaryRow[] {
  const { selectedYear, selectedQuarter, selectedCategory, selectedCountries } = params;
  const activeYear = selectedYear === 'all' ? 2023 : selectedYear;
  const prevYear = activeYear > 2019 ? activeYear - 1 : 2019;

  const targetCountries =
    selectedCountries.length > 0
      ? COUNTRIES.filter((c) => selectedCountries.includes(c.code))
      : COUNTRIES;

  const matchesFilter = (r: TradeFactRecord, yearOverride?: number) => {
    const yOk =
      yearOverride !== undefined
        ? r.year === yearOverride
        : selectedYear === 'all'
          ? true
          : r.year === selectedYear;
    const qOk = selectedQuarter === 'all' ? true : r.quarter === selectedQuarter;
    const cOk = selectedCategory === 'all' ? true : r.categoryId === selectedCategory;
    return yOk && qOk && cOk;
  };

  const rawList = targetCountries.map((country) => {
    const base = COUNTRY_BASELINES[country.code];
    const currRows = TRADE_FACTS.filter((r) => r.countryCode === country.code && matchesFilter(r));
    const currYearRows = TRADE_FACTS.filter(
      (r) => r.countryCode === country.code && matchesFilter(r, activeYear)
    );
    const prevYearRows = TRADE_FACTS.filter(
      (r) => r.countryCode === country.code && matchesFilter(r, prevYear)
    );

    const importValueUsdM = currRows.reduce((s, r) => s + r.importValueUsdM, 0);
    const importVolumeTons = currRows.reduce((s, r) => s + r.importVolumeTons, 0);

    const currYearVal = currYearRows.reduce((s, r) => s + r.importValueUsdM, 0);
    const prevYearVal = prevYearRows.reduce((s, r) => s + r.importValueUsdM, 0);
    const yoyGrowthPct =
      activeYear === 2019 || prevYearVal === 0
        ? base.cagr1923Pct
        : ((currYearVal - prevYearVal) / prevYearVal) * 100;

    const categoryBreakdown: Record<Exclude<ProductCategoryId, 'all'>, number> = {
      DINNERWARE: 0,
      MUG_CUP: 0,
      TEA_SET: 0,
      VASE_DECOR: 0,
    };
    for (const r of currRows) {
      categoryBreakdown[r.categoryId] += r.importValueUsdM;
    }

    const fullCatRows = TRADE_FACTS.filter(
      (r) =>
        r.countryCode === country.code &&
        (selectedYear === 'all' ? true : r.year === selectedYear) &&
        (selectedQuarter === 'all' ? true : r.quarter === selectedQuarter)
    );
    const fullBreakdown: Record<Exclude<ProductCategoryId, 'all'>, number> = {
      DINNERWARE: 0,
      MUG_CUP: 0,
      TEA_SET: 0,
      VASE_DECOR: 0,
    };
    for (const r of fullCatRows) {
      fullBreakdown[r.categoryId] += r.importValueUsdM;
    }
    const topCatId = (Object.entries(fullBreakdown).sort((a, b) => b[1] - a[1])[0]?.[0] ??
      'DINNERWARE') as Exclude<ProductCategoryId, 'all'>;
    const topCategory = PRODUCT_CATEGORIES.find((c) => c.id === topCatId)!;

    return {
      country,
      importValueUsdM: Number(importValueUsdM.toFixed(2)),
      prevImportValueUsdM: Number(prevYearVal.toFixed(2)),
      yoyGrowthPct: Number(yoyGrowthPct.toFixed(2)),
      cagr1923Pct: base.cagr1923Pct,
      importVolumeTons,
      marketSharePct: base.reportedShare2023Pct,
      avgSearchIndex: base.searchScore,
      avgVnSharePct: base.reportedShare2023Pct,
      potentialScore: base.potentialScore,
      topCategory,
      categoryBreakdown,
    };
  });

  const avgVal = rawList.reduce((s, r) => s + r.importValueUsdM, 0) / Math.max(rawList.length, 1);

  return rawList
    .map((item) => {
      let tier: CountrySummaryRow['tier'] = 'stable';
      if (item.potentialScore >= 75) {
        tier = 'star';
      } else if (item.importValueUsdM >= avgVal && item.cagr1923Pct < 0) {
        tier = 'anchor';
      } else if (item.cagr1923Pct > 0) {
        tier = 'emerging';
      } else {
        tier = 'stable';
      }

      return {
        ...item,
        tier,
      };
    })
    .sort((a, b) => b.potentialScore - a.potentialScore);
}

export interface TimeSeriesPoint {
  label: string;
  subLabel: string;
  importValueUsdM: number;
  importVolumeTons: number;
  yoyGrowthPct: number | null;
  searchIndex: number;
}

export function computeTimeSeries(params: {
  granularity: 'yearly' | 'quarterly';
  selectedYear: number | 'all';
  selectedQuarter: QuarterFilter;
  selectedCategory: ProductCategoryId;
  selectedCountries: string[];
}): TimeSeriesPoint[] {
  const { granularity, selectedYear, selectedQuarter, selectedCategory, selectedCountries } = params;

  const filterCountryCat = (r: TradeFactRecord) =>
    (selectedCountries.length === 0 || selectedCountries.includes(r.countryCode)) &&
    (selectedCategory === 'all' || r.categoryId === selectedCategory);

  if (granularity === 'yearly') {
    const points = AVAILABLE_YEARS.map((year) => {
      const rows = TRADE_FACTS.filter(
        (r) =>
          r.year === year &&
          (selectedQuarter === 'all' || r.quarter === selectedQuarter) &&
          filterCountryCat(r)
      );
      const val = rows.reduce((s, r) => s + r.importValueUsdM, 0);
      const vol = rows.reduce((s, r) => s + r.importVolumeTons, 0);
      const search =
        rows.length > 0 ? rows.reduce((s, r) => s + r.searchInterestIndex, 0) / rows.length : 0;

      return {
        year,
        val,
        vol,
        search: Number(search.toFixed(2)),
      };
    });

    return points.map((p, idx) => {
      const prev = idx > 0 ? points[idx - 1].val : null;
      const yoy = prev && prev > 0 ? Number((((p.val - prev) / prev) * 100).toFixed(1)) : null;
      return {
        label: String(p.year),
        subLabel: selectedQuarter === 'all' ? `Năm ${p.year}` : `${selectedQuarter} ${p.year}`,
        importValueUsdM: Number(p.val.toFixed(2)),
        importVolumeTons: p.vol,
        yoyGrowthPct: yoy,
        searchIndex: p.search,
      };
    });
  }

  const yearsToShow =
    selectedYear === 'all'
      ? [2021, 2022, 2023]
      : [Math.max(2019, selectedYear - 1), selectedYear];
  const quarters: Exclude<QuarterFilter, 'all'>[] = ['Q1', 'Q2', 'Q3', 'Q4'];
  const rawQuarters: {
    year: number;
    quarter: Exclude<QuarterFilter, 'all'>;
    val: number;
    vol: number;
    search: number;
  }[] = [];

  for (const year of yearsToShow) {
    for (const q of quarters) {
      const rows = TRADE_FACTS.filter(
        (r) => r.year === year && r.quarter === q && filterCountryCat(r)
      );
      const val = rows.reduce((s, r) => s + r.importValueUsdM, 0);
      const vol = rows.reduce((s, r) => s + r.importVolumeTons, 0);
      const search =
        rows.length > 0 ? rows.reduce((s, r) => s + r.searchInterestIndex, 0) / rows.length : 0;
      rawQuarters.push({ year, quarter: q, val, vol, search: Number(search.toFixed(2)) });
    }
  }

  return rawQuarters.map((item) => {
    const prevYearSameQ = TRADE_FACTS.filter(
      (r) => r.year === item.year - 1 && r.quarter === item.quarter && filterCountryCat(r)
    ).reduce((s, r) => s + r.importValueUsdM, 0);

    const yoy =
      prevYearSameQ > 0
        ? Number((((item.val - prevYearSameQ) / prevYearSameQ) * 100).toFixed(1))
        : null;

    return {
      label: `${item.quarter}/${String(item.year).slice(2)}`,
      subLabel: `${item.quarter} ${item.year}`,
      importValueUsdM: Number(item.val.toFixed(2)),
      importVolumeTons: item.vol,
      yoyGrowthPct: yoy,
      searchIndex: item.search,
    };
  });
}

export function formatUsdMillions(valueM: number): string {
  if (valueM >= 1000) {
    return `$${(valueM / 1000).toFixed(2)} Tỷ`;
  }
  return `$${valueM.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Tr`;
}

export function formatTons(tons: number): string {
  if (tons >= 1000) {
    return `${(tons / 1000).toFixed(1)}K tấn`;
  }
  return `${tons.toLocaleString('en-US')} tấn`;
}

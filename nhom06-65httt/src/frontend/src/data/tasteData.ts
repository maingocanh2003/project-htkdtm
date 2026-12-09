import { ProductCategoryId } from './marketOverviewData';

export type CeramicPlatform = 'all' | 'Amazon' | 'Etsy';

export interface ProductLineTasteStat {
  categoryId: Exclude<ProductCategoryId, 'all'>;
  name: string;
  count: number;
  sharePct: number;
  minPrice: number;
  medianPrice: number;
  meanPrice: number;
  p75Price: number;
  maxPrice: number;
  avgRating: number;
  dishwasherSafePct: number;
  microwaveSafePct: number;
}

export interface AttributeBreakdownItem {
  name: string;
  enLabel: string;
  count: number;
  sharePct: number;
  avgPriceUsd?: number;
  avgRating?: number;
  swatch?: string;
}

export interface PriceSegmentStat {
  name: string;
  code: string;
  count: number;
  sharePct: number;
  meanPriceUsd: number;
  reviewsCount?: number;
}

export interface RegionalTrendMetric {
  countryCode: string;
  countryName: string;
  categoryId: Exclude<ProductCategoryId, 'all'>;
  categoryName: string;
  avgScore: number;
  h2H1GrowthPct: number;
  trendClass: string;
  topRegions: string;
}

export interface BreakoutKeywordItem {
  rank: number;
  countryCode: string;
  categoryId: Exclude<ProductCategoryId, 'all'>;
  categoryName: string;
  keyword: string;
  growthLabel: string;
  classification: string;
}

export const TASTE_DATASET_SUMMARY = {
  totalProducts: 1693,
  amazonCount: 1130,
  etsyCount: 563,
  totalReviews: 57308,
  trendsRecords: 9005,
  totalKeywords: 1247,
  totalGeoRegions: 235,
};

export const PRODUCT_LINE_TASTE_STATS: ProductLineTasteStat[] = [
  {
    categoryId: 'MUG_CUP',
    name: 'Ly cốc sứ',
    count: 652,
    sharePct: 38.51,
    minPrice: 0.99,
    medianPrice: 18.86,
    meanPrice: 29.84,
    p75Price: 26.68,
    maxPrice: 671.55,
    avgRating: 4.33,
    dishwasherSafePct: 10.43,
    microwaveSafePct: 8.28,
  },
  {
    categoryId: 'TEA_SET',
    name: 'Bộ ấm chén',
    count: 537,
    sharePct: 31.72,
    minPrice: 2.8,
    medianPrice: 18.51,
    meanPrice: 25.6,
    p75Price: 27.95,
    maxPrice: 287.0,
    avgRating: 4.21,
    dishwasherSafePct: 10.99,
    microwaveSafePct: 12.29,
  },
  {
    categoryId: 'VASE_DECOR',
    name: 'Lọ hoa mỹ nghệ',
    count: 292,
    sharePct: 17.25,
    minPrice: 4.39,
    medianPrice: 22.99,
    meanPrice: 31.39,
    p75Price: 37.99,
    maxPrice: 238.99,
    avgRating: 4.17,
    dishwasherSafePct: 0.0,
    microwaveSafePct: 1.03,
  },
  {
    categoryId: 'DINNERWARE',
    name: 'Bát đĩa bàn ăn',
    count: 212,
    sharePct: 12.52,
    minPrice: 0.29,
    medianPrice: 22.99,
    meanPrice: 48.76,
    p75Price: 39.99,
    maxPrice: 1999.0,
    avgRating: 4.3,
    dishwasherSafePct: 19.34,
    microwaveSafePct: 14.62,
  },
];

export const TASTE_COLORS: AttributeBreakdownItem[] = [
  { name: 'Trắng', enLabel: 'White', count: 630, sharePct: 37.21, avgPriceUsd: 29.65, swatch: '#F8FAFC' },
  { name: 'Kem / Ngà tự nhiên', enLabel: 'Natural Beige', count: 192, sharePct: 11.34, avgRating: 4.29, swatch: '#F5F5DC' },
  { name: 'Xanh Cobalt', enLabel: 'Cobalt Blue', count: 145, sharePct: 8.56, avgPriceUsd: 38.77, swatch: '#1D4ED8' },
  { name: 'Đen', enLabel: 'Black', count: 138, sharePct: 8.15, avgRating: 4.43, swatch: '#1E293B' },
  { name: 'Đỏ', enLabel: 'Red', count: 138, sharePct: 8.15, swatch: '#DC2626' },
  { name: 'Nâu đất', enLabel: 'Brown', count: 130, sharePct: 7.68, swatch: '#78350F' },
  { name: 'Xanh men ngọc', enLabel: 'Celadon Green', count: 112, sharePct: 6.62, avgRating: 4.4, swatch: '#0D9488' },
];

export const TASTE_SHAPES: AttributeBreakdownItem[] = [
  { name: 'Tròn truyền thống', enLabel: 'Round', count: 1460, sharePct: 86.24, avgPriceUsd: 32.14 },
  { name: 'Nghệ thuật tự nhiên', enLabel: 'Organic Artistic', count: 191, sharePct: 11.28, avgRating: 4.56 },
  { name: 'Vuông', enLabel: 'Square', count: 28, sharePct: 1.65, avgPriceUsd: 50.77 },
  { name: 'Bầu dục', enLabel: 'Oval', count: 14, sharePct: 0.83 },
];

export const TASTE_MATERIALS: AttributeBreakdownItem[] = [
  { name: 'Sứ (Porcelain)', enLabel: 'Porcelain', count: 1606, sharePct: 94.86, avgPriceUsd: 30.98 },
  { name: 'Gốm đất nung (Earthenware)', enLabel: 'Earthenware', count: 52, sharePct: 3.07 },
  { name: 'Gốm sành (Stoneware)', enLabel: 'Stoneware', count: 29, sharePct: 1.71, avgPriceUsd: 46.09 },
  { name: 'Sứ xương (Bone China)', enLabel: 'Bone China', count: 5, sharePct: 0.3, avgPriceUsd: 82.99, avgRating: 4.55 },
];

export const TASTE_STYLES: AttributeBreakdownItem[] = [
  { name: 'Hiện đại', enLabel: 'Modern', count: 1166, sharePct: 68.87 },
  { name: 'Thủ công mộc mạc', enLabel: 'Handmade Rustic', count: 338, sharePct: 19.96, avgPriceUsd: 35.8, avgRating: 4.46 },
  { name: 'Truyền thống', enLabel: 'Traditional', count: 110, sharePct: 6.5, avgRating: 4.46 },
  { name: 'Tối giản', enLabel: 'Minimalist', count: 79, sharePct: 4.67, avgRating: 4.32 },
];

export const TASTE_PRICE_SEGMENTS: PriceSegmentStat[] = [
  { name: 'Phổ thông', code: 'Budget (<$20)', count: 922, sharePct: 54.46, meanPriceUsd: 13.38 },
  { name: 'Trung cấp', code: 'Mid-range ($20–$60)', count: 647, sharePct: 38.22, meanPriceUsd: 32.16, reviewsCount: 32584 },
  { name: 'Cao cấp', code: 'Premium (>$60)', count: 124, sharePct: 7.32, meanPriceUsd: 157.76 },
];

export const REGIONAL_TREND_METRICS: RegionalTrendMetric[] = [
  {
    countryCode: 'IND',
    countryName: 'Ấn Độ',
    categoryId: 'DINNERWARE',
    categoryName: 'Bát đĩa bàn ăn (ceramic)',
    avgScore: 28.37,
    h2H1GrowthPct: 32.18,
    trendClass: 'Strong Uptrend',
    topRegions: '36 bang theo dõi',
  },
  {
    countryCode: 'USA',
    countryName: 'Hoa Kỳ',
    categoryId: 'DINNERWARE',
    categoryName: 'Bát đĩa bàn ăn (ceramic)',
    avgScore: 23.79,
    h2H1GrowthPct: 48.91,
    trendClass: 'Strong Uptrend',
    topRegions: 'Hawaii (49), Wyoming (49)',
  },
  {
    countryCode: 'JPN',
    countryName: 'Nhật Bản',
    categoryId: 'DINNERWARE',
    categoryName: 'Bát đĩa bàn ăn (ceramic)',
    avgScore: 20.1,
    h2H1GrowthPct: 195.98,
    trendClass: 'Strong Uptrend',
    topRegions: '47 tỉnh thành',
  },
  {
    countryCode: 'USA',
    countryName: 'Hoa Kỳ',
    categoryId: 'VASE_DECOR',
    categoryName: 'Lọ hoa mỹ nghệ (pottery)',
    avgScore: 18.4,
    h2H1GrowthPct: 14.2,
    trendClass: 'Seasonal Stable',
    topRegions: 'Connecticut (58), Vermont (57), Maine (56)',
  },
  {
    countryCode: 'FRA',
    countryName: 'Pháp',
    categoryId: 'DINNERWARE',
    categoryName: 'Bát đĩa bàn ăn (ceramic)',
    avgScore: 13.87,
    h2H1GrowthPct: 78.95,
    trendClass: 'Strong Uptrend',
    topRegions: 'Champagne-Ardenne (63), Franche-Comté (63)',
  },
  {
    countryCode: 'DEU',
    countryName: 'Đức',
    categoryId: 'DINNERWARE',
    categoryName: 'Bát đĩa bàn ăn (ceramic)',
    avgScore: 12.14,
    h2H1GrowthPct: 108.17,
    trendClass: 'Strong Uptrend',
    topRegions: 'Thuringia (60), Hesse (59), Lower Saxony (56)',
  },
  {
    countryCode: 'JPN',
    countryName: 'Nhật Bản',
    categoryId: 'VASE_DECOR',
    categoryName: 'Lọ hoa mỹ nghệ (pottery)',
    avgScore: 10.31,
    h2H1GrowthPct: 106.78,
    trendClass: 'Strong Uptrend',
    topRegions: '47 tỉnh thành',
  },
  {
    countryCode: 'JPN',
    countryName: 'Nhật Bản',
    categoryId: 'TEA_SET',
    categoryName: 'Bộ ấm chén (porcelain)',
    avgScore: 7.88,
    h2H1GrowthPct: 112.74,
    trendClass: 'Strong Uptrend',
    topRegions: '47 tỉnh thành',
  },
  {
    countryCode: 'USA',
    countryName: 'Hoa Kỳ',
    categoryId: 'TEA_SET',
    categoryName: 'Bộ ấm chén (porcelain)',
    avgScore: 7.73,
    h2H1GrowthPct: 18.8,
    trendClass: 'Strong Uptrend',
    topRegions: '51 bang/đặc khu',
  },
  {
    countryCode: 'FRA',
    countryName: 'Pháp',
    categoryId: 'TEA_SET',
    categoryName: 'Bộ ấm chén (porcelain)',
    avgScore: 3.42,
    h2H1GrowthPct: 85.71,
    trendClass: 'Strong Uptrend',
    topRegions: '22 vùng',
  },
  {
    countryCode: 'DEU',
    countryName: 'Đức',
    categoryId: 'TEA_SET',
    categoryName: 'Bộ ấm chén (porcelain)',
    avgScore: 3.37,
    h2H1GrowthPct: 111.54,
    trendClass: 'Strong Uptrend',
    topRegions: '16 bang',
  },
];

export const BREAKOUT_KEYWORDS: BreakoutKeywordItem[] = [
  {
    rank: 1,
    countryCode: 'DEU',
    categoryId: 'TEA_SET',
    categoryName: 'Bộ ấm chén (TEA_SET)',
    keyword: 'prestige porcelain kindred',
    growthLabel: '+5,000%',
    classification: 'Breakout',
  },
  {
    rank: 2,
    countryCode: 'USA',
    categoryId: 'VASE_DECOR',
    categoryName: 'Lọ hoa mỹ nghệ (VASE_DECOR)',
    keyword: 'north face online ceramics',
    growthLabel: '+5,000%',
    classification: 'Breakout',
  },
  {
    rank: 3,
    countryCode: 'USA',
    categoryId: 'VASE_DECOR',
    categoryName: 'Lọ hoa mỹ nghệ (VASE_DECOR)',
    keyword: 'freestyle ceramics and tufting',
    growthLabel: '+5,000%',
    classification: 'Breakout',
  },
  {
    rank: 4,
    countryCode: 'USA',
    categoryId: 'VASE_DECOR',
    categoryName: 'Lọ hoa mỹ nghệ (VASE_DECOR)',
    keyword: 'turnagain ceramics',
    growthLabel: '+5,000%',
    classification: 'Breakout',
  },
  {
    rank: 5,
    countryCode: 'DEU',
    categoryId: 'MUG_CUP',
    categoryName: 'Ly cốc sứ (MUG_CUP)',
    keyword: 'vancasso stoneware',
    growthLabel: '+5,000%',
    classification: 'Breakout',
  },
  {
    rank: 6,
    countryCode: 'IND',
    categoryId: 'VASE_DECOR',
    categoryName: 'Lọ hoa mỹ nghệ (VASE_DECOR)',
    keyword: 'ama ceramics pvt ltd',
    growthLabel: '+5,000%',
    classification: 'Breakout',
  },
];

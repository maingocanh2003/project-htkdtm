import { ProductCategoryId } from './marketOverviewData';

export interface DomesticSupplier {
  id: string;
  name: string;
  village: string;
  province: string;
  monthlyCapacityUnits: number;
  leadTimeDays: number;
  certifications: string[];
  reliabilityScore: number;
  contactNote: string;
}

export interface SupplierProduct {
  id: string;
  sku: string;
  name: string;
  categoryId: Exclude<ProductCategoryId, 'all'>;
  supplierId: string;
  color: string;
  colorSwatch: string;
  shape: string;
  material: string;
  style: string;
  importCostUsd: number;
  exportRefPriceUsd: number;
  moqUnits: number;
  leadTimeDays: number;
  maxOrderUnitsMonth: number;
  marketFitByCountry: Record<string, number>;
  notes: string;
}

export const INITIAL_SUPPLIERS: DomesticSupplier[] = [
  {
    id: 'sup-minhlong-1',
    name: 'Công ty TNHH Minh Long 1',
    village: 'Minh Long 1 (450 raw / 297 SP FR-1.5)',
    province: 'Bình Dương',
    monthlyCapacityUnits: 52000,
    leadTimeDays: 14,
    certifications: ['FDA', 'LFGB (EU)', 'ISO 9001'],
    reliabilityScore: 96,
    contactNote: 'Chuyên sứ cao cấp (Porcelain) bàn ăn, ly cốc & bộ ấm chén xuất Mỹ, EU.',
  },
  {
    id: 'sup-thegioigom-1',
    name: 'Hệ thống Phân phối Thế Giới Gốm',
    village: 'Thế Giới Gốm (500 raw catalog)',
    province: 'TP. Hồ Chí Minh',
    monthlyCapacityUnits: 38000,
    leadTimeDays: 16,
    certifications: ['C/O Form A/EUR.1', 'Kiểm định nội địa'],
    reliabilityScore: 90,
    contactNote: 'Nguồn catalog bổ sung đa dạng lọ hoa mỹ nghệ & đồ trang trí gốm sứ.',
  },
  {
    id: 'sup-battrang-1',
    name: 'Làng Nghề Gốm Sứ Bát Tràng',
    village: 'Bát Tràng (44 SP theo FR-1.5)',
    province: 'Hà Nội',
    monthlyCapacityUnits: 24000,
    leadTimeDays: 20,
    certifications: ['Handmade VN', 'C/O VJEPA', 'EUR.1'],
    reliabilityScore: 93,
    contactNote: 'Thế mạnh đồ thủ công mộc mạc, men tro & men ngọc xuất Nhật, Pháp, Mỹ.',
  },
];

export const INITIAL_SUPPLIER_PRODUCTS: SupplierProduct[] = [
  {
    id: 'sp-01',
    sku: 'ML1-MUG-01',
    name: 'Ly cốc sứ trắng cao cấp chịu nhiệt (350ml)',
    categoryId: 'MUG_CUP',
    supplierId: 'sup-minhlong-1',
    color: 'Trắng (White)',
    colorSwatch: '#F8FAFC',
    shape: 'Tròn truyền thống',
    material: 'Sứ (Porcelain)',
    style: 'Hiện đại',
    importCostUsd: 4.8,
    exportRefPriceUsd: 18.86,
    moqUnits: 800,
    leadTimeDays: 14,
    maxOrderUnitsMonth: 20000,
    marketFitByCountry: {
      USA: 96,
      IND: 88,
      GBR: 91,
      ITA: 85,
      KOR: 93,
      NLD: 89,
      AUS: 87,
      DNK: 90,
      CHN: 78,
      FRA: 86,
      JPN: 88,
      ESP: 84,
    },
    notes: 'An toàn máy rửa bát/lò vi sóng; cần đóng gói vách ngăn xốp 2 lớp theo cảnh báo ABSA.',
  },
  {
    id: 'sp-02',
    sku: 'ML1-DIN-02',
    name: 'Bộ bát đĩa bàn ăn sứ trắng 12 món tối giản',
    categoryId: 'DINNERWARE',
    supplierId: 'sup-minhlong-1',
    color: 'Trắng (White)',
    colorSwatch: '#F8FAFC',
    shape: 'Tròn truyền thống',
    material: 'Sứ (Porcelain)',
    style: 'Hiện đại',
    importCostUsd: 12.4,
    exportRefPriceUsd: 32.16,
    moqUnits: 600,
    leadTimeDays: 14,
    maxOrderUnitsMonth: 16000,
    marketFitByCountry: {
      USA: 93,
      IND: 95,
      GBR: 90,
      ITA: 87,
      KOR: 89,
      NLD: 92,
      AUS: 88,
      DNK: 91,
      CHN: 80,
      FRA: 90,
      JPN: 92,
      ESP: 89,
    },
    notes: 'Đạt chuẩn FDA & LFGB; dòng sản phẩm dẫn đầu Google Trends tại Ấn Độ, Mỹ, Nhật, Pháp.',
  },
  {
    id: 'sp-03',
    sku: 'ML1-TEA-03',
    name: 'Bộ ấm chén sứ trắng viền Cobalt cổ điển',
    categoryId: 'TEA_SET',
    supplierId: 'sup-minhlong-1',
    color: 'Xanh Cobalt / Trắng',
    colorSwatch: '#1D4ED8',
    shape: 'Tròn truyền thống',
    material: 'Sứ (Porcelain)',
    style: 'Truyền thống',
    importCostUsd: 9.6,
    exportRefPriceUsd: 25.6,
    moqUnits: 500,
    leadTimeDays: 15,
    maxOrderUnitsMonth: 12000,
    marketFitByCountry: {
      USA: 89,
      IND: 82,
      GBR: 95,
      ITA: 84,
      KOR: 86,
      NLD: 85,
      AUS: 83,
      DNK: 82,
      CHN: 90,
      FRA: 88,
      JPN: 91,
      ESP: 84,
    },
    notes: 'Tỷ lệ hài lòng cao trên Etsy (40.23% Positive); phù hợp phân khúc Mid-range $20–$60.',
  },
  {
    id: 'sp-04',
    sku: 'TGG-VAS-04',
    name: 'Lọ hoa mỹ nghệ dáng hữu cơ men kem tự nhiên',
    categoryId: 'VASE_DECOR',
    supplierId: 'sup-thegioigom-1',
    color: 'Kem / Ngà tự nhiên',
    colorSwatch: '#F5F5DC',
    shape: 'Nghệ thuật tự nhiên',
    material: 'Gốm sành (Stoneware)',
    style: 'Thủ công mộc mạc',
    importCostUsd: 8.2,
    exportRefPriceUsd: 31.39,
    moqUnits: 400,
    leadTimeDays: 16,
    maxOrderUnitsMonth: 11000,
    marketFitByCountry: {
      USA: 94,
      IND: 81,
      GBR: 86,
      ITA: 93,
      KOR: 89,
      NLD: 90,
      AUS: 91,
      DNK: 88,
      CHN: 86,
      FRA: 94,
      JPN: 85,
      ESP: 88,
    },
    notes: 'Dáng Organic Artistic đạt điểm đánh giá cao nhất trên sàn quốc tế (4.56★).',
  },
  {
    id: 'sp-05',
    sku: 'BT-TEA-05',
    name: 'Bộ ấm chén Bát Tràng men tro mộc thủ công',
    categoryId: 'TEA_SET',
    supplierId: 'sup-battrang-1',
    color: 'Xanh men ngọc / Men tro',
    colorSwatch: '#0D9488',
    shape: 'Tròn truyền thống',
    material: 'Gốm đất nung / Sứ',
    style: 'Thủ công mộc mạc',
    importCostUsd: 10.2,
    exportRefPriceUsd: 35.8,
    moqUnits: 300,
    leadTimeDays: 20,
    maxOrderUnitsMonth: 7500,
    marketFitByCountry: {
      USA: 88,
      IND: 79,
      GBR: 87,
      ITA: 89,
      KOR: 90,
      NLD: 84,
      AUS: 86,
      DNK: 85,
      CHN: 92,
      FRA: 91,
      JPN: 96,
      ESP: 83,
    },
    notes: 'Phong cách Handmade Rustic (4.46★), màu men ngọc Celadon Green (4.40★) được ưa chuộng.',
  },
  {
    id: 'sp-06',
    sku: 'TGG-MUG-06',
    name: 'Cốc gốm sành Stoneware men đen mờ (320ml)',
    categoryId: 'MUG_CUP',
    supplierId: 'sup-thegioigom-1',
    color: 'Đen (Black)',
    colorSwatch: '#1E293B',
    shape: 'Tròn truyền thống',
    material: 'Gốm sành (Stoneware)',
    style: 'Tối giản',
    importCostUsd: 5.5,
    exportRefPriceUsd: 22.99,
    moqUnits: 600,
    leadTimeDays: 16,
    maxOrderUnitsMonth: 14000,
    marketFitByCountry: {
      USA: 92,
      IND: 80,
      GBR: 88,
      ITA: 87,
      KOR: 94,
      NLD: 91,
      AUS: 89,
      DNK: 92,
      CHN: 79,
      FRA: 88,
      JPN: 89,
      ESP: 85,
    },
    notes: 'Màu Đen đạt điểm sao cao (4.43★); ghi rõ dung tích oz/ml và đóng gói chống va đập.',
  },
];

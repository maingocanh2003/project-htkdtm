import { ProductCategoryId } from './marketOverviewData';

export type SentimentLabel = 'positive' | 'neutral' | 'negative';

export interface ProductLineSentimentMetric {
  id: string;
  platform: 'Etsy' | 'Amazon';
  countryCode: string;
  categoryId: Exclude<ProductCategoryId, 'all'>;
  categoryName: string;
  totalReviews: number;
  avgRating: number;
  positiveCount: number;
  neutralCount: number;
  negativeCount: number;
  positivePct: number;
  negativePct: number;
}

export interface AspectSentimentItem {
  aspect: string;
  aspectVi: string;
  totalMentions: number;
  praiseCount: number;
  neutralCount: number;
  complaintCount: number;
  praiseExample: string;
  complaintExample: string;
}

export interface CustomerReviewSample {
  id: string;
  countryCode: string;
  categoryId: Exclude<ProductCategoryId, 'all'>;
  platform: 'Amazon' | 'Etsy';
  productName: string;
  rating: number;
  sentiment: SentimentLabel;
  confidencePct: number;
  aspectTags: string[];
  reviewDate: string;
  excerptVi: string;
  excerptOrig: string;
}

export interface NlpModelEvalMetric {
  modelName: string;
  datasetSplit: string;
  accuracyPct: number;
  macroF1Pct: number;
  weightedF1Pct: number;
  cvComparison: { model: string; cvF1: number; std: number; selected?: boolean }[];
  perClass: {
    label: string;
    precision: number;
    recall: number;
    f1: number;
    support: number;
  }[];
  absaDetectionF1: number;
  absaJointF1: number;
  starCrossCheck: { label: string; avgStars: number; count: number }[];
}

export const SENTIMENT_DATASET_SUMMARY = {
  totalReviews: 1186,
  avgRating: 2.97,
  positiveTotal: 454,
  neutralTotal: 258,
  negativeTotal: 474,
  positivePct: 38.28,
  neutralPct: 21.75,
  negativePct: 39.97,
  totalAspectRecords: 1818,
};

export const NLP_MODEL_EVALUATION: NlpModelEvalMetric = {
  modelName: 'CalibratedLinearSVC + Word/Char TF-IDF',
  datasetSplit: 'Tập kiểm thử độc lập (238 / 1,186 đánh giá thực tế)',
  accuracyPct: 97.9,
  macroF1Pct: 97.93,
  weightedF1Pct: 97.9,
  cvComparison: [
    { model: 'CalibratedLinearSVC', cvF1: 96.37, std: 1.28, selected: true },
    { model: 'LogisticRegression', cvF1: 96.14, std: 0.95 },
    { model: 'ComplementNB', cvF1: 84.93, std: 1.14 },
  ],
  perClass: [
    { label: 'Positive (Tích cực)', precision: 97.83, recall: 98.9, f1: 98.36, support: 91 },
    { label: 'Neutral (Trung lập)', precision: 98.08, recall: 98.08, f1: 98.08, support: 52 },
    { label: 'Negative (Tiêu cực)', precision: 97.87, recall: 96.84, f1: 97.35, support: 95 },
  ],
  absaDetectionF1: 100.0,
  absaJointF1: 98.64,
  starCrossCheck: [
    { label: 'Negative', avgStars: 1.54, count: 94 },
    { label: 'Neutral', avgStars: 2.98, count: 52 },
    { label: 'Positive', avgStars: 4.42, count: 92 },
  ],
};

export const PRODUCT_LINE_SENTIMENTS: ProductLineSentimentMetric[] = [
  {
    id: 'etsy-mug',
    platform: 'Etsy',
    countryCode: 'USA',
    categoryId: 'MUG_CUP',
    categoryName: 'Ly cốc sứ (MUG_CUP)',
    totalReviews: 423,
    avgRating: 2.98,
    positiveCount: 152,
    neutralCount: 104,
    negativeCount: 167,
    positivePct: 35.93,
    negativePct: 39.48,
  },
  {
    id: 'etsy-tea',
    platform: 'Etsy',
    countryCode: 'USA',
    categoryId: 'TEA_SET',
    categoryName: 'Bộ ấm chén (TEA_SET)',
    totalReviews: 353,
    avgRating: 2.99,
    positiveCount: 142,
    neutralCount: 73,
    negativeCount: 138,
    positivePct: 40.23,
    negativePct: 39.09,
  },
  {
    id: 'etsy-vase',
    platform: 'Etsy',
    countryCode: 'USA',
    categoryId: 'VASE_DECOR',
    categoryName: 'Lọ hoa mỹ nghệ (VASE_DECOR)',
    totalReviews: 272,
    avgRating: 2.94,
    positiveCount: 106,
    neutralCount: 50,
    negativeCount: 116,
    positivePct: 38.97,
    negativePct: 42.65,
  },
  {
    id: 'etsy-dinner',
    platform: 'Etsy',
    countryCode: 'USA',
    categoryId: 'DINNERWARE',
    categoryName: 'Bát đĩa bàn ăn (DINNERWARE)',
    totalReviews: 136,
    avgRating: 2.98,
    positiveCount: 54,
    neutralCount: 31,
    negativeCount: 51,
    positivePct: 39.71,
    negativePct: 37.5,
  },
  {
    id: 'amz-vase',
    platform: 'Amazon',
    countryCode: 'USA',
    categoryId: 'VASE_DECOR',
    categoryName: 'Lọ hoa mỹ nghệ (VASE_DECOR)',
    totalReviews: 2,
    avgRating: 2.0,
    positiveCount: 0,
    neutralCount: 0,
    negativeCount: 2,
    positivePct: 0.0,
    negativePct: 100.0,
  },
];

export const ASPECT_SENTIMENTS: AspectSentimentItem[] = [
  {
    aspect: 'Design & Color',
    aspectVi: 'Thiết kế, màu sắc & kích thước',
    totalMentions: 797,
    praiseCount: 393,
    neutralCount: 157,
    complaintCount: 247,
    praiseExample: 'Màu men đẹp, kiểu dáng sang trọng (47.54%–54.08% khen ngợi)',
    complaintExample: 'Kích thước thực tế nhỏ hơn kỳ vọng so với ảnh chụp (26.53%–31.69%)',
  },
  {
    aspect: 'Price/Value',
    aspectVi: 'Mức giá & Giá trị sử dụng',
    totalMentions: 312,
    praiseCount: 109,
    neutralCount: 49,
    complaintCount: 154,
    praiseExample: 'Chất lượng thủ công tương xứng tầm giá (worth every penny)',
    complaintExample: 'Giá cao khi cộng phí vận chuyển hoặc chưa xứng kỳ vọng',
  },
  {
    aspect: 'Glaze Durability',
    aspectVi: 'Độ bền kết cấu & Lớp men',
    totalMentions: 264,
    praiseCount: 114,
    neutralCount: 21,
    complaintCount: 129,
    praiseExample: 'Lớp men mịn đều, độ hoàn thiện tốt (no chipping)',
    complaintExample: 'Thành gốm mỏng hoặc còn vết nhám bề mặt (46.15%–55.17% phàn nàn)',
  },
  {
    aspect: 'Packaging',
    aspectVi: 'Đóng gói & Vận chuyển',
    totalMentions: 244,
    praiseCount: 49,
    neutralCount: 27,
    complaintCount: 168,
    praiseExample: 'Đóng gói hộp 2 lớp và xốp định hình giữ hàng nguyên vẹn',
    complaintExample: 'Vỡ/nứt khi giao xuyên biên giới (71.95% ở Ly cốc, 71.88% ở Bát đĩa)',
  },
  {
    aspect: 'Heat/Dishwasher',
    aspectVi: 'Chịu nhiệt & Máy rửa bát',
    totalMentions: 201,
    praiseCount: 132,
    neutralCount: 18,
    complaintCount: 51,
    praiseExample: 'An toàn máy rửa bát/lò vi sóng (57.14%–70.18% khen ngợi)',
    complaintExample: 'Không dùng được trong máy rửa bát như mô tả (not_dishwasher)',
  },
];

export const REVIEW_SAMPLES: CustomerReviewSample[] = [
  {
    id: 'rv-101',
    countryCode: 'USA',
    categoryId: 'VASE_DECOR',
    platform: 'Etsy',
    productName: 'Bình gốm nghệ thuật men mờ trắng tự nhiên',
    rating: 5,
    sentiment: 'positive',
    confidencePct: 98,
    aspectTags: ['Design & Color', 'Glaze Durability', 'Packaging'],
    reviewDate: '2025-11-12',
    excerptVi: 'Kiểu dáng tuyệt đẹp, men mịn đều, đóng gói kỹ nên giao đến an toàn.',
    excerptOrig: 'The vase silhouette is beautiful and glaze is smooth, arrived intact.',
  },
  {
    id: 'rv-102',
    countryCode: 'USA',
    categoryId: 'MUG_CUP',
    platform: 'Etsy',
    productName: 'Cốc sứ giữ nhiệt dùng cho máy rửa bát',
    rating: 1,
    sentiment: 'negative',
    confidencePct: 97,
    aspectTags: ['Packaging', 'Glaze Durability'],
    reviewDate: '2025-11-08',
    excerptVi: 'Sản phẩm bị vỡ tay cầm khi mở hộp do thiếu lớp xốp chống sốc.',
    excerptOrig: 'Arrived broken at the handle due to thin packaging.',
  },
  {
    id: 'rv-103',
    countryCode: 'USA',
    categoryId: 'TEA_SET',
    platform: 'Etsy',
    productName: 'Bộ ấm chén sứ trắng thủ công',
    rating: 5,
    sentiment: 'positive',
    confidencePct: 96,
    aspectTags: ['Heat/Dishwasher', 'Price/Value'],
    reviewDate: '2025-11-04',
    excerptVi: 'Giữ nhiệt tốt, vệ sinh dễ dàng, chất lượng rất xứng đáng với số tiền.',
    excerptOrig: 'Retains heat well, easy to clean, worth every penny.',
  },
  {
    id: 'rv-104',
    countryCode: 'USA',
    categoryId: 'DINNERWARE',
    platform: 'Etsy',
    productName: 'Bát ăn sứ phong cách tối giản',
    rating: 3,
    sentiment: 'neutral',
    confidencePct: 92,
    aspectTags: ['Design & Color', 'Packaging'],
    reviewDate: '2025-10-29',
    excerptVi: 'Chiếc bát rất đẹp nhưng một phụ kiện đi kèm bị móp nhẹ.',
    excerptOrig: 'The bowl is beautiful, but one of the tools came damaged.',
  },
];

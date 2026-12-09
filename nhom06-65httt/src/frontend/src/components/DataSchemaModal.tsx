import React from 'react';
import { Database, GitBranch, Layers, Server, X } from 'lucide-react';

interface DataSchemaModalProps {
  open: boolean;
  onClose: () => void;
}

const STAR_TABLES = [
  {
    name: 'fact_trade_market',
    role: 'Fact Table',
    desc: '15.665 bản ghi thương mại UN Comtrade & ITC Trade Map (2019–2023) cho 224 quốc gia/vùng lãnh thổ đối tác (HS 6911–6914).',
    columns: ['time_key', 'country_key', 'category_key', 'trade_value_usd', 'market_share_pct', 'cagr_pct', 'market_potential_score'],
  },
  {
    name: 'fact_google_trends',
    role: 'Fact Table',
    desc: '9.005 bản ghi chuỗi thời gian Google Trends, 235 bang/tỉnh thành và 1.247 từ khóa thịnh hành (+5,000% Breakout).',
    columns: ['time_key', 'country_key', 'region_name', 'product_line', 'search_interest_score', 'h2_h1_growth_pct'],
  },
  {
    name: 'fact_customer_review & dim_sentiment_aspect',
    role: 'AI/NLP Tables',
    desc: '1.693 sản phẩm Amazon/Etsy, 1.186 đánh giá thực tế và 1.818 bản ghi khía cạnh ABSA (CalibratedLinearSVC Macro-F1 97.93%).',
    columns: ['review_id', 'product_line', 'rating', 'sentiment_label', 'aspect_category', 'extracted_phrase'],
  },
  {
    name: 'dim_supplier & dim_domestic_product',
    role: 'Dimension',
    desc: 'Danh mục nhà cung cấp Việt Nam: Minh Long 1 (450 bản ghi), Thế Giới Gốm (500 bản ghi) và hồ sơ Bát Tràng.',
    columns: ['supplier_id', 'source_product_id', 'product_name', 'category', 'price_vnd', 'material'],
  },
];

export const DataSchemaModal: React.FC<DataSchemaModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-indigo-600">
              <Database className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                CSDL ceramic_bi_db & Kiến trúc Star Schema — KilnScope
              </h2>
              <p className="text-xs text-slate-500">
                UN Comtrade • ITC Trade Map • Google Trends • Amazon & Etsy • Catalog Nội địa
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Đóng Data Schema"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[75vh] space-y-4 overflow-y-auto p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Server className="h-3.5 w-3.5 text-indigo-600" />
                PostgreSQL OLTP/OLAP
              </div>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                224 quốc gia • 15.665 bản ghi thương mại (2019–2023).
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Layers className="h-3.5 w-3.5 text-indigo-600" />
                Thị hiếu & AI/NLP
              </div>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                1.693 SP Amazon/Etsy • 1.186 reviews • 1.818 aspects.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <GitBranch className="h-3.5 w-3.5 text-emerald-600" />
                Kiểm thử ETL
              </div>
              <p className="mt-1 text-xs font-medium text-emerald-700 tabular-nums">
                447/447 unit test pass • 20/20 SHA-256 khớp.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {STAR_TABLES.map((tbl) => (
              <div
                key={tbl.name}
                className="rounded-xl border border-slate-200 bg-white p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-slate-900">{tbl.name}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                      tbl.role === 'Fact Table'
                        ? 'bg-indigo-50 text-indigo-700'
                        : tbl.role === 'AI/NLP Tables'
                          ? 'bg-teal-50 text-teal-700'
                          : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tbl.role}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{tbl.desc}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {tbl.columns.map((col) => (
                    <span
                      key={col}
                      className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-600"
                    >
                      {col}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

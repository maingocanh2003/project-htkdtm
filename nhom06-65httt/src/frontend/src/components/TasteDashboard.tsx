import React, { useMemo, useState } from 'react';
import {
  DollarSign,
  Filter,
  Flame,
  Layers,
  Palette,
  RotateCcw,
  Shapes,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  ProductCategoryId,
} from '../data/marketOverviewData';
import {
  BREAKOUT_KEYWORDS,
  CeramicPlatform,
  PRODUCT_LINE_TASTE_STATS,
  REGIONAL_TREND_METRICS,
  TASTE_COLORS,
  TASTE_DATASET_SUMMARY,
  TASTE_MATERIALS,
  TASTE_PRICE_SEGMENTS,
  TASTE_SHAPES,
  TASTE_STYLES,
} from '../data/tasteData';
import { KpiCard } from './KpiCard';
import { CountryFlag } from './CountryFlag';

export const TasteDashboard: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<CeramicPlatform>('all');
  const [selectedTrendCountry, setSelectedTrendCountry] = useState<string>('all');

  const hasCustomFilter =
    selectedCategory !== 'all' ||
    selectedPlatform !== 'all' ||
    selectedTrendCountry !== 'all';

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedPlatform('all');
    setSelectedTrendCountry('all');
  };

  const filteredProductLines = useMemo(() => {
    return selectedCategory === 'all'
      ? PRODUCT_LINE_TASTE_STATS
      : PRODUCT_LINE_TASTE_STATS.filter((p) => p.categoryId === selectedCategory);
  }, [selectedCategory]);

  const filteredTrends = useMemo(() => {
    return REGIONAL_TREND_METRICS.filter((t) => {
      const catOk = selectedCategory === 'all' || t.categoryId === selectedCategory;
      const cOk = selectedTrendCountry === 'all' || t.countryCode === selectedTrendCountry;
      return catOk && cOk;
    });
  }, [selectedCategory, selectedTrendCountry]);

  const filteredBreakouts = useMemo(() => {
    return BREAKOUT_KEYWORDS.filter((b) => {
      const catOk = selectedCategory === 'all' || b.categoryId === selectedCategory;
      const cOk = selectedTrendCountry === 'all' || b.countryCode === selectedTrendCountry;
      return catOk && cOk;
    });
  }, [selectedCategory, selectedTrendCountry]);

  const totalShownProducts = useMemo(() => {
    const base = filteredProductLines.reduce((s, p) => s + p.count, 0);
    if (selectedPlatform === 'Amazon') {
      return Math.round(base * (TASTE_DATASET_SUMMARY.amazonCount / TASTE_DATASET_SUMMARY.totalProducts));
    }
    if (selectedPlatform === 'Etsy') {
      return Math.round(base * (TASTE_DATASET_SUMMARY.etsyCount / TASTE_DATASET_SUMMARY.totalProducts));
    }
    return base;
  }, [filteredProductLines, selectedPlatform]);

  const weightedMeanPrice = useMemo(() => {
    const total = filteredProductLines.reduce((s, p) => s + p.count, 0) || 1;
    const sum = filteredProductLines.reduce((s, p) => s + p.meanPrice * p.count, 0);
    return (sum / total).toFixed(2);
  }, [filteredProductLines]);

  const weightedRating = useMemo(() => {
    const total = filteredProductLines.reduce((s, p) => s + p.count, 0) || 1;
    const sum = filteredProductLines.reduce((s, p) => s + p.avgRating * p.count, 0);
    return (sum / total).toFixed(2);
  }, [filteredProductLines]);

  return (
    <div className="space-y-4">
      {/* Compact Single-Row Filter Bar */}
      <section className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 pr-1 text-xs font-semibold text-slate-600">
              <Filter className="h-3.5 w-3.5 text-indigo-600" />
              Bộ lọc thị hiếu:
            </span>

            {/* Category Select */}
            <div className="inline-flex h-8.5 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs">
              <Layers className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-medium text-slate-500">Dòng SP:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as ProductCategoryId)}
                className="bg-transparent font-semibold text-slate-900 focus:outline-hidden"
              >
                <option value="all">Tất cả 4 dòng SP (1,693 SP)</option>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.shortName}
                  </option>
                ))}
              </select>
            </div>

            {/* Platform Pills */}
            <div className="inline-flex h-8.5 items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
              {(['all', 'Amazon', 'Etsy'] as const).map((plat) => (
                <button
                  key={plat}
                  type="button"
                  onClick={() => setSelectedPlatform(plat)}
                  className={`rounded-md px-2.5 py-1 font-medium transition ${
                    selectedPlatform === plat
                      ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {plat === 'all'
                    ? 'Tất cả sàn (1,693)'
                    : plat === 'Amazon'
                      ? 'Amazon (1,130)'
                      : 'Etsy (563)'}
                </button>
              ))}
            </div>

            {/* Trend Country */}
            <div className="inline-flex h-8.5 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs">
              {selectedTrendCountry !== 'all' && (
                <CountryFlag code={selectedTrendCountry} size={14} />
              )}
              <span className="font-medium text-slate-500">Google Trends:</span>
              <select
                value={selectedTrendCountry}
                onChange={(e) => setSelectedTrendCountry(e.target.value)}
                className="bg-transparent font-semibold text-slate-900 focus:outline-hidden"
              >
                <option value="all">Tất cả thị trường (5 QG)</option>
                <option value="USA">Hoa Kỳ (USA)</option>
                <option value="IND">Ấn Độ (IND)</option>
                <option value="JPN">Nhật Bản (JPN)</option>
                <option value="FRA">Pháp (FRA)</option>
                <option value="DEU">Đức (DEU)</option>
              </select>
            </div>
          </div>

          {hasCustomFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại
            </button>
          )}
        </div>
      </section>

      {/* Row 1: 4 Clean KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Sản phẩm quốc tế phân tích"
          value={`${totalShownProducts.toLocaleString('en-US')} SP`}
          subtitle="57,308 lượt đánh giá sàn Amazon & Etsy (USA)"
          icon={<ShoppingBag className="h-4.5 w-4.5" />}
        />

        <KpiCard
          title="Màu sắc & Phong cách chủ đạo"
          value="Trắng • Hiện đại"
          subtitle="Trắng 37.21% (630 SP) • Hiện đại 68.87% (1,166 SP)"
          icon={<Palette className="h-4.5 w-4.5" />}
        />

        <KpiCard
          title="Chất liệu & Hình dáng dẫn đầu"
          value="Sứ • Tròn"
          subtitle="Sứ Porcelain 94.86% (1,606 SP) • Tròn 86.24%"
          icon={<Shapes className="h-4.5 w-4.5" />}
        />

        <KpiCard
          title="Giá bán lẻ TB & Điểm sao"
          value={`$${weightedMeanPrice}`}
          subtitle={`Điểm sao TB: ${weightedRating}★ • Phổ thông <$20 chiếm 54.46%`}
          icon={<DollarSign className="h-4.5 w-4.5" />}
        />
      </section>

      {/* Key Insight Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:items-center">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-indigo-200/80 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
            <Sparkles className="h-3 w-3" />
            Key Insight
          </span>
          <p className="tabular-nums">
            <strong className="text-slate-900">Ly cốc sứ (38.51%)</strong> và{' '}
            <strong className="text-slate-900">Bộ ấm chén (31.72%)</strong> chiếm hơn 70% sản phẩm niêm yết. Phân khúc{' '}
            <strong className="text-indigo-700">Mid-range ($20–$60)</strong> thu hút lượng review lớn nhất (32,584 lượt); dáng{' '}
            <strong className="text-slate-900">Nghệ thuật tự nhiên</strong> đạt điểm hài lòng cao nhất (4.56★).
          </p>
        </div>
      </section>

      {/* Row 2: Product Line Breakdown Table (12 cols) */}
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-5">
        <div>
          <h3 className="font-display text-sm font-bold text-slate-900 sm:text-base">
            Cơ cấu Thị hiếu theo 4 Dòng sản phẩm & Phân khúc giá (1,693 SP)
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Thống kê chi tiết phân vị giá (USD), điểm sao trung bình và tỷ lệ tính năng chịu nhiệt/máy rửa bát
          </p>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left text-xs tabular-nums">
            <thead>
              <tr className="border-y border-slate-200 bg-slate-50/80 text-[11px] font-semibold text-slate-500 uppercase">
                <th className="px-3.5 py-2.5">Dòng sản phẩm</th>
                <th className="px-3.5 py-2.5 text-right">Số SP</th>
                <th className="px-3.5 py-2.5 text-right">Tỷ trọng</th>
                <th className="px-3.5 py-2.5 text-right">Min</th>
                <th className="px-3.5 py-2.5 text-right">Median</th>
                <th className="px-3.5 py-2.5 text-right">Mean</th>
                <th className="px-3.5 py-2.5 text-right">P75</th>
                <th className="px-3.5 py-2.5 text-right">Max</th>
                <th className="px-3.5 py-2.5 text-right">Điểm sao</th>
                <th className="px-3.5 py-2.5 text-right">Máy rửa bát</th>
                <th className="px-3.5 py-2.5 text-right">Lò vi sóng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProductLines.map((row) => (
                <tr key={row.categoryId} className="hover:bg-slate-50/80">
                  <td className="px-3.5 py-3 font-semibold text-slate-900">
                    {row.name}{' '}
                    <span className="ml-1 font-mono text-[10px] text-slate-400">
                      {row.categoryId}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 text-right font-bold text-slate-900">{row.count}</td>
                  <td className="px-3.5 py-3 text-right font-semibold text-indigo-700">
                    {row.sharePct.toFixed(2)}%
                  </td>
                  <td className="px-3.5 py-3 text-right text-slate-500">${row.minPrice.toFixed(2)}</td>
                  <td className="px-3.5 py-3 text-right font-medium text-slate-700">
                    ${row.medianPrice.toFixed(2)}
                  </td>
                  <td className="px-3.5 py-3 text-right font-bold text-slate-900">
                    ${row.meanPrice.toFixed(2)}
                  </td>
                  <td className="px-3.5 py-3 text-right text-slate-600">${row.p75Price.toFixed(2)}</td>
                  <td className="px-3.5 py-3 text-right text-slate-500">
                    ${row.maxPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-3.5 py-3 text-right">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {row.avgRating.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 text-right text-slate-700">
                    {row.dishwasherSafePct.toFixed(2)}%
                  </td>
                  <td className="px-3.5 py-3 text-right text-slate-700">
                    {row.microwaveSafePct.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Row 3: 5 Attribute Groups + Price Segment */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Colors (4 cols) */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-indigo-600">
              <Palette className="h-3.5 w-3.5" />
            </span>
            <h3 className="font-display text-sm font-bold text-slate-900">
              Màu sắc (7 màu chủ đạo)
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-500">Phân bố màu men trên 1,693 sản phẩm thực tế</p>

          <div className="mt-4 space-y-2.5 tabular-nums">
            {TASTE_COLORS.map((item) => (
              <div key={item.name}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-slate-300"
                      style={{ backgroundColor: item.swatch ?? '#CBD5E1' }}
                    />
                    <span>{item.name}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400">{item.count} SP</span>
                    <span className="font-semibold text-slate-900">{item.sharePct}%</span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-600"
                    style={{ width: `${Math.min(100, item.sharePct * 2.4)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Styles & Shapes (4 cols) */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-indigo-600">
              <Shapes className="h-3.5 w-3.5" />
            </span>
            <h3 className="font-display text-sm font-bold text-slate-900">
              Phong cách & Hình dáng
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-500">Thị hiếu thiết kế & mức độ hài lòng</p>

          <div className="mt-4 space-y-2.5 tabular-nums">
            <p className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
              Phong cách thiết kế
            </p>
            {TASTE_STYLES.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between gap-2 text-xs">
                <span className="w-36 truncate font-medium text-slate-700">{item.name}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, item.sharePct * 1.3)}%`,
                      backgroundColor: i === 0 ? '#4F46E5' : i === 1 ? '#0284C7' : '#64748B',
                    }}
                  />
                </div>
                <span className="w-12 text-right font-semibold text-slate-900">
                  {item.sharePct}%
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 tabular-nums">
            <p className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
              Hình dáng sản phẩm
            </p>
            <div className="grid grid-cols-2 gap-2">
              {TASTE_SHAPES.map((sh) => (
                <div
                  key={sh.name}
                  className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-2.5 py-2"
                >
                  <p className="text-[11px] font-medium text-slate-600">{sh.name}</p>
                  <div className="mt-0.5 flex items-baseline justify-between">
                    <span className="font-display text-sm font-bold text-slate-900">
                      {sh.sharePct}%
                    </span>
                    <span className="text-[10px] font-medium text-slate-500">
                      {sh.avgRating ? `${sh.avgRating}★` : `${sh.count} SP`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Materials & Price Segments (4 cols) */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-indigo-600">
              <ShoppingBag className="h-3.5 w-3.5" />
            </span>
            <h3 className="font-display text-sm font-bold text-slate-900">
              Chất liệu & Phân khúc giá
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-500">Cấu trúc chất liệu & mức giá bán lẻ (USD)</p>

          <div className="mt-4 space-y-2 tabular-nums">
            <p className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
              Chất liệu gốm sứ
            </p>
            {TASTE_MATERIALS.map((mat, idx) => (
              <div
                key={mat.name}
                className="rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{mat.name}</span>
                  <span className="font-bold text-slate-900">
                    {mat.sharePct}% ({mat.count})
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(3, mat.sharePct)}%`,
                      backgroundColor: idx === 0 ? '#4F46E5' : idx === 1 ? '#0D9488' : '#64748B',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3.5 tabular-nums">
            <p className="mb-2 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
              Phân khúc giá bán lẻ
            </p>
            <div className="space-y-1.5">
              {TASTE_PRICE_SEGMENTS.map((seg) => (
                <div
                  key={seg.code}
                  className="flex items-center justify-between rounded-lg border border-slate-200/70 bg-white px-2.5 py-1.5 text-xs"
                >
                  <div>
                    <span className="font-semibold text-slate-900">{seg.name}</span>
                    <span className="ml-1.5 text-[11px] text-slate-400">{seg.code}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-indigo-700">{seg.sharePct}%</span>
                    <span className="ml-2 text-[11px] text-slate-500">
                      TB ${seg.meanPriceUsd.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Row 4: Google Trends Trajectory (7 cols) + Breakout Keywords (5 cols) */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Google Trends by Country & Product Line */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 xl:col-span-7">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-indigo-600">
              <TrendingUp className="h-3.5 w-3.5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900">
                Xu hướng Tìm kiếm Google Trends (9,005 bản ghi • 235 vùng)
              </h3>
              <p className="text-xs text-slate-500">
                Điểm tìm kiếm trung bình và tốc độ tăng trưởng nửa sau chu kỳ (H2/H1)
              </p>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs tabular-nums">
              <thead>
                <tr className="border-y border-slate-200 bg-slate-50/80 text-[11px] font-semibold text-slate-500 uppercase">
                  <th className="px-3 py-2">Quốc gia</th>
                  <th className="px-3 py-2">Nhóm sản phẩm</th>
                  <th className="px-3 py-2 text-right">Điểm TB</th>
                  <th className="px-3 py-2 text-right">Tăng trưởng H2/H1</th>
                  <th className="px-3 py-2">Phân loại</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTrends.map((t, idx) => (
                  <tr key={`${t.countryCode}-${t.categoryId}-${idx}`} className="hover:bg-slate-50/80">
                    <td className="px-3 py-2.5 font-semibold text-slate-900">
                      <span className="inline-flex items-center gap-2">
                        <CountryFlag code={t.countryCode} size={16} />
                        <span>{t.countryName}</span>
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-slate-700">
                      <p className="font-medium">{t.categoryName}</p>
                      <p className="text-[10px] text-slate-400">{t.topRegions}</p>
                    </td>
                    <td className="px-3 py-2.5 text-right font-bold text-slate-900">
                      {t.avgScore.toFixed(2)}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-700">
                        +{t.h2H1GrowthPct.toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                          t.trendClass === 'Strong Uptrend'
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {t.trendClass}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Breakout Keywords */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 xl:col-span-5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-indigo-600">
              <Flame className="h-3.5 w-3.5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900">
                Từ khóa Thịnh hành Bứt phá (1,247 từ khóa)
              </h3>
              <p className="text-xs text-slate-500">
                Top từ khóa đạt mức tăng trưởng Breakout (+5,000%) trên Google Trends
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2.5 tabular-nums">
            {filteredBreakouts.map((bk) => (
              <div
                key={bk.rank}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-slate-50/50 px-3 py-2.5 text-xs"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-400">#{bk.rank}</span>
                    <CountryFlag code={bk.countryCode} size={14} />
                    <span className="truncate font-mono font-semibold text-slate-900">
                      {bk.keyword}
                    </span>
                  </div>
                  <p className="mt-0.5 pl-6 text-[11px] text-slate-500">{bk.categoryName}</p>
                </div>
                <span className="shrink-0 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/70">
                  {bk.growthLabel}
                </span>
              </div>
            ))}

            {filteredBreakouts.length === 0 && (
              <p className="py-6 text-center text-xs text-slate-400">
                Không có từ khóa Breakout cho bộ lọc hiện tại.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

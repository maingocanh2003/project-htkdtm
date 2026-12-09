import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BrainCircuit,
  Filter,
  MessageSquareQuote,
  RotateCcw,
  SmilePlus,
  Sparkles,
  Star,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  ProductCategoryId,
} from '../data/marketOverviewData';
import {
  ASPECT_SENTIMENTS,
  NLP_MODEL_EVALUATION,
  PRODUCT_LINE_SENTIMENTS,
  REVIEW_SAMPLES,
  SENTIMENT_DATASET_SUMMARY,
  SentimentLabel,
} from '../data/sentimentData';
import { KpiCard } from './KpiCard';
import { CountryFlag } from './CountryFlag';

export const CustomerSentimentDashboard: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | 'Etsy' | 'Amazon'>('all');
  const [selectedSentiment, setSelectedSentiment] = useState<'all' | SentimentLabel>('all');

  const hasCustomFilter =
    selectedCategory !== 'all' || selectedPlatform !== 'all' || selectedSentiment !== 'all';

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedPlatform('all');
    setSelectedSentiment('all');
  };

  const filteredLines = useMemo(() => {
    return PRODUCT_LINE_SENTIMENTS.filter((item) => {
      const catOk = selectedCategory === 'all' || item.categoryId === selectedCategory;
      const platOk = selectedPlatform === 'all' || item.platform === selectedPlatform;
      return catOk && platOk;
    });
  }, [selectedCategory, selectedPlatform]);

  const kpis = useMemo(() => {
    const totalReviews = filteredLines.reduce((s, r) => s + r.totalReviews, 0);
    const pos = filteredLines.reduce((s, r) => s + r.positiveCount, 0);
    const neu = filteredLines.reduce((s, r) => s + r.neutralCount, 0);
    const neg = filteredLines.reduce((s, r) => s + r.negativeCount, 0);
    const avgRating =
      totalReviews > 0
        ? filteredLines.reduce((s, r) => s + r.avgRating * r.totalReviews, 0) / totalReviews
        : 0;

    return {
      totalReviews,
      avgRating: avgRating.toFixed(2),
      positiveCount: pos,
      neutralCount: neu,
      negativeCount: neg,
      positivePct: totalReviews > 0 ? Number(((pos / totalReviews) * 100).toFixed(2)) : 0,
      neutralPct: totalReviews > 0 ? Number(((neu / totalReviews) * 100).toFixed(2)) : 0,
      negativePct: totalReviews > 0 ? Number(((neg / totalReviews) * 100).toFixed(2)) : 0,
    };
  }, [filteredLines]);

  const filteredReviews = useMemo(() => {
    return REVIEW_SAMPLES.filter((r) => {
      const catOk = selectedCategory === 'all' || r.categoryId === selectedCategory;
      const platOk = selectedPlatform === 'all' || r.platform === selectedPlatform;
      const sOk = selectedSentiment === 'all' || r.sentiment === selectedSentiment;
      return catOk && platOk && sOk;
    });
  }, [selectedCategory, selectedPlatform, selectedSentiment]);

  const maxAspectCount = Math.max(
    ...ASPECT_SENTIMENTS.map((a) => Math.max(a.praiseCount, a.complaintCount)),
    1
  );

  return (
    <div className="space-y-4">
      {/* Compact Single-Row Filter Bar */}
      <section className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 pr-1 text-xs font-semibold text-slate-600">
              <Filter className="h-3.5 w-3.5 text-indigo-600" />
              Bộ lọc đánh giá:
            </span>

            <div className="inline-flex h-8.5 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs">
              <CountryFlag code="USA" size={14} />
              <span className="font-semibold text-slate-900">Hoa Kỳ (USA • 1,186 reviews)</span>
            </div>

            <div className="inline-flex h-8.5 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs">
              <span className="font-medium text-slate-500">Dòng SP:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as ProductCategoryId)}
                className="bg-transparent font-semibold text-slate-900 focus:outline-hidden"
              >
                <option value="all">Tất cả 4 dòng SP</option>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.shortName}
                  </option>
                ))}
              </select>
            </div>

            <div className="inline-flex h-8.5 items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
              {(['all', 'Etsy', 'Amazon'] as const).map((plat) => (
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
                  {plat === 'all' ? 'Tất cả sàn' : plat}
                </button>
              ))}
            </div>

            <div className="inline-flex h-8.5 items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
              {(
                [
                  { id: 'all', label: 'Tất cả cảm xúc' },
                  { id: 'positive', label: 'Tích cực' },
                  { id: 'neutral', label: 'Trung lập' },
                  { id: 'negative', label: 'Tiêu cực' },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSentiment(s.id)}
                  className={`rounded-md px-2 py-1 font-medium transition ${
                    selectedSentiment === s.id
                      ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {s.label}
                </button>
              ))}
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
          title="Điểm sao TB (1,186 reviews)"
          value={`${kpis.avgRating} / 5.0`}
          subtitle={`Tổng ${kpis.totalReviews.toLocaleString('en-US')} đánh giá thực tế Amazon & Etsy`}
          icon={<Star className="h-4.5 w-4.5" />}
        />

        <KpiCard
          title="Tỷ lệ cảm xúc Tích cực"
          value={`${kpis.positivePct}%`}
          subtitle={`${kpis.positiveCount} Tích cực • ${kpis.neutralCount} Trung lập (${kpis.neutralPct}%)`}
          icon={<SmilePlus className="h-4.5 w-4.5" />}
        />

        <KpiCard
          title="Tỷ lệ cảm xúc Tiêu cực"
          value={`${kpis.negativePct}%`}
          subtitle={`${kpis.negativeCount} đánh giá tiêu cực (ưu tiên khắc phục đóng gói)`}
          icon={<AlertTriangle className="h-4.5 w-4.5" />}
        />

        <KpiCard
          title="Hiệu năng AI/NLP (Test 238)"
          value={`${NLP_MODEL_EVALUATION.macroF1Pct}% F1`}
          subtitle={`Accuracy ${NLP_MODEL_EVALUATION.accuracyPct}% • ABSA Joint ${NLP_MODEL_EVALUATION.absaJointF1}%`}
          icon={<BrainCircuit className="h-4.5 w-4.5" />}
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
            Trong <strong className="text-slate-900">1,818 lượt khía cạnh</strong> trích xuất từ{' '}
            <strong className="text-slate-900">1,186 đánh giá</strong>,{' '}
            <strong className="text-emerald-700">Chịu nhiệt & Máy rửa bát</strong> đạt tỷ lệ khen cao nhất (57.1%–70.2%), trong khi{' '}
            <strong className="text-rose-700">Đóng gói vận chuyển (Packaging)</strong> là cảnh báo số 1 với 71.95% phàn nàn ở Ly cốc sứ và 71.88% ở Bát đĩa.
          </p>
        </div>
      </section>

      {/* Row 2: Sentiment by Product Line (7 cols) + AI/NLP Model Evaluation (5 cols) */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 xl:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                Phân bố Cảm xúc theo Sàn TMĐT & Dòng sản phẩm
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Số liệu tổng hợp thực tế từ 1,186 bình luận trên Etsy (1,184) và Amazon (2)
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Positive ({SENTIMENT_DATASET_SUMMARY.positivePct}%)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-300" /> Neutral ({SENTIMENT_DATASET_SUMMARY.neutralPct}%)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-500" /> Negative ({SENTIMENT_DATASET_SUMMARY.negativePct}%)
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-3 tabular-nums">
            {filteredLines.map((item) => {
              const neuPct =
                item.totalReviews > 0
                  ? (item.neutralCount / item.totalReviews) * 100
                  : 0;
              return (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-100 bg-slate-50/50 p-3"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-slate-800">
                      <span className="rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                        {item.platform}
                      </span>
                      <span>{item.categoryName}</span>
                      <span className="text-[11px] font-normal text-slate-400">
                        ({item.totalReviews} lượt)
                      </span>
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {item.avgRating.toFixed(2)}
                      </span>
                      <span className="text-emerald-700 font-semibold">
                        +{item.positivePct.toFixed(2)}%
                      </span>
                      <span className="text-rose-600 font-semibold">
                        -{item.negativePct.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200/70">
                    <div
                      className="h-full bg-emerald-500"
                      style={{ width: `${item.positivePct}%` }}
                    />
                    <div
                      className="h-full bg-slate-300"
                      style={{ width: `${neuPct}%` }}
                    />
                    <div
                      className="h-full bg-rose-500"
                      style={{ width: `${item.negativePct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI/NLP Model Evaluation Card */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-5 xl:col-span-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-indigo-600">
                <BrainCircuit className="h-3.5 w-3.5" />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Kết quả Huấn luyện & Kiểm thử AI/NLP
                </h3>
                <p className="text-[11px] text-slate-500">
                  {NLP_MODEL_EVALUATION.modelName}
                </p>
              </div>
            </div>

            <div className="mt-3.5 grid grid-cols-3 gap-2 tabular-nums">
              {NLP_MODEL_EVALUATION.cvComparison.map((cv) => (
                <div
                  key={cv.model}
                  className={`rounded-lg border p-2 text-center ${
                    cv.selected
                      ? 'border-indigo-300 bg-indigo-50/70'
                      : 'border-slate-200/80 bg-slate-50/60'
                  }`}
                >
                  <p className="truncate text-[10px] font-semibold text-slate-600">{cv.model}</p>
                  <p className="mt-0.5 font-display text-sm font-bold text-slate-900">
                    {cv.cvF1.toFixed(2)}%
                  </p>
                  <p className="text-[10px] text-slate-400">CV ±{cv.std}%</p>
                </div>
              ))}
            </div>

            <div className="mt-3.5 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-y border-slate-200 bg-slate-50 text-[10px] font-semibold text-slate-500 uppercase">
                    <th className="px-2 py-2">Lớp (Test 238)</th>
                    <th className="px-2 py-2 text-right">Precision</th>
                    <th className="px-2 py-2 text-right">Recall</th>
                    <th className="px-2 py-2 text-right">F1-Score</th>
                    <th className="px-2 py-2 text-right">N</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {NLP_MODEL_EVALUATION.perClass.map((cls) => (
                    <tr key={cls.label}>
                      <td className="px-2 py-2 font-semibold text-slate-800">{cls.label}</td>
                      <td className="px-2 py-2 text-right text-slate-600">{cls.precision.toFixed(2)}%</td>
                      <td className="px-2 py-2 text-right text-slate-600">{cls.recall.toFixed(2)}%</td>
                      <td className="px-2 py-2 text-right font-bold text-indigo-700">{cls.f1.toFixed(2)}%</td>
                      <td className="px-2 py-2 text-right text-slate-500">{cls.support}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-3.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600 tabular-nums">
            Đối chiếu sao thực tế trên tập test: <strong>Negative 1.54★</strong> (94) •{' '}
            <strong>Neutral 2.98★</strong> (52) • <strong>Positive 4.42★</strong> (92). ABSA Detection F1:{' '}
            <strong className="text-indigo-700">100.00%</strong>.
          </div>
        </div>
      </section>

      {/* Row 3: Aspect-Based Praise vs Complaint Extraction (1,818 aspect records) */}
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-5">
        <div>
          <h3 className="font-display text-sm font-bold text-slate-900 sm:text-base">
            Trích xuất 5 Khía cạnh Khen ngợi & Phàn nàn (ABSA • 1,818 lượt đề cập)
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            So sánh số lượt nhắc tích cực (bên phải) và tiêu cực (bên trái) trên từng khía cạnh chất lượng
          </p>
        </div>

        <div className="mt-4 space-y-3 tabular-nums">
          {ASPECT_SENTIMENTS.map((asp) => {
            const praiseW = (asp.praiseCount / maxAspectCount) * 100;
            const complaintW = (asp.complaintCount / maxAspectCount) * 100;
            return (
              <div
                key={asp.aspect}
                className="grid grid-cols-1 items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/40 p-3 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <p className="text-xs font-bold text-slate-900">
                    {asp.aspectVi}{' '}
                    <span className="font-mono text-[10px] font-normal text-slate-400">
                      ({asp.aspect})
                    </span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Tổng {asp.totalMentions} • Khen: <strong className="text-emerald-700">{asp.praiseCount}</strong> • Trung lập:{' '}
                    <strong>{asp.neutralCount}</strong> • Chê:{' '}
                    <strong className="text-rose-600">{asp.complaintCount}</strong>
                  </p>
                </div>

                {/* Diverging Bar */}
                <div className="flex items-center gap-2 lg:col-span-5">
                  <div className="flex flex-1 justify-end overflow-hidden rounded-l-full bg-slate-100">
                    <div
                      className="h-2.5 rounded-l-full bg-rose-500"
                      style={{ width: `${Math.max(4, complaintW)}%` }}
                    />
                  </div>
                  <div className="h-4 w-px bg-slate-300" />
                  <div className="flex flex-1 overflow-hidden rounded-r-full bg-slate-100">
                    <div
                      className="h-2.5 rounded-r-full bg-emerald-500"
                      style={{ width: `${Math.max(4, praiseW)}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1 text-[11px] lg:col-span-4">
                  <p className="flex items-start gap-1.5 text-emerald-800">
                    <ThumbsUp className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
                    <span>{asp.praiseExample}</span>
                  </p>
                  <p className="flex items-start gap-1.5 text-rose-800">
                    <ThumbsDown className="mt-0.5 h-3 w-3 shrink-0 text-rose-600" />
                    <span>{asp.complaintExample}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Row 4: Sample Annotated Reviews */}
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-indigo-600">
            <MessageSquareQuote className="h-3.5 w-3.5" />
          </span>
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              Mẫu Đánh giá Thực tế đã Gắn nhãn AI/NLP ({filteredReviews.length})
            </h3>
            <p className="text-xs text-slate-500">
              Minh họa trích xuất mệnh đề khen/chê song song từ dữ liệu Amazon & Etsy
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredReviews.map((rv) => (
            <div
              key={rv.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-slate-50/40 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900">
                    <CountryFlag code={rv.countryCode} size={16} />
                    <span>Hoa Kỳ</span>
                    <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                      {rv.platform}
                    </span>
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-semibold tabular-nums ${
                      rv.sentiment === 'positive'
                        ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70'
                        : rv.sentiment === 'negative'
                          ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70'
                          : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {rv.sentiment === 'positive'
                      ? 'Positive'
                      : rv.sentiment === 'negative'
                        ? 'Negative'
                        : 'Neutral'}{' '}
                    ({rv.confidencePct}%)
                  </span>
                </div>

                <p className="mt-2 text-xs font-bold text-slate-900">{rv.productName}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">"{rv.excerptVi}"</p>
                <p className="mt-1 text-[11px] italic text-slate-400">"{rv.excerptOrig}"</p>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5">
                <div className="flex flex-wrap gap-1">
                  {rv.aspectTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-[11px] font-medium text-slate-400 tabular-nums">
                  {rv.rating}★ • {rv.reviewDate}
                </span>
              </div>
            </div>
          ))}

          {filteredReviews.length === 0 && (
            <p className="col-span-2 py-6 text-center text-xs text-slate-400">
              Không có mẫu đánh giá nào khớp bộ lọc hiện tại.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

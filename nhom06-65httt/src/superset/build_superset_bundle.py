"""
Tao goi Import chuan Apache Superset Assets v1 (`kilnscope_superset_dashboards.zip`)
chua Database connection (`ceramic_bi_db`), 4 Datasets (`vw_superset_d1..d4`),
cac Charts va 4 Dashboards de nhap truc tiep qua UI: Settings -> Import Dashboards.

Cach chay:
  python build_superset_bundle.py
"""

from __future__ import annotations

import json
import uuid
import zipfile
from pathlib import Path


def deterministic_uuid(name: str) -> str:
    return str(uuid.uuid5(uuid.NAMESPACE_DNS, f"kilnscope.nhom06.65httt.{name}"))


DB_UUID = deterministic_uuid("db_ceramic_bi_db")

DATASETS = [
    ("vw_superset_d1_market_overview", "D1 - Tong quan thi truong"),
    ("vw_superset_d2_taste_analysis", "D2 - Phan tich thi hieu"),
    ("vw_superset_d3_customer_sentiment", "D3 - Phan tich khach hang AI/NLP"),
    ("vw_superset_d4_supplier_recommendation", "D4 - San pham, NCC & De xuat dat hang"),
]


def build_bundle(out_zip: Path) -> None:
    with zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        root = "kilnscope_superset_export"

        # 1. metadata.yaml
        zf.writestr(
            f"{root}/metadata.yaml",
            "version: 1.0.0\ntype: Dashboard\ntimestamp: '2026-12-09T00:00:00.000000+00:00'\n",
        )

        # 2. Database definition
        zf.writestr(
            f"{root}/databases/ceramic_bi_db.yaml",
            (
                f"database_name: ceramic_bi_db\n"
                f"sqlalchemy_uri: postgresql+psycopg2://postgres:123456@host.docker.internal:5433/ceramic_bi_db\n"
                f"cache_timeout: null\n"
                f"expose_in_sqllab: true\n"
                f"allow_run_async: true\n"
                f"allow_ctas: false\n"
                f"allow_cvas: false\n"
                f"allow_dml: false\n"
                f"allow_csv_upload: false\n"
                f"extra:\n"
                f"  allows_virtual_table_explore: true\n"
                f"uuid: {DB_UUID}\n"
                f"version: 1.0.0\n"
            ),
        )

        # 3. Datasets
        ds_uuids: dict[str, str] = {}
        for view_name, _ in DATASETS:
            ds_uuid = deterministic_uuid(f"ds_{view_name}")
            ds_uuids[view_name] = ds_uuid
            zf.writestr(
                f"{root}/datasets/ceramic_bi_db/{view_name}.yaml",
                (
                    f"table_name: {view_name}\n"
                    f"main_dttm_col: null\n"
                    f"description: View phan tich cho {view_name}\n"
                    f"schema: public\n"
                    f"sql: null\n"
                    f"database_uuid: {DB_UUID}\n"
                    f"uuid: {ds_uuid}\n"
                    f"version: 1.0.0\n"
                ),
            )

        # 4. Charts (2 core charts per Dashboard = 8 charts)
        charts = [
            (
                "d1_top_markets_bar",
                "Top Thi truong Xuat khau Gom su (USD)",
                "echarts_timeseries_bar",
                "vw_superset_d1_market_overview",
                {"groupby": ["country_name"], "metrics": [{"label": "SUM(trade_value_usd)", "expressionType": "SIMPLE", "column": {"column_name": "trade_value_usd"}, "aggregate": "SUM"}]},
            ),
            (
                "d1_yearly_trend_line",
                "Xu huong Kim ngach Gom su 2019-2023",
                "echarts_timeseries_line",
                "vw_superset_d1_market_overview",
                {"x_axis": "year", "groupby": ["category_name_vi"], "metrics": [{"label": "SUM(trade_value_usd)", "expressionType": "SIMPLE", "column": {"column_name": "trade_value_usd"}, "aggregate": "SUM"}]},
            ),
            (
                "d2_color_pie",
                "Co cau Mau sac & Phong cach Gom su",
                "pie",
                "vw_superset_d2_taste_analysis",
                {"groupby": ["color"], "metric": {"label": "SUM(review_count)", "expressionType": "SIMPLE", "column": {"column_name": "review_count"}, "aggregate": "SUM"}},
            ),
            (
                "d2_style_bar",
                "Phan bo Phong cach & Chat lieu",
                "echarts_timeseries_bar",
                "vw_superset_d2_taste_analysis",
                {"groupby": ["style", "material"], "metrics": [{"label": "AVG(market_price_usd)", "expressionType": "SIMPLE", "column": {"column_name": "market_price_usd"}, "aggregate": "AVG"}]},
            ),
            (
                "d3_sentiment_by_category",
                "Phan bo Cam xuc AI/NLP theo Dong San pham",
                "echarts_timeseries_bar",
                "vw_superset_d3_customer_sentiment",
                {"groupby": ["category_name_vi", "sentiment_label"], "metrics": [{"label": "SUM(review_count)", "expressionType": "SIMPLE", "column": {"column_name": "review_count"}, "aggregate": "SUM"}]},
            ),
            (
                "d3_aspect_table",
                "Tong hop Khia canh Khen/Che (ABSA)",
                "table",
                "vw_superset_d3_customer_sentiment",
                {"groupby": ["aspect_category", "aspect_sentiment"], "metrics": [{"label": "SUM(review_count)", "expressionType": "SIMPLE", "column": {"column_name": "review_count"}, "aggregate": "SUM"}]},
            ),
            (
                "d4_supplier_matching_table",
                "Doi chieu Nha cung cap & De xuat Dat hang",
                "table",
                "vw_superset_d4_supplier_recommendation",
                {"groupby": ["country_name", "product_name", "supplier_name"], "metrics": [{"label": "AVG(overall_matching_score)", "expressionType": "SIMPLE", "column": {"column_name": "overall_matching_score"}, "aggregate": "AVG"}, {"label": "SUM(recommended_order_qty)", "expressionType": "SIMPLE", "column": {"column_name": "recommended_order_qty"}, "aggregate": "SUM"}]},
            ),
            (
                "d4_margin_bar",
                "Bien Loi nhuan & Diem Phu hop theo Nha cung cap",
                "echarts_timeseries_bar",
                "vw_superset_d4_supplier_recommendation",
                {"groupby": ["supplier_name"], "metrics": [{"label": "AVG(estimated_margin_pct)", "expressionType": "SIMPLE", "column": {"column_name": "estimated_margin_pct"}, "aggregate": "AVG"}]},
            ),
        ]

        chart_uuids: dict[str, str] = {}
        for slug, title, viz_type, ds_name, params in charts:
            cuuid = deterministic_uuid(f"chart_{slug}")
            chart_uuids[slug] = cuuid
            zf.writestr(
                f"{root}/charts/{slug}.yaml",
                (
                    f"slice_name: {title}\n"
                    f"viz_type: {viz_type}\n"
                    f"params: {json.dumps({**params, 'viz_type': viz_type}, ensure_ascii=False)}\n"
                    f"dataset_uuid: {ds_uuids[ds_name]}\n"
                    f"uuid: {cuuid}\n"
                    f"version: 1.0.0\n"
                ),
            )

        # 5. 4 Dashboards
        dashboards = [
            ("d1_tong_quan_thi_truong", "KilnScope D1 - Tong quan thi truong", ["d1_top_markets_bar", "d1_yearly_trend_line"]),
            ("d2_phan_tich_thi_hieu", "KilnScope D2 - Phan tich thi hieu", ["d2_color_pie", "d2_style_bar"]),
            ("d3_phan_tich_khach_hang", "KilnScope D3 - Phan tich khach hang AI/NLP", ["d3_sentiment_by_category", "d3_aspect_table"]),
            ("d4_ncc_va_de_xuat_dat_hang", "KilnScope D4 - San pham, NCC & De xuat dat hang", ["d4_supplier_matching_table", "d4_margin_bar"]),
        ]

        for slug, title, c_slugs in dashboards:
            duuid = deterministic_uuid(f"dash_{slug}")
            pos = {"DASHBOARD_VERSION_KEY": "v2", "ROOT_ID": {"type": "ROOT", "id": "ROOT_ID", "children": ["GRID_ID"]}, "GRID_ID": {"type": "GRID", "id": "GRID_ID", "children": ["ROW-1"]}}
            row_children = []
            for idx, cs in enumerate(c_slugs, start=1):
                cid = f"CHART-{idx}"
                row_children.append(cid)
                pos[cid] = {
                    "type": "CHART",
                    "id": cid,
                    "children": [],
                    "meta": {"width": 6, "height": 50, "chartId": idx, "uuid": chart_uuids[cs], "sliceName": cs},
                }
            pos["ROW-1"] = {"type": "ROW", "id": "ROW-1", "children": row_children, "meta": {"background": "BACKGROUND_TRANSPARENT"}}

            zf.writestr(
                f"{root}/dashboards/{slug}.yaml",
                (
                    f"dashboard_title: {title}\n"
                    f"description: KilnScope Nhom 06 - 65HTTT\n"
                    f"published: true\n"
                    f"uuid: {duuid}\n"
                    f"position: {json.dumps(pos, ensure_ascii=False)}\n"
                    f"metadata: {json.dumps({'timed_refresh_immune_slices': [], 'expanded_slices': {}, 'refresh_frequency': 0, 'color_scheme': 'supersetColors'}, ensure_ascii=False)}\n"
                    f"version: 1.0.0\n"
                ),
            )


if __name__ == "__main__":
    output_path = Path(__file__).resolve().parent / "kilnscope_superset_dashboards.zip"
    build_bundle(output_path)
    print(f"Generated Apache Superset bundle: {output_path}")

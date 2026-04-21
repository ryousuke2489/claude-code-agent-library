#!/usr/bin/env python3
"""
gws-slides スキル — Google Slides ビルダーライブラリ
gws CLI経由でGoogle Slides APIを操作する共通関数群
"""

import json
import subprocess
import sys
import os
from typing import Optional


# ========== 定数 ==========

SLIDE_W_PT = 720.0   # スライド幅 (pt)
SLIDE_H_PT = 405.0   # スライド高さ (pt)

COLORS = {
    "black":      (0.053, 0.053, 0.053),
    "dark_navy":  (0.102, 0.102, 0.188),
    "dark_card":  (0.118, 0.157, 0.235),
    "card_bg":    (0.149, 0.196, 0.275),
    "accent":     (0.310, 0.275, 0.898),   # インディゴ
    "accent_sub": (0.482, 0.227, 0.929),   # バイオレット
    "highlight":  (0.957, 0.620, 0.043),   # アンバー
    "green":      (0.063, 0.690, 0.506),
    "white":      (1.000, 1.000, 1.000),
    "light_gray": (0.953, 0.957, 0.965),
    "mid_gray":   (0.420, 0.451, 0.502),
    "dark_gray":  (0.200, 0.200, 0.200),
}


# ========== 変換ユーティリティ ==========

def pt(value: float) -> int:
    """pt → EMU変換"""
    return int(value * 12700)

def rgb(r: float, g: float, b: float) -> dict:
    return {"rgbColor": {"red": r, "green": g, "blue": b}}

def color_dict(name: str) -> dict:
    """色名からRGB辞書を生成"""
    c = COLORS[name]
    return rgb(*c)

def solid_fill(color_name: str) -> dict:
    return {"solidFill": {"color": {"opaqueColor": color_dict(color_name)}}}

def rgb_solid_fill(r: float, g: float, b: float) -> dict:
    return {"solidFill": {"color": {"opaqueColor": rgb(r, g, b)}}}


# ========== 要素プロパティ生成 ==========

def elem_props(page_id: str, x: float, y: float, w: float, h: float) -> dict:
    """ページ要素のプロパティ（pt単位で入力）"""
    return {
        "pageObjectId": page_id,
        "size": {
            "width":  {"magnitude": pt(w), "unit": "EMU"},
            "height": {"magnitude": pt(h), "unit": "EMU"},
        },
        "transform": {
            "scaleX": 1, "scaleY": 1,
            "translateX": pt(x), "translateY": pt(y),
            "unit": "EMU"
        }
    }


# ========== 基本リクエスト生成 ==========

def create_slide(slide_id: str, index: Optional[int] = None) -> dict:
    req = {
        "createSlide": {
            "objectId": slide_id,
            "slideLayoutReference": {"predefinedLayout": "BLANK"}
        }
    }
    if index is not None:
        req["createSlide"]["insertionIndex"] = index
    return req

def delete_slide(slide_id: str) -> dict:
    return {"deleteObject": {"objectId": slide_id}}

def create_shape(obj_id: str, shape_type: str, page_id: str,
                 x: float, y: float, w: float, h: float) -> dict:
    return {
        "createShape": {
            "objectId": obj_id,
            "shapeType": shape_type,
            "elementProperties": elem_props(page_id, x, y, w, h)
        }
    }

def create_textbox(obj_id: str, page_id: str,
                   x: float, y: float, w: float, h: float) -> dict:
    return create_shape(obj_id, "TEXT_BOX", page_id, x, y, w, h)

def create_rect(obj_id: str, page_id: str,
                x: float, y: float, w: float, h: float) -> dict:
    return create_shape(obj_id, "RECTANGLE", page_id, x, y, w, h)

def insert_text(obj_id: str, text: str, index: int = 0) -> dict:
    return {
        "insertText": {
            "objectId": obj_id,
            "insertionIndex": index,
            "text": text
        }
    }

def update_shape_bg(obj_id: str, color_name: str) -> dict:
    c = COLORS[color_name]
    return {
        "updateShapeProperties": {
            "objectId": obj_id,
            "fields": "shapeBackgroundFill",
            "shapeProperties": {
                "shapeBackgroundFill": {
                    "solidFill": {
                        "color": {"rgbColor": {"red": c[0], "green": c[1], "blue": c[2]}}
                    }
                }
            }
        }
    }

def update_shape_bg_rgb(obj_id: str, r: float, g: float, b: float) -> dict:
    return {
        "updateShapeProperties": {
            "objectId": obj_id,
            "fields": "shapeBackgroundFill",
            "shapeProperties": {
                "shapeBackgroundFill": {
                    "solidFill": {"color": {"rgbColor": {"red": r, "green": g, "blue": b}}}
                }
            }
        }
    }

def remove_border(obj_id: str) -> dict:
    return {
        "updateShapeProperties": {
            "objectId": obj_id,
            "fields": "outline",
            "shapeProperties": {
                "outline": {"outlineFill": {"solidFill": {"color": {"rgbColor": {}}}}, "weight": {"magnitude": 0, "unit": "PT"}}
            }
        }
    }

def update_text_style(obj_id: str, size_pt: float, bold: bool,
                      color_name: str, font: str = "Noto Sans JP",
                      italic: bool = False) -> dict:
    c = COLORS[color_name]
    return {
        "updateTextStyle": {
            "objectId": obj_id,
            "style": {
                "fontSize": {"magnitude": size_pt, "unit": "PT"},
                "bold": bold,
                "italic": italic,
                "fontFamily": font,
                "foregroundColor": {
                    "opaqueColor": {"rgbColor": {"red": c[0], "green": c[1], "blue": c[2]}}
                }
            },
            "textRange": {"type": "ALL"},
            "fields": "fontSize,bold,italic,fontFamily,foregroundColor"
        }
    }

def update_para_style(obj_id: str, alignment: str = "START",
                      line_spacing: float = 140.0,
                      space_above_pt: float = 0.0,
                      space_below_pt: float = 0.0) -> dict:
    return {
        "updateParagraphStyle": {
            "objectId": obj_id,
            "style": {
                "alignment": alignment,
                "lineSpacing": line_spacing,
                "spaceAbove": {"magnitude": space_above_pt, "unit": "PT"},
                "spaceBelow": {"magnitude": space_below_pt, "unit": "PT"}
            },
            "textRange": {"type": "ALL"},
            "fields": "alignment,lineSpacing,spaceAbove,spaceBelow"
        }
    }

def update_page_bg(page_id: str, color_name: str) -> dict:
    c = COLORS[color_name]
    return {
        "updatePageProperties": {
            "objectId": page_id,
            "fields": "pageBackgroundFill",
            "pageProperties": {
                "pageBackgroundFill": {
                    "solidFill": {
                        "color": {"rgbColor": {"red": c[0], "green": c[1], "blue": c[2]}}
                    }
                }
            }
        }
    }


# ========== 高レベルヘルパー ==========

def add_bg_rect(reqs: list, slide_id: str, n: int,
                color_name: str = "black") -> None:
    """背景全面矩形を追加"""
    oid = f"bg_{n:02d}"
    reqs.append(create_rect(oid, slide_id, 0, 0, SLIDE_W_PT, SLIDE_H_PT))
    reqs.append(update_shape_bg(oid, color_name))
    reqs.append(remove_border(oid))

def add_rect(reqs: list, obj_id: str, slide_id: str,
             x: float, y: float, w: float, h: float,
             color_name: str, rgb_override: Optional[tuple] = None) -> None:
    reqs.append(create_rect(obj_id, slide_id, x, y, w, h))
    if rgb_override:
        reqs.append(update_shape_bg_rgb(obj_id, *rgb_override))
    else:
        reqs.append(update_shape_bg(obj_id, color_name))
    reqs.append(remove_border(obj_id))

def add_text(reqs: list, obj_id: str, slide_id: str,
             text: str, x: float, y: float, w: float, h: float,
             size_pt: float, bold: bool, color_name: str,
             font: str = "Noto Sans JP", align: str = "START",
             line_spacing: float = 140.0) -> None:
    reqs.append(create_textbox(obj_id, slide_id, x, y, w, h))
    reqs.append(insert_text(obj_id, text))
    reqs.append(update_text_style(obj_id, size_pt, bold, color_name, font))
    reqs.append(update_para_style(obj_id, align, line_spacing))

def add_accent_bar(reqs: list, obj_id: str, slide_id: str,
                   x: float, y: float, w: float, h: float,
                   color_name: str = "accent") -> None:
    add_rect(reqs, obj_id, slide_id, x, y, w, h, color_name)


# ========== gws CLI 実行 ==========

def run_batch(presentation_id: str, requests: list, label: str = "") -> dict:
    """batchUpdateを実行する（500リクエストずつ分割）"""
    if not requests:
        return {}

    # 500件ずつ分割
    chunk_size = 400
    chunks = [requests[i:i+chunk_size] for i in range(0, len(requests), chunk_size)]
    last_result = {}

    for i, chunk in enumerate(chunks):
        if label:
            print(f"  [{label}] バッチ {i+1}/{len(chunks)} 送信中... ({len(chunk)} requests)")

        body = json.dumps({"requests": chunk})
        params = json.dumps({"presentationId": presentation_id})

        result = subprocess.run(
            ["gws", "slides", "presentations", "batchUpdate",
             "--params", params, "--json", body],
            capture_output=True, text=True
        )

        if result.returncode != 0:
            print(f"ERROR: {result.stderr}", file=sys.stderr)
            sys.exit(1)

        if result.stdout:
            last_result = json.loads(result.stdout)

    return last_result


def get_presentation(presentation_id: str) -> dict:
    """プレゼンテーション情報を取得"""
    result = subprocess.run(
        ["gws", "slides", "presentations", "get",
         "--params", json.dumps({"presentationId": presentation_id})],
        capture_output=True, text=True
    )
    if result.returncode != 0:
        print(f"ERROR: {result.stderr}", file=sys.stderr)
        sys.exit(1)
    return json.loads(result.stdout)


def delete_all_slides(presentation_id: str) -> int:
    """既存スライドを全削除"""
    pres = get_presentation(presentation_id)
    slides = pres.get("slides", [])
    if not slides:
        return 0

    requests = [{"deleteObject": {"objectId": s["objectId"]}} for s in slides]
    run_batch(presentation_id, requests, "既存スライド削除")
    return len(slides)


def check_token() -> bool:
    """トークンが設定されているか確認"""
    token = os.environ.get("GOOGLE_WORKSPACE_CLI_TOKEN", "")
    if not token:
        print("""
ERROR: GOOGLE_WORKSPACE_CLI_TOKEN が未設定です

取得手順:
1. https://developers.google.com/oauthplayground/ を開く
2. 「Google Slides API v1」→ presentations スコープにチェック
3. 「Authorize APIs」→ Googleアカウントでログイン
4. 「Exchange authorization code for tokens」をクリック
5. Access token をコピー
6. export GOOGLE_WORKSPACE_CLI_TOKEN="ya29.xxxx..." を実行
        """, file=sys.stderr)
        return False
    return True

---
name: gws-slides
description: Google Workspace CLI（gws）を使ってGoogle Slidesプレゼンテーションを自動生成・更新するスキル。HTMLスライド・Markdown・PDF・テキストからGoogle Slidesに直接スライドを作成する。認証はOAuth Playgroundで取得したアクセストークンを使用。
allowed-tools: Bash, Read, Write, Edit, WebFetch, Glob, Grep
user-invocable: true
argument-hint: "[Google Slides URL or presentationId] [コンテンツファイルパス or URL]"
---

# Google Workspace CLI — Slides 自動生成スキル

`gws` CLIを使い、Google Slidesプレゼンテーションへ直接スライドを作成・更新する。
Google Cloud Console不要。OAuth Playgroundで取得したアクセストークンのみで動作。

---

## トリガー条件

以下のいずれかで起動：
- `/gws-slides [URL or ID] [コンテンツ]`
- 「Google Slidesに作成して」「Googleスライドへ移行して」「gwsでスライド作成」

---

## 前提条件チェック（起動時に必ず確認）

```bash
# 1. gws CLIの存在確認
which gws || { echo "ERROR: gws not installed. Run: brew install googleworkspace-cli"; exit 1; }

# 2. アクセストークンの確認
[ -n "$GOOGLE_WORKSPACE_CLI_TOKEN" ] || {
  echo "ERROR: GOOGLE_WORKSPACE_CLI_TOKEN が未設定"
  echo "取得方法 → https://developers.google.com/oauthplayground/"
  echo "スコープ: https://www.googleapis.com/auth/presentations"
  exit 1
}

# 3. 認証テスト（presentation IDを指定してgetを実行）
gws slides presentations get \
  --params "{\"presentationId\": \"$PRESENTATION_ID\"}" 2>&1 | head -5
```

---

## 認証トークン取得手順（初回のみ）

### OAuth Playground を使う方法（Google Cloud不要）

1. ブラウザで開く: https://developers.google.com/oauthplayground/
2. 左パネルの検索欄に `slides` と入力
3. `Google Slides API v1` → `https://www.googleapis.com/auth/presentations` にチェック
4. **「Authorize APIs」** をクリック → Googleアカウントでログイン許可
5. **「Exchange authorization code for tokens」** をクリック
6. `Access token` の値をコピー
7. ターミナルで設定:
   ```bash
   export GOOGLE_WORKSPACE_CLI_TOKEN="ya29.xxxxxxxx..."
   ```

> **注意**: アクセストークンの有効期限は約1時間。期限切れの場合は再取得が必要。

---

## 実行パイプライン

### Phase 1: 情報収集

```
1. presentationId を URL から抽出
   - URL形式: https://docs.google.com/presentation/d/{ID}/edit
   - IDのみの場合はそのまま使用

2. コンテンツ取得
   - HTMLファイル: Read で読み込み → スライド内容をパース
   - Vercel URL: WebFetch で取得 → テキスト抽出
   - PDF: Read（画像として）→ テキスト認識
   - テキスト/MD: そのまま使用
```

### Phase 2: 既存スライド取得 & クリア

```bash
# 既存スライドのIDを取得
SLIDES_JSON=$(gws slides presentations get \
  --params "{\"presentationId\": \"$PRESENTATION_ID\"}")

# 既存スライドを全削除（deleteObjectリクエストを生成）
# スライドIDを抽出してbatchUpdateで一括削除
```

### Phase 3: スライド生成（batchUpdate）

Google Slides API の `batchUpdate` を使ってスライドを順番に作成。

**1スライドの作成フロー:**
```json
[
  {
    "createSlide": {
      "objectId": "slide_01",
      "slideLayoutReference": { "predefinedLayout": "BLANK" }
    }
  },
  {
    "createShape": {
      "objectId": "bg_01",
      "shapeType": "RECTANGLE",
      "elementProperties": {
        "pageObjectId": "slide_01",
        "size": { "width": {"magnitude": 9144000, "unit": "EMU"}, "height": {"magnitude": 5143500, "unit": "EMU"} },
        "transform": { "scaleX": 1, "scaleY": 1, "translateX": 0, "translateY": 0, "unit": "EMU" }
      }
    }
  },
  {
    "updateShapeProperties": {
      "objectId": "bg_01",
      "fields": "shapeBackgroundFill.solidFill.color",
      "shapeProperties": {
        "shapeBackgroundFill": {
          "solidFill": { "color": { "rgbColor": { "red": 0.05, "green": 0.05, "blue": 0.05 } } }
        }
      }
    }
  },
  {
    "createShape": {
      "objectId": "title_01",
      "shapeType": "TEXT_BOX",
      "elementProperties": {
        "pageObjectId": "slide_01",
        "size": { "width": {"magnitude": 8229600, "unit": "EMU"}, "height": {"magnitude": 800000, "unit": "EMU"} },
        "transform": { "scaleX": 1, "scaleY": 1, "translateX": 457200, "translateY": 457200, "unit": "EMU" }
      }
    }
  },
  {
    "insertText": {
      "objectId": "title_01",
      "insertionIndex": 0,
      "text": "スライドタイトル"
    }
  },
  {
    "updateTextStyle": {
      "objectId": "title_01",
      "style": {
        "fontSize": { "magnitude": 36, "unit": "PT" },
        "bold": true,
        "foregroundColor": { "opaqueColor": { "rgbColor": { "red": 1.0, "green": 1.0, "blue": 1.0 } } },
        "fontFamily": "Noto Sans JP"
      },
      "textRange": { "type": "ALL" },
      "fields": "fontSize,bold,foregroundColor,fontFamily"
    }
  }
]
```

### Phase 4: デザインシステム

**カラーパレット（ダーク系）:**
| 用途 | RGB値 |
|------|-------|
| 背景（黒） | 0.05, 0.05, 0.05 |
| 背景（ダークネイビー） | 0.10, 0.10, 0.18 |
| アクセント（インディゴ） | 0.31, 0.27, 0.90 |
| ハイライト（アンバー） | 0.96, 0.62, 0.04 |
| グリーン | 0.06, 0.69, 0.51 |
| 白テキスト | 1.0, 1.0, 1.0 |
| グレーテキスト | 0.42, 0.45, 0.50 |
| カードBG | 0.12, 0.16, 0.24 |

**サイズ規則（EMU換算）:**
| 項目 | pt | EMU |
|------|-----|-----|
| スライド幅 | 720pt | 9,144,000 |
| スライド高さ | 405pt | 5,143,500 |
| 左マージン | 36pt | 457,200 |
| 上マージン | 18pt | 228,600 |
| pt → EMU | ×1 | ×12,700 |

**フォントサイズ（PT単位）:**
| 要素 | サイズ |
|------|--------|
| メインタイトル | 36-44pt |
| セクション見出し | 24-28pt |
| カード見出し | 16-20pt |
| 本文 | 12-14pt |
| キャプション | 10-11pt |
| KPI数値 | 40-52pt |

---

## コマンドテンプレート

### 現在のスライド取得
```bash
gws slides presentations get \
  --params '{"presentationId": "PRESENTATION_ID"}' \
  | python3 -c "import json,sys; d=json.load(sys.stdin); [print(s['objectId']) for s in d.get('slides',[])]"
```

### 既存スライドを全削除してからbatchUpdate
```bash
# Step 1: 既存スライドID取得
SLIDE_IDS=$(gws slides presentations get \
  --params "{\"presentationId\": \"$PID\"}" \
  | python3 -c "
import json, sys
d = json.load(sys.stdin)
ids = [s['objectId'] for s in d.get('slides', [])]
print(json.dumps(ids))
")

# Step 2: 削除リクエスト生成 & 実行
python3 -c "
import json, subprocess, os
ids = $SLIDE_IDS
requests = [{'deleteObject': {'objectId': sid}} for sid in ids]
if requests:
    body = json.dumps({'requests': requests})
    subprocess.run(['gws', 'slides', 'presentations', 'batchUpdate',
                    '--params', json.dumps({'presentationId': '$PID'}),
                    '--json', body], check=True)
print('Deleted', len(ids), 'slides')
"
```

### スライドを一括作成
```bash
python3 /tmp/gws_create_slides.py
```

---

## スクリプト生成規則

### Python スクリプト（/tmp/gws_create_slides.py）の構造

```python
#!/usr/bin/env python3
"""Google Slides 自動生成スクリプト — gws CLI経由"""

import json
import subprocess
import sys
import os

PRESENTATION_ID = "YOUR_PRESENTATION_ID"
TOKEN = os.environ.get("GOOGLE_WORKSPACE_CLI_TOKEN", "")

def run_batch(requests: list) -> dict:
    """batchUpdateを実行する"""
    if not requests:
        return {}
    body = json.dumps({"requests": requests})
    params = json.dumps({"presentationId": PRESENTATION_ID})
    result = subprocess.run(
        ["gws", "slides", "presentations", "batchUpdate",
         "--params", params, "--json", body],
        capture_output=True, text=True
    )
    if result.returncode != 0:
        print(f"ERROR: {result.stderr}", file=sys.stderr)
        sys.exit(1)
    return json.loads(result.stdout) if result.stdout else {}

def pt_to_emu(pt: float) -> int:
    """ポイント → EMU 変換"""
    return int(pt * 12700)

def rgb(r: float, g: float, b: float) -> dict:
    """RGB色辞書を生成"""
    return {"rgbColor": {"red": r, "green": g, "blue": b}}

def size(w_pt: float, h_pt: float) -> dict:
    return {
        "width": {"magnitude": pt_to_emu(w_pt), "unit": "EMU"},
        "height": {"magnitude": pt_to_emu(h_pt), "unit": "EMU"}
    }

def transform(x_pt: float, y_pt: float) -> dict:
    return {
        "scaleX": 1, "scaleY": 1,
        "translateX": pt_to_emu(x_pt),
        "translateY": pt_to_emu(y_pt),
        "unit": "EMU"
    }

def elem_props(page_id: str, x: float, y: float, w: float, h: float) -> dict:
    return {
        "pageObjectId": page_id,
        "size": size(w, h),
        "transform": transform(x, y)
    }

# === スライドごとの生成関数 ===
# slide_01(), slide_02(), ... を実装

def main():
    # 1. 既存スライド削除
    # 2. スライドを順番に生成
    # 3. 完了メッセージ
    pass

if __name__ == "__main__":
    main()
```

---

## 実行時の注意事項

### バッチサイズの制限
- 1回の `batchUpdate` リクエストの最大数: **500リクエスト**
- スライド数が多い場合は50リクエストごとに分割して送信

### エラーハンドリング
- `401 Unauthorized` → トークン期限切れ。OAuth Playgroundで再取得
- `403 Forbidden` → スコープ不足。`presentations` スコープを再確認
- `404 Not Found` → presentationId の誤り
- `400 Bad Request` → JSONリクエスト形式の誤り（objectIdの重複など）

### objectId の命名規則
```
slide_{n}           # スライド本体
bg_{n}              # 背景矩形
title_{n}           # タイトルテキスト
subtitle_{n}        # サブタイトル
card_{n}_{m}        # カード {m番目}
kpi_{n}_{m}         # KPI数値
text_{n}_{m}        # テキストボックス
accentbar_{n}       # アクセントバー
```
※ {n} はスライド番号（01〜）、{m} は同一スライド内の要素番号

---

## 出力・完了報告

実行完了後に以下を報告：
- 生成したスライド枚数
- Google Slides の編集URL
- エラーがあった場合は原因と対処法

```
✅ 21枚のスライドをGoogle Slidesに生成しました

URL: https://docs.google.com/presentation/d/{ID}/edit
```

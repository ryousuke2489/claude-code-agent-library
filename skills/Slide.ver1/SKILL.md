---
name: Slide.ver1
description: 経営層向け品質のHTMLスライド資料を生成するSkill。reveal.jsベースの自己完結型HTMLファイル。McKinsey/BCG級のデザイン品質を標準とする。
allowed-tools: Bash, Read, Write, Edit, WebFetch, WebSearch, Glob, Grep
user-invocable: true
argument-hint: "[トピック or 参考ファイルパス or テンプレート指定(p01/p05/p06/p07/p11)]"
---

# Executive Slide Skill

経営層・取締役会・投資家向けに耐えうる品質のHTMLスライド資料を生成する。
reveal.jsベースの自己完結型HTMLファイル。ブラウザ単体で閲覧・PDF出力が可能。

---

## 品質基準（最優先ルール）

### 絶対禁止事項

以下は**いかなる場合も使用しない**：

| 禁止項目 | 理由 |
|---|---|
| 絵文字・アイコン文字（Unicode絵文字全般） | ビジネス文書としての品位を損なう |
| 感嘆符（!）の多用 | 安易な強調表現。1資料中に2個以下 |
| カジュアル表現（「ヤバい」「神」「最強」等） | 経営判断の場にそぐわない |
| 装飾目的のみの視覚要素 | 情報伝達に寄与しない要素は排除 |
| 曖昧な定性表現（「大幅に」「飛躍的に」） | 具体的な数値・比率で示す |
| 根拠のない主張・未検証の数値 | 出典を明示できない情報は含めない |
| 過度なアニメーション・演出 | 注意を散漫にする。遷移はfadeのみ |

### コンテンツ品質基準

| 基準 | 要求水準 |
|---|---|
| **定量性** | 主張は必ず数値・比率・金額で裏付ける |
| **出典明示** | 全スライドに出典を記載（`.source-line`） |
| **構造化** | 1スライド1メッセージ。結論を冒頭に配置 |
| **情報密度** | 余白30-40%を確保。詰め込みを避ける |
| **表現の格調** | 体言止め・断定調を基本とする。「です・ます」は不要 |
| **用語の一貫性** | 同一概念に複数の表記を使わない |

### タイポグラフィ基準

| 要素 | フォント | ウェイト | サイズ目安 |
|---|---|---|---|
| スライド見出し | Noto Serif JP | 700 | 1.2-1.4em |
| サブ見出し・ラベル | Noto Serif JP | 700 | 0.46-0.55em |
| 本文・箇条書き | Noto Sans JP | 300 | 0.42-0.5em |
| 数値ハイライト | Cormorant Garamond | 600 | 1.5-2.0em |
| 装飾テキスト・番号 | Cormorant Garamond | 300-600 | 用途による |
| 出典・注釈 | Noto Sans JP | 300 | 0.35em |

**ウェイト使用ルール:**
- 300（Light）: 本文、補足、出典。情報の階層を下げる
- 400（Regular）: 中間的な強調
- 600-700（Semi-Bold/Bold）: 見出し、強調数値。視線の起点

---

## トリガー

以下のいずれかで起動：
- `/Slide.ver1 [トピック or ファイルパス]`
- 「HTMLスライド」「HTMLプレゼン」「HTML資料」を含む発話
- テンプレートファイルパスの直接指定

---

## テンプレートライブラリ

### テンプレート一覧

5つの検証済みデザインテンプレート。共通のフォント・設計言語を持つ。

| ID | ファイル | 視覚的特徴 | 最適用途 |
|---|---|---|---|
| **p01** | `p01_refined_gold.html` | コーナーボーダー装飾 | 戦略フレームワーク、ポジショニング |
| **p05** | `p05_ghost_number.html` | 背景ゴースト文字の奥行き | 工程説明、階層構造 |
| **p06** | `p06_vertical_gold_bar.html` | 左サイド縦アクセントライン | エコシステム図、Before/After比較 |
| **p07** | `p07_charcoal_gold.html` | チャコール×ゴールドの重厚感 | データ比較、ニュースダイジェスト |
| **p11** | `p11_diagonal_split.html` | 斜めクリップパスのモダン感 | KPIダッシュボード、メトリクス |

**格納場所:** `04_Claude_Code/スライド/`

### テンプレート自動選定

| コンテンツ性質 | 推奨 |
|---|---|
| 経営報告・戦略提案 | **p01** |
| 手順・プロセス説明 | **p05** |
| 比較分析・エコシステム | **p06** |
| ニュースまとめ・データ可視化 | **p07** |
| KPI・メトリクス | **p11** |

### テンプレート使用手順

1. テンプレートファイルを `Read` で読み込む
2. CSSスタイル部分を流用し、`<div class="slides">` 内をコンテンツで置換
3. 追加CSSが必要な場合、テンプレートの設計言語に統一して追記

---

## 共通デザインシステム

### フォント

```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Noto+Sans+JP:wght@300;400;700&family=Noto+Serif+JP:wght@400;700&display=swap');
```

| フォント | 用途 | 印象 |
|---|---|---|
| Noto Serif JP | 見出し・セクション名 | 格式・権威・信頼 |
| Noto Sans JP | 本文・箇条書き・補足 | 可読性・明瞭さ |
| Cormorant Garamond | 数値・装飾・オーバーライン | エレガンス・国際的な洗練 |

### カラーパレット

#### Navy系（p01/p05/p06/p11）
```css
--navy: #0f172a;  --gold: #b8860b;  --gold-light: #faf5e4;
--bg: #fafaf8;    --border: #e8e5df; --muted: #6b7280;
--green: #15803d; --red: #b91c1c;
```

#### Charcoal系（p07）
```css
--charcoal: #2d2d2d; --gold: #c9a84c;  --gold-light: #f8f3e6;
--bg: #f7f6f4;       --border: #e0ddd7; --muted: #7a7570;
--green: #15803d;     --red: #b91c1c;
```

### 色使いの原則

- **主色（Navy/Charcoal）**: 見出し、キーメッセージ背景、強調テキスト
- **アクセント（Gold）**: 数値ハイライト、区切り線、セクション番号。控えめに
- **背景（Bg）**: スライド全体の基調。目に優しいオフホワイト
- **抑制色（Muted）**: 本文、補足、箇条書き。情報の階層を下げる
- **意味色（Green/Red）**: ポジティブ/ネガティブの意味的区別のみに使用。装飾目的で使わない

### 共通コンポーネント

| コンポーネント | クラス | 用途 |
|---|---|---|
| タイトルスライド | `.title-slide` | 表紙。data-background-colorでダーク背景 |
| セクション区切り | `.section-divider` | 中表紙。Cormorant Garamondのオーバーライン |
| キーメッセージ | `.key-message` | スライド冒頭の結論ボックス（ダーク背景+Gold左ボーダー） |
| コンテンツスライド | `.content-slide` | 本文スライド。text-align:left |
| 出典表記 | `.source-line` | 左下に出典。全スライド必須 |
| ページ番号 | `.page-num` | 右下にCormorant Garamondで表記 |

### p07拡張コンポーネント

p07は最も多くのコンポーネントを持ち、汎用性が高い。

| コンポーネント | クラス | 用途 |
|---|---|---|
| 3列比較 | `.compare-grid` | 並列比較グリッド |
| ロードマップ | `.roadmap` + `.roadmap-row` | ガントチャート |
| トピック一覧 | `.topics-list` + `.topic-row` | 番号付きリスト |
| 情報カード | `.detail-grid` / `.detail-grid.three-col` | 2列/3列カードレイアウト |
| 強調カード | `.detail-box.highlight-box` | Gold-light背景のカード |
| 数値表示 | `.highlight-stat` + `.highlight-stat-label` | 大きな数値+ラベル |
| 比率バー | `.price-bars` + `.price-row` | 横棒グラフ |
| まとめバー | `.bottom-bar` | スライド下部のCharcaol帯 |
| 全幅カード | `.detail-box.wide` | grid-column: 1/-1 |

---

## パイプライン

```
Phase 1: 要件特定 → Phase 2: 構成設計 → Phase 3: コンテンツ設計 → Phase 4: HTML生成 → Phase 5: 品質検証
```

十分な情報がある場合、Phase 1はスキップ。テンプレート指定時はテイスト確認も不要。

---

## Phase 1: 要件特定

| パラメータ | 必須 | デフォルト |
|---|---|---|
| **トピック** | YES | - |
| **目的** | YES | 情報共有 |
| **対象者** | NO | 経営層 |
| **テンプレート** | NO | 自動選定 |
| **枚数** | NO | balanced (5-15枚) |
| **言語** | NO | ja |
| **参考資料** | NO | なし |

---

## Phase 2: 構成設計

### 構成フレームワーク

#### A: 提案・ピッチ型
1. タイトル → 2. エグゼクティブサマリー → 3. 課題定義 → 4. 市場環境 → 5. 提案内容 → 6. ソリューション → 7. ROI → 8. 実行計画 → 9. 体制 → 10. Next Steps

#### B: 研修・教育型
1. タイトル → 2. ゴール → 3. アジェンダ → 4-6. セクション → 7. ワーク → 8. まとめ → 9. Q&A → 10. 参考

#### C: 報告・レビュー型
1. タイトル → 2. KPIサマリー → 3. ハイライト → 4. 詳細分析 → 5. 課題と対策 → 6. アクション → 7. Appendix

#### D: 情報共有型（ニュースダイジェスト等）
1. タイトル → 2. トピック一覧 → 3-N. 各トピック（セクション区切り+詳細） → N+1. 構造まとめ → N+2. エンド

---

## Phase 3: コンテンツ設計

### 設計原則

1. **結論先行（Pyramid Principle）**: 各スライド冒頭のkey-messageに結論を置く。詳細は下部に展開
2. **1スライド1メッセージ**: 伝えたい論点を1つに絞る。補足は別スライドまたはAppendixへ
3. **定量ファースト**: 主張は数値で裏付ける。定性的な記述は数値の補足としてのみ使用
4. **視覚的階層**: フォントサイズ・ウェイト・色で情報の優先順位を明確に表現
5. **余白の確保**: スライド面積の30-40%を余白とする。密度の高い情報は分割

### テキスト作成ルール

| 項目 | ルール |
|---|---|
| **見出し** | 15文字以内。体言止めまたは断定調 |
| **key-message** | 1-2文。結論を明確に。冗長な前置き不要 |
| **箇条書き** | 1項目1行。並列構造を維持（名詞で揃える or 動詞で揃える） |
| **数値** | 通貨記号+数値、%、倍率で表記。「約」は使用可だが「大幅に」は不可 |
| **出典** | 「Source: 組織名 (YYYY-MM-DD)」の形式 |
| **敬体** | 不使用。体言止め・断定調・名詞句を基本とする |

### 視覚要素の選定基準

| データの性質 | 推奨する図解 |
|---|---|
| 時系列の変化 | 横棒バー（`.price-bars`）、ロードマップ |
| 2-3項目の比較 | 3列比較（`.compare-grid`）、2列カード |
| 単一の強調数値 | 数値ハイライト（`.highlight-stat`） |
| 構造・関係性 | ハブ&スポーク、フロー図 |
| Before/After | 2列カード+色分けボーダー |
| カテゴリ別の詳細 | 情報カード（`.detail-grid`） |

---

## Phase 4: HTML生成

### 生成フロー

1. テンプレートを `Read` で読み込む
2. `<style>` ブロックのCSSをそのまま流用
3. コンテンツ固有のCSSが必要な場合、テンプレートの設計言語に統一して `</style>` 直前に追記
4. `<div class="slides">` 内にスライドを展開
5. reveal.js設定は固定: `{hash:true, transition:'fade', transitionSpeed:'slow', center:true}`

### スライド構成パターン

#### タイトルスライド
```html
<section class="title-slide" data-background-color="#2d2d2d">
  <p class="overline">{カテゴリ英語名}</p>
  <h1>{メインタイトル}</h1>
  <div class="divider"></div>
  <p class="subtitle">{サブタイトル}</p>
  <p class="date">{YYYY.MM.DD}</p>
</section>
```

#### セクション区切り
```html
<section class="section-divider" data-background-color="#f7f6f4">
  <p class="overline">{Section 01}</p>
  <h2>{セクション名}</h2>
  <div class="divider"></div>
</section>
```

#### コンテンツスライド（標準）
```html
<section class="content-slide">
  <div class="key-message">{結論を1-2文で}</div>
  <h2>{見出し} <span class="accent">{強調部分}</span></h2>
  <div class="detail-grid">
    <div class="detail-box">
      <div class="detail-box-title">{カテゴリ}<span class="gold">{強調}</span></div>
      <ul>
        <li><strong>{要点}</strong> {補足}</li>
      </ul>
    </div>
  </div>
  <div class="source-line">Source: {出典} ({日付})</div>
  <div class="page-num">{N}</div>
</section>
```

#### 数値インパクトスライド
```html
<section class="content-slide">
  <div class="key-message">{数値の意味を1文で}</div>
  <h2>{見出し}</h2>
  <div class="detail-grid three-col">
    <div class="detail-box highlight-box" style="text-align:center">
      <div class="highlight-stat">{$122B}</div>
      <div class="highlight-stat-label">{ラベル}</div>
    </div>
    <!-- 2-3列 -->
  </div>
  <div class="source-line">Source: {出典}</div>
  <div class="page-num">{N}</div>
</section>
```

#### 比較スライド
```html
<section class="content-slide">
  <div class="key-message">{比較の結論}</div>
  <h2>{見出し}</h2>
  <div class="compare-grid">
    <div class="compare-header">{列1}</div>
    <div class="compare-header highlight-col">{列2（強調）}</div>
    <div class="compare-header">{列3}</div>
    <div class="compare-body"><ul style="padding-left:1em"><li>{内容}</li></ul></div>
    <div class="compare-body highlight-col"><ul style="padding-left:1em"><li>{内容}</li></ul></div>
    <div class="compare-body"><ul style="padding-left:1em"><li>{内容}</li></ul></div>
  </div>
  <div class="source-line">Source: {出典}</div>
  <div class="page-num">{N}</div>
</section>
```

#### まとめスライド
```html
<section class="content-slide">
  <div class="key-message">{全体の結論}</div>
  <h2>{見出し}</h2>
  <!-- compare-grid or detail-grid で構造化 -->
  <div class="bottom-bar">{1行のテイクアウェイ}</div>
  <div class="page-num">{N}</div>
</section>
```

---

## Phase 5: 品質検証

### 必須チェックリスト

**構造品質:**
- [ ] 全スライドに `.key-message` が配置されているか
- [ ] 1スライド1メッセージが守られているか
- [ ] セクション間に `.section-divider` が挟まれているか
- [ ] ページ番号が連番で正しいか

**情報品質:**
- [ ] 全スライドに `.source-line` で出典が明示されているか
- [ ] 数値データに出典があるか
- [ ] 定性的な主張が数値で裏付けられているか
- [ ] 用語の表記が資料全体で統一されているか

**デザイン品質:**
- [ ] 絵文字・装飾文字が一切含まれていないか
- [ ] フォントウェイトの階層が正しいか（見出し700、本文300）
- [ ] 色使いがパレット内に収まっているか
- [ ] 余白が十分に確保されているか（30-40%）
- [ ] テンプレートの設計言語が一貫しているか

**表現品質:**
- [ ] 感嘆符が2個以内か
- [ ] カジュアル表現が含まれていないか
- [ ] 「大幅に」「飛躍的に」等の曖昧な定性表現がないか
- [ ] 体言止め・断定調で統一されているか

### 出力後アクション
1. `open {出力パス}` でブラウザ確認
2. PDF出力: `?print-pdf` パラメータ付きURLで印刷

---

## 出力先

```
04_Claude_Code/スライド/YYYY-MM-DD_{タイトル}.html
```

会社関連の場合:
```
10_AI組織/{会社名}/{部署名}/アウトプット/YYYY-MM-DD_[スライド]_{タイトル}.html
```

---

## 連携

| 連携先 | 内容 |
|---|---|
| スライド資料Skill | 構成設計ロジックを共有 |
| 品質レビュー | 完成スライドの品質チェック |

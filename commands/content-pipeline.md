# コンテンツ制作パイプライン

全事業のコンテンツ制作（教材・記事・SNS・LP・提案資料・スライド）を実行するコマンドです。
フリーランス向け教材から法人向け提案資料まで対応します。

## 前提コンテキスト

まず以下を読むこと：
- `~/.claude/CLAUDE.md`
- `/Users/ryousuke/Library/Mobile Documents/com~apple~CloudDocs/10_AI組織/株式会社Start/CLAUDE.md`

**入力情報として必要なもの**:
- コンテンツの種類（教材/記事/SNS/LP/提案資料/スライド）
- ターゲット読者・視聴者
- コンテンツの目的（認知拡大/リード獲得/販売/教育）
- 使用チャネル（X/Note/YouTube/メルマガ/自社サイト）

---

## コンテンツ種別ルーティング

### A. 教材コンテンツ（`education/` 向け）

`~/.claude/skills/content-engine`、`~/.claude/skills/article-writing`、`~/.claude/skills/brand-voice` を参照して：

1. **カリキュラム設計**
   - 学習目標の明確化（この教材を終えたら何ができるか）
   - 単元構成（5〜8セクション）
   - 各単元の所要時間・難易度設計

2. **コンテンツ本体制作**
   - テキスト教材（Markdown形式）
   - 演習・ワーク設計
   - チェックリスト・まとめ

3. **販売ページ用コピー**
   - FAB（Feature/Advantage/Benefit）構造で作成
   - 「誰のための教材か」を冒頭で明確化
   - 薬機法・特商法に準拠した表現を使用

---

### B. SNS・発信コンテンツ

`~/.claude/skills/x-auto-post`、`~/.claude/skills/crosspost`、`~/.claude/skills/brand-voice` を参照して：

1. **X（Twitter）投稿**
   - 1投稿140字以内
   - 3本のバリエーション（問題提起型・ノウハウ型・ストーリー型）
   - ハッシュタグ設計

2. **Note記事**
   - タイトル候補3案
   - 構成案（1,500〜3,000字）
   - SEO対応（`~/.claude/skills/seo` 参照）

3. **マルチチャネル展開**
   - X → Note → メルマガの横展開スケジュール
   - チャネルごとのトーン調整

---

### C. LP・販売ページ

`~/.claude/skills/frontend-design`、`~/.claude/skills/seo`、`~/.claude/skills/article-writing` を参照して：

1. **コピーライティング**
   - AIDA構造（Attention/Interest/Desire/Action）
   - ヒーロー文言（3秒で伝わる価値提案）
   - 社会的証明・FAQ・CTA設計

2. **ページ構成設計**
   - セクション構成（7〜10セクション）
   - モバイルファーストのUX設計
   - A/Bテスト用バリエーション

3. **HTMLプロトタイプ**（product-builderと連携）
   - LPのHTMLモックアップ
   - `~/.claude/skills/frontend-design` のアンチテンプレートポリシー遵守

---

### D. 提案資料・スライド

`~/.claude/skills/frontend-slides`、`~/.claude/skills/investor-materials`、`~/.claude/skills/brand-voice` を参照して：

1. **法人向け提案資料**
   - エグゼクティブサマリー（1ページ）
   - 課題→解決策→実績→提案→価格→次のアクション の構成
   - ビジュアル設計（表・グラフ・アイコン活用）

2. **ピッチデッキ**
   - 10枚構成（Problem/Solution/Market/Product/Traction/Team/Financials/Ask）
   - `~/.claude/skills/investor-materials` の品質水準

3. **研修・セミナー資料**
   - 90分講義のスライド構成（20〜30枚）
   - ワーク・演習の組み込み
   - 配布資料・ハンドアウト

---

### E. 動画・YouTube台本

`~/.claude/skills/content-engine`、`~/.claude/skills/brand-voice` を参照して：

1. **YouTube動画台本**
   - オープニング（30秒：視聴継続フック）
   - 本編（8〜12分：3章構成）
   - CTA（チャンネル登録・コメント・次の動画）

2. **Shorts台本**
   - 60秒以内
   - 最初の3秒で完結するフック
   - テロップ設計

---

## Gate: CEO確認（コンテンツ公開前）

```
【コンテンツGate 確認事項】
1. 表現はCore Valuesに合っているか？（誇張・センセーショナルな表現がないか）
2. ターゲットに届く内容になっているか？
3. 公開承認・修正差し戻し？
```

---

## アウトプット保存先

| 種類 | 保存先 |
|-----|-------|
| 教材 | `freelance/education/` または `enterprise/dx-efficiency/` |
| SNS素材 | 対象事業フォルダ配下 |
| LP・販売ページ | `own-business/products/` 配下 |
| 提案資料 | `enterprise/new-business/` または `enterprise/dx-efficiency/` |

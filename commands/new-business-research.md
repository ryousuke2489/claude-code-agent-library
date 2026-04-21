# 新規事業調査コマンド

単体の事業アイデアを素早く調査・評価するコマンドです。
Go/NoGoの判断材料を1時間以内に揃えることを目標とします。

## 実行手順

まず以下を読んでコンテキストを把握すること：
- `~/.claude/CLAUDE.md`
- `/Users/ryousuke/Library/Mobile Documents/com~apple~CloudDocs/10_AI組織/株式会社Start/CLAUDE.md`

---

## 並列調査（3名同時実行）

### market-researcher（機会発見スカウト）
まず `.claude/agents/market-researcher.md` を読んでから開始せよ。

**あなたの視点**: 「このビジネスアイデアには本当に市場が解決を求めているペインがあるか？」を事実ベースで検証する。

調査項目（各5点）：
1. 市場の実態確認（TAM・ユーザーの声収集）
2. Why Analysis（なぜ解決されていないか）
3. 市場規模概算
4. Anti-Pattern該当性チェック
5. 類似事例の調査

### biz-architect（競合・差別化の余地）
まず `.claude/agents/biz-architect.md` を読んでから開始せよ。

**あなたの視点**: 「既存解決策や競合が存在するか。差別化の余地はどこにあるか。」

調査項目（各5点）：
1. 直接競合調査（最低8社）
2. 間接競合調査
3. マネタイズモデル比較
4. 競合の弱点・差別化仮説
5. 空白地帯の特定

### product-builder（実現可能性）
まず `.claude/agents/product-builder.md` を読んでから開始せよ。

**あなたの視点**: 「このビジネスをPMFするマネタイズモデルとGTM戦略を設計する。」

設計項目（各5点）：
1. BMC設計（9要素）
2. マネタイズモデル比較（4案）
3. PMF検証方法
4. GTM戦略の初案
5. 撤退基準

---

## 統合レポート

3名のレポートが揃ったら、以下の形式で統合サマリーを作成しCEOに提示すること：

```markdown
## エグゼクティブサマリー

**アイデア概要**: [1行]
**推薦**: Go / 条件付きGo / NoGo

### 3名の推薦結果
| Agent | 推薦 | 根拠（1行） |
|-------|------|-----------|
| market-researcher | | |
| biz-architect | | |
| product-builder | | |

### 最重要ファクト（3点）
1.
2.
3.

### CEOへの判断依頼
[Go/NoGoを判断するために必要な確認事項を明記]
```

保存先: `/Users/ryousuke/Library/Mobile Documents/com~apple~CloudDocs/10_AI組織/株式会社Start/own-business/new-business/`

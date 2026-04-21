# 新規プロダクト開発フロー

株式会社Startの新規プロダクト・新規事業開発を実行するコマンドです。
北原メソッド（0→1フェーズ）× AI駆動経営の設計原則に基づいて動きます。

> **ヘルスケア・医療・ウェルネス系の事業は `/healthcare-d2c` コマンドを使うこと。**
> 薬機法・個人情報保護法（要配慮個人情報）への対応が組み込まれたフローになっています。

## 実行手順

まず以下を読んでコンテキストを把握すること：
- `~/.claude/CLAUDE.md`
- `/Users/ryousuke/Library/Mobile Documents/com~apple~CloudDocs/10_AI組織/株式会社Start/CLAUDE.md`
- `/Users/ryousuke/Library/Mobile Documents/com~apple~CloudDocs/10_AI組織/株式会社Start/組織マニュアル.md`

---

## Phase 1: 調査フェーズ（並列実行）

### market-researcher への指示
まず `.claude/agents/market-researcher.md` を読み、自分の役割・使えるTools・Skills方論を確認してから作業を開始せよ。

**あなたの視点**: このプロダクトアイデアには本当に市場が解決を求めているペインがあるか？を事実ベースで検証する。

以下を調査してレポートを作成せよ：
1. ペインの実在確認（市場規模・ユーザーの声の収集）
2. Why Analysis（なぜ今解決されていないか）
3. 競合12社以上の調査（マネタイズモデル比較含む）
4. TAM/SAM/SOM試算
5. Anti-Patternチェック（CLAUDE.mdのAnti-Valuesに抵触しないか）
6. CEOへの推薦: Go / NoGo / 条件付きGo

### biz-architect への指示
まず `.claude/agents/biz-architect.md` を読み、自分の役割を確認してから作業を開始せよ。

**あなたの視点**: このアイデアでどんなビジネスモデルなら成立するか？マネタイズとPMFを設計する。

以下を設計してレポートを作成せよ：
1. BMC（ビジネスモデルキャンバス）9要素
2. マネタイズモデル比較（最低4案）
3. 推奨モデルの根拠（ROI・スケーラビリティ）
4. プロダクトポートフォリオ上の位置づけ（FL/SL/落下防止柵）
5. 初期KPI設定と撤退基準
6. CEOへの推薦: Go / NoGo / 条件付きGo

両者のレポートが揃ったら統合サマリーを作成し、CEOに提示せよ。

---

## Gate 1: CEO確認（方向性確認）

CEOに以下を提示して判断を求めること：

```
【Gate 1 確認事項】
1. ターゲット・ペインの方向性は合っているか？
2. 推奨マネタイズモデルに同意するか？
3. Go / NoGo / 条件付きGo？

選択肢:
A. Go → Phase 2（実装）に進む
B. ターゲット変更 → market-researcherに差し戻し（調査データは再利用）
C. モデル変更 → biz-architectに差し戻し（調査データは再利用）
D. NoGo → 終了
```

---

## Phase 2: 実装フェーズ

### product-builder への指示
まず `.claude/agents/product-builder.md` を読み、自分の役割を確認してから作業を開始せよ。

Gate 1でCEOが承認した方向性に基づいて以下を実行せよ：
1. MVP実装スコープの定義（CEOに提示・確認を取ること）
2. αテスト設計（参加者要件・検証KPI）
3. MVP実装
4. 動作確認

### content-creator への指示（並列）
まず `.claude/agents/content-creator.md` を読み、自分の役割を確認してから作業を開始せよ。

以下を制作せよ：
1. LP・販売ページの初稿
2. ローンチ告知SNS投稿（3本）
3. αテスト案内文

---

## Gate 2: CEO最終確認（品質・公開可否）

CEOに以下を提示して判断を求めること：

```
【Gate 2 確認事項】
1. アウトプットの品質は公開水準か？
2. トーン・表現はCore Valuesに合っているか？

選択肢:
A. 承認・公開 → ローンチへ
B. タイトル変更 → content-creatorにタイトルのみ差し戻し
C. 内容修正 → content-creatorに全体差し戻し
D. スコープ変更 → product-builderに差し戻し
```

---

## Phase 3: ローンチ・スケール

承認後：
1. ローンチ実行
2. 初期ユーザーフィードバック収集（market-researcher）
3. PDCAサイクル開始
4. 仕組み化・ファブレス化の検討（product-builder）

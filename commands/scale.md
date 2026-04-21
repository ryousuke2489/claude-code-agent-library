# スケールフロー（1→10）

ローンチ済み事業の初期スケールから仕組み化・ファブレス化を実行するコマンドです。
北原メソッド（1→10フェーズ）に基づきます。

## 前提コンテキスト

まず以下を読むこと：
- `~/.claude/CLAUDE.md`
- `/Users/ryousuke/Library/Mobile Documents/com~apple~CloudDocs/10_AI組織/株式会社Start/CLAUDE.md`

**入力情報として必要なもの**:
- 対象事業・プロダクト名
- ローンチから何ヶ月か
- 現在の主要KPI数値（売上・顧客数・LTV・CAC・解約率等）

---

## Phase 1: 現状分析（market-researcher + biz-architect 並列）

### market-researcher への指示

`~/.claude/skills/market-research` と `~/.claude/skills/deep-research` を参照して：

1. **初期顧客データ分析**
   - ロイヤルカスタマーの共通属性（Who is our best customer?）
   - 解約顧客の離脱理由分析
   - NPS・顧客満足度の把握

2. **競合ポジション再確認**
   - 3〜6ヶ月での競合環境変化
   - 自社の現在地（強み・弱みの更新）
   - 次の差別化仮説

3. **スケール機会の特定**
   - 最もROIが高い獲得チャネル
   - 横展開できる顧客セグメント
   - アップセル・クロスセルの余地

### biz-architect への指示

`~/.claude/skills/finance-billing-ops` と `~/.claude/skills/dashboard-builder` を参照して：

1. **ユニットエコノミクス検証**
   - LTV:CAC比率の実測値 vs 計画値
   - Payback Period（回収期間）
   - コホート別継続率

2. **仕組み化マップ**
   - 現在、人が手動でやっている業務の一覧
   - 自動化できる業務 vs 人が必要な業務
   - 属人化リスクが高い業務（依存人物・代替可能性）

3. **スケール投資判断**
   - どのチャネルに追加投資すべきか
   - 次の3ヶ月で達成すべきKPI
   - Go/NoGo: スケール継続 or ピボット判断

---

## Gate: CEO確認（スケール投資判断）

```
【スケールGate 確認事項】
1. LTV:CAC比率は健全か？（目標≥3）
2. 仕組み化すべき業務の優先度は合っているか？
3. 追加投資チャネルの方向性に同意するか？

選択肢:
A. スケール続行 → Phase 2（仕組み化・自動化）へ
B. チャネル変更 → 獲得戦略を修正
C. ピボット → biz-architectに差し戻し
D. 撤退基準に達している → 終了
```

---

## Phase 2: 仕組み化・自動化実装（product-builder）

`~/.claude/skills/automation-audit-ops`、`~/.claude/skills/continuous-agent-loop`、`~/.claude/skills/agentic-engineering` を参照して：

1. **自動化優先度マトリクスの作成**
   - 頻度×工数で自動化ROIを計算
   - 最初に自動化すべき3業務を特定

2. **自動化実装**
   - Claude Code エージェントによる業務自動化
   - 定期実行スケジュールの設定
   - エラーハンドリング・アラート設計

3. **ファブレス化設計**
   - 外部委託できる業務の切り出し
   - 品質基準・受け渡し手順のドキュメント化
   - オーナー（CEO）の業務からの切り離し

4. **スケール後のKPIダッシュボード**
   - `~/.claude/skills/dashboard-builder` を使って設計
   - 週次・月次で確認すべき指標の整理
   - CEOが10分で全体把握できる構成

---

## Phase 3: コンテンツ拡張（content-creator）

`~/.claude/skills/content-engine`、`~/.claude/skills/crosspost`、`~/.claude/skills/seo` を参照して：

1. **コンテンツマップの作成**
   - 既存コンテンツの棚卸し
   - 横展開できるコンテンツの特定
   - SEO・SNS・メルマガ別の優先度

2. **コンテンツ自動化パイプライン**
   - 定期コンテンツの自動生成フロー
   - マルチチャネル配信の仕組み化

---

## アウトプット保存先

- 現状分析レポート: 対象事業の `own-business/` または `enterprise/` 配下
- 自動化実装コード: `own-business/products/` 配下
- KPIダッシュボード: 対象事業フォルダ配下

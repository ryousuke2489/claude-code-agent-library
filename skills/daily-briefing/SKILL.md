---
name: daily-briefing
description: 毎朝のデイリーブリーフィング。AI業界の最新ニュース、今日のタスク、カレンダー確認を自動実行。「日報」「デイリー」「ブリーフィング」「朝の確認」で呼び出し。
user_invocable: true
---

# デイリーブリーフィング

毎朝の情報収集と1日の計画を自動化するスキル。

## 実行手順

### Step 1: AI業界ニュース収集
WebSearchで以下を検索し、重要ニュースTop5を抽出する:
- "AI news today" (英語圏の最新動向)
- "生成AI 最新ニュース" (日本語圏の動向)
- "Claude Anthropic update" (Claude関連)
- "OpenAI GPT news" (競合動向)

### Step 2: カレンダー確認
Google Calendar MCPを使い、今日の予定を取得・一覧化する。

### Step 3: ナレッジベース更新チェック
Obsidian Vault内で昨日以降に更新されたファイルを確認する。

### Step 4: ブリーフィングレポート出力
以下のフォーマットで出力する:

```markdown
# Daily Briefing — YYYY-MM-DD

## AI業界トップニュース
1. [ニュース1] — [影響度: 高/中/低]
2. [ニュース2]
3. [ニュース3]
4. [ニュース4]
5. [ニュース5]

## 今日の予定
- HH:MM [予定1]
- HH:MM [予定2]

## ナレッジベース更新
- [更新ファイル一覧]

## 推奨アクション
- [今日やるべきこと]
```

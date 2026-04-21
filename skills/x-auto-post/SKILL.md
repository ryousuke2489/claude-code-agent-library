---
name: x-auto-post
description: 「X自動」「X自動化」で自動トリガー。最新AIニュースをリサーチし、日本語でX（Twitter）向けスレッド投稿を作成するSkill。Typefully API v2で下書き保存・スケジュールまで自動化。ファクトチェック必須。確認不要で全自動実行。「X自動」「X自動化」「X投稿」「Xに投稿」「AIニュース投稿」で呼び出し。
allowed-tools: Bash, Read, Write, WebFetch, WebSearch
user-invocable: true
argument-hint: "[URL or テーマ]"
---

# X自動化AIニュース投稿スキル

最新AIニュースをリサーチし、日本語でX（Twitter）向けスレッド投稿を自動作成するスキル。
Typefully API v2を使い、下書き保存まで全自動で実行する。
**ユーザー確認は不要。リサーチ→トピック選定→ファクトチェック→下書き保存→URL発行まで一気通貫で進める。**

---

## アカウント情報

| 項目 | 値 |
|------|-----|
| Typefullyアカウント | 設定済み |
| APIキー環境変数 | `TYPEFULLY_API_KEY`（~/.zshrc に設定済み） |
| APIキー値 | `6HzZ2lQWfqc4L6zC0HN5oUTJCLltxYa2` |
| Social Set ID | `290881` |
| Xアカウント | @chatgpt_ai_bard |
| Typefully設定URL | https://typefully.com/?settings=api |
| 現在のプラン | 有料プラン（Creator $19/月） |

**⚠️ APIキーが環境変数から読めない場合：**
```bash
export TYPEFULLY_API_KEY="6HzZ2lQWfqc4L6zC0HN5oUTJCLltxYa2"
```
を先頭で実行してからスクリプトを呼び出すこと。

---

## トリガー

以下のいずれかで自動起動する：
- 「X自動」を含む発話（例：「X自動投稿して」「X自動で流して」）
- 「X自動化」を含む発話（例：「X自動化して」「Xの自動化」）
- `/x-auto-post [URL or テーマ]`
- 「このURLをXに投稿して」「Xに投稿して」
- 「AIニュースを投稿して」「最新AIまとめ」

---

## ニュースリサーチソース

### 一次情報収集先（まとめサイト）
以下のサイトから最新AIニュースの**見出し・トピック**を収集する。
**⚠️ これらのURLを投稿に直接貼るのは禁止。情報発見用としてのみ使用する。**

- https://www.ml-bear-times.com/ （AI Bear Times - AI最新ニュースまとめ）

### 一次ソースの確認（必須）
まとめサイトで発見したニュースは、必ず以下の公式ソースで事実を確認する：

| カテゴリ | 公式ソース |
|----------|-----------|
| OpenAI | https://openai.com/blog, https://developers.openai.com |
| Anthropic (Claude) | https://www.anthropic.com/news, https://docs.anthropic.com |
| Google (Gemini) | https://blog.google/technology/ai/, https://deepmind.google |
| Meta AI | https://ai.meta.com/blog/, https://about.fb.com/news/ |
| NVIDIA | https://nvidianews.nvidia.com, https://developer.nvidia.com |
| Mistral | https://mistral.ai/news |
| Microsoft | https://blogs.microsoft.com/ai/, https://azure.microsoft.com/blog/ |
| Apple | https://machinelearning.apple.com |
| 論文 | https://arxiv.org, https://github.com （公式リポジトリ） |

**投稿に含めるURLは、必ずこれらの公式一次ソースのURLにすること。**

---

## 前提条件の確認

**毎回最初に必ず実行する：**

```bash
export TYPEFULLY_API_KEY="6HzZ2lQWfqc4L6zC0HN5oUTJCLltxYa2" && node /Users/ryousuke/.claude/skills/x-auto-post/scripts/typefully-auto.js me
```

失敗した場合は以下を案内：
1. `TYPEFULLY_API_KEY` が未設定 → `https://typefully.com/?settings=api` でキー生成を案内
2. Xアカウント未連携 → Typefullyダッシュボードでの連携を案内

次にSocial Set（Xアカウント）を確認：

```bash
export TYPEFULLY_API_KEY="6HzZ2lQWfqc4L6zC0HN5oUTJCLltxYa2" && node /Users/ryousuke/.claude/skills/x-auto-post/scripts/typefully-auto.js social-sets
```

Social Set ID `290881` を取得し、以降のAPI呼び出しに使用する。

---

## ワークフロー

### Phase 1: AIニュースのリサーチ

#### Step 1: まとめサイトから今日のニュースを収集
```
WebFetch: https://www.ml-bear-times.com/
```
- ページから最新のAIニュース見出しを抽出
- 気になるトピックをリストアップ

#### Step 2: トピック自動選定（確認不要）

収集したニュースから注目度・話題性の高い5件を自動で選定する。
ユーザーからURL・テーマ・テキストの指定がある場合はそれを優先する。
指定がない場合は、以下の優先順位で選定：
- 主要AI企業（OpenAI, Google, Anthropic, Meta, NVIDIA, Microsoft等）の公式発表
- 新モデル・新機能のリリース
- 業界構造に影響する動き（M&A、規制、大型提携等）

#### Step 3: 一次ソースでファクト確認（自動実行）
選定したニュースについて、WebSearchで公式の一次ソースを検索し、事実を確認する。
まとめサイトの情報をそのまま使わず、必ず公式発表の内容に基づいて投稿文を作成する。

### Phase 2: 投稿文の作成（Pattern B フォーマット）

**採用フォーマット: Pattern B**
- 親ポスト（H1）→ リプライスレッド（各トピック）の構成
- H2は Unicode太字（𝗯𝗼𝗹𝗱）で視覚的に目立たせる
- H3で箇条書き詳細を展開
- ハッシュタグ・ラベル不要
- 区切り線は使わない

#### 親ポスト（1投稿目）のフォーマット

```
[一人称視点のタイトル] ← 「〜を整理してみた」「〜が気になった」等、自分の行動・視点が入る表現

[なぜ今日のニュースが気になったか、1-2文の個人的な視点・感想]

① [トピック1] — [一言要約]
② [トピック2] — [一言要約]
③ [トピック3] — [一言要約]
④ [トピック4] — [一言要約]
⑤ [トピック5] — [一言要約]

それぞれの詳細はリプへ👇
```

#### リプライ（各トピック）のフォーマット

```
𝗛𝟮タイトル（太字）← トピック名を端的に

[1行の要約文]

【H3カテゴリ名1】← 例：モデル構成、発見内容、対応内容、番組概要 等
 ・詳細ポイント（具体的な数値・スペックを含める）
 ・詳細ポイント（技術的な特徴・差別化要素）

【H3カテゴリ名2】← 例：性能・特徴、影響・リスク、収益・規模 等
 ・詳細ポイント（価格・ライセンス・提供形態）
 ・詳細ポイント（業界への影響・背景情報）

【H3カテゴリ名3】← 例：入手・対応、今後の可能性、制限事項 等
 ・詳細ポイント（利用方法・対応プラットフォーム）
 ・（初心者向け補足があれば1行追加）

[公式ソースURL]
```

※ 箇条書きは【】で2-3カテゴリに分類し、各カテゴリ2-3個の箇条書きで構成する。
※ 【】のカテゴリ名はトピック内容に応じて適切なものを選ぶ（固定ではない）。
※ 抽象的な記述（「高速」「高性能」等）は避け、「従来比2.5倍速」のように定量化する。
※ リサーチで得た具体的な数値・仕様・価格を積極的に盛り込む。

#### 属人性レイヤー（💬 一言コメント）

各リプライの末尾（URL直前）に、発信者の個人的な視点を1-2文で追加する。
これにより「ニュースbot」ではなく「AIを日常的に使っている人の発信」になる。

```
💬 [個人的な一言コメント]

[公式ソースURL]
```

**💬コメントのパターン:**
| パターン | 例 |
|----------|-----|
| 体験ベースの感想 | 「日常的にClaude使っていると忖度は体感としてわかる」 |
| 活用アイデア | 「運転中のアイデア整理に使えそう」 |
| 業界の読み | 「OpenAIがメディアを持つのは戦略的に賢い」 |
| 実務への影響 | 「Apache 2.0で31Bクラスが出たのは大きい」 |
| 比較・評価 | 「LLM以外の自社モデルを揃え始めた意味は大きい」 |

**ルール:**
- 1リプライにつき必ず1つ入れる
- 「〜だと思う」「〜に使えそう」「〜が気になる」等の一人称表現を使う
- 誇張は避けつつ、自分の経験や視点に基づいた率直なコメント
- AIツールを実際に使っている人ならではの具体的な視点を優先

#### 親ポストのタイトルバリエーション（属人性重視）

#### フォーマットルール

- 「です・ます」調を避け、体言止め・断定調を使う
- ラフで自然な日本語（硬すぎない）
- 誇張しない（「革命的」「神アプデ」等は禁止）
- 事実ベースで情報を圧縮
- 1ツイートあたり日本語280文字以内に収める
- 適切な絵文字は控えめに（1-2個/ツイート程度）
- 初心者にもわかるよう、必要に応じて補足説明を1行追加
- 画像の説明テキストは投稿に含めない（Typefully UIで手動追加）
- 元投稿・公式ソースへのリンクを末尾に含める

#### Unicode太字の変換ルール

H2タイトルには以下のUnicode太字文字を使用する：
- A-Z → 𝗔-𝗭（U+1D5D4〜U+1D5ED）
- a-z → 𝗮-𝘇（U+1D5EE〜U+1D607）
- 0-9 → 𝟬-𝟵（U+1D7EC〜U+1D7F5）
- 日本語はそのまま（太字変換不可）
- 英数字のみ太字に変換し、日本語と組み合わせる

例：`𝗖𝗹𝗮𝘂𝗱𝗲 𝟰.𝟲 リリース` `𝗚𝗲𝗺𝗶𝗻𝗶 𝟮.𝟱 𝗣𝗿𝗼` `𝗡𝗩𝗜𝗗𝗜𝗔 𝗚𝗧𝗫 𝟱𝟬𝟵𝟬`

#### 投稿タイトルのバリエーション（属人性重視）

| パターン | 例 |
|----------|-----|
| 整理してみた系 | 今日のAIニュースを整理してみた |
| 気になった系 | 今日気になったAIニュース5選 |
| 発見系 | 今日のAIニュース、各社の方向性がはっきり分かれた |
| テーマ別 | Google vs Microsoft、自社モデル戦争が加速している |

※ 「〜5選 🤖」のようなbot感のあるタイトルは避ける。
※ 一人称の行動（「整理した」「調べた」「気になった」）を含める。

### Phase 3: ファクトチェック（必須・自動実行・確認不要）

投稿文作成後、**下書き保存前に自動で実行する**（ユーザー確認は不要）。

1. 投稿文に含まれる事実（数値、企業名、機能、日付等）をリストアップ
2. WebSearch/WebFetchで各事実を公式ソースと照合
3. 結果に応じて以下のフローを実行

**✅ 情報のズレがない場合：**
```
✅ ファクトチェック完了（全項目OK）
・[チェック項目1]: ✅ 公式ソースと一致
・[チェック項目2]: ✅ 公式ソースと一致
→ 下書き保存に進みます
```

**❌ 情報のズレ・ハルシネーション・間違い・語弊がある場合：**
- 自動で修正し、再度ファクトチェックを実行
- 全項目OKになるまで自動修正を繰り返す
- 修正内容は完了報告時にまとめて通知する

### Phase 5: Typefullyに下書き保存

```bash
export TYPEFULLY_API_KEY="6HzZ2lQWfqc4L6zC0HN5oUTJCLltxYa2" && node /Users/ryousuke/.claude/skills/x-auto-post/scripts/typefully-auto.js create-draft "290881" '<JSON_PAYLOAD>'
```

JSON_PAYLOADの形式（v2 API）：

スレッド形式（通常はこちら）：
```json
{
  "platforms": {
    "x": {
      "enabled": true,
      "posts": [
        {"text": "親ポスト（タイトル＋一覧）"},
        {"text": "リプライ1（トピック1の詳細）"},
        {"text": "リプライ2（トピック2の詳細）"},
        {"text": "リプライ3（トピック3の詳細）"}
      ]
    }
  }
}
```

単一ポスト：
```json
{
  "platforms": {
    "x": {
      "enabled": true,
      "posts": [{"text": "投稿テキスト"}]
    }
  }
}
```

**保存後は即座に完了報告へ進む（確認不要）。**

### Phase 5: 完了報告

下書き保存完了後、以下の情報をユーザーに報告する：
```
✅ X自動投稿 下書き保存完了

📝 下書きID: <draft_id>
🔗 Typefully: https://typefully.com/?d=<draft_id>&a=290881

📰 今日のトピック:
1. [トピック1タイトル] - [一言要約]
   🔗 [公式ソースURL]
2. [トピック2タイトル] - [一言要約]
   🔗 [公式ソースURL]
3. ...（全トピック分）

💡 画像はTypefully UIで各ポストに追加できます。
💡 スケジュール・即時投稿はTypefully UIから設定できます。
```

**注意:** URL含む投稿はAPI直接投稿がX側のポリシーでブロックされる場合がある。
その場合はTypefully UIからの手動投稿を案内する。

---

## コンテンツ取得コマンド一覧

すべてのコマンドは先頭に `export TYPEFULLY_API_KEY="6HzZ2lQWfqc4L6zC0HN5oUTJCLltxYa2" &&` を付けること。

| コマンド | 用途 |
|----------|------|
| `node .../typefully-auto.js me` | 認証ユーザー情報を取得 |
| `node .../typefully-auto.js social-sets` | Social Set一覧（Xアカウント確認） |
| `node .../typefully-auto.js fetch "<URL>"` | URLからコンテンツを取得 |
| `node .../typefully-auto.js create-draft "290881" '<JSON>'` | 下書きを作成 |
| `node .../typefully-auto.js schedule "290881" "<DRAFT_ID>" "<ISO>"` | スケジュール設定 |
| `node .../typefully-auto.js list-drafts "290881"` | 下書き一覧を取得 |
| `node .../typefully-auto.js upload-media "290881" "<FILE>"` | メディアアップロード |

スクリプトのパス: `/Users/ryousuke/.claude/skills/x-auto-post/scripts/typefully-auto.js`

取得失敗時はWebFetchツールでフォールバック。

---

## Typefully API v2 リファレンス

### 認証
```
Authorization: Bearer <TYPEFULLY_API_KEY>
Content-Type: application/json
```

### エンドポイント一覧
| メソッド | エンドポイント | 説明 |
|----------|---------------|------|
| GET | `/v2/me` | ユーザー情報 |
| GET | `/v2/social-sets` | Social Set一覧 |
| POST | `/v2/social-sets/{id}/drafts` | 下書き作成 |
| PATCH | `/v2/social-sets/{id}/drafts/{draft_id}` | 下書き更新/スケジュール |
| GET | `/v2/social-sets/{id}/drafts` | 下書き一覧 |
| DELETE | `/v2/social-sets/{id}/drafts/{draft_id}` | 下書き削除 |
| POST | `/v2/social-sets/{id}/media/upload` | メディアアップロード |

### v1からv2への変更点
- 認証: `X-API-KEY: Bearer` → `Authorization: Bearer`
- 下書き作成: `content` + `platforms[]` → `platforms.x.enabled/posts` のネスト構造
- `publish_at`: `"now"` / `"next-free-slot"` / ISO 8601 / 省略（下書き）

---

## 投稿の絶対条件（ファクトチェック運用ルール）

以下は全投稿に適用される**最優先ルール**。例外は一切認めない：

1. **間違った情報は決して投稿しない**
2. **公式情報に基づいた事実のみを扱う**
3. **投稿前に必ずファクトチェックを実施する**
4. **ファクトチェックで問題があれば、修正完了まで投稿しない**

### ファクトチェック対象

- 企業名・製品名・サービス名の正確性
- 数値データ（性能、価格、ユーザー数等）
- 日付・時期の正確性
- 機能・仕様の正確な記述
- パートナーシップ・提携先の正確性
- 「〜ができる」「〜に対応」等の機能記述

### 禁止事項

- 誇張表現（「革命的」「神アプデ」「衝撃」「ヤバい」等）は使用しない
- 推測や未確認情報を事実として記載しない
- 公式発表にない数値や比較を追加しない
- 「〜と言われている」「〜の模様」は公式ソースがある場合のみ使用可
- ハルシネーション（AI生成による事実と異なる情報）を絶対に含めない
- まとめサイトのURLを投稿に直接貼らない（一次ソースのURLのみ使用）

### 過去のファクトチェック失敗事例（参考）
- NVIDIA Drive Hyperionパートナーに現代(Hyundai)を含めた → 公式には日産・BYD・Geely・いすゞのみ
- ByteDanceを「無期限停止」と記載 → 正しくは「一時停止」(paused plans)

---

## エラーハンドリング

すべて日本語で表示：

| エラー | メッセージ |
|--------|-----------|
| APIキー未設定 | ❌ TYPEFULLY_API_KEY が未設定です。`https://typefully.com/?settings=api` でキーを生成してください。 |
| Xアカウント未連携 | ❌ TypefullyにXアカウントが連携されていません。ダッシュボードで連携してください。 |
| URL取得失敗 | ❌ URLからコンテンツを取得できませんでした。URLを確認してください。 |
| API制限 | ❌ レート制限に達しました。しばらく待ってから再試行してください。 |
| 下書き数超過 | ❌ 下書き上限に達しました。古い下書きを削除してください。 |
| URL含む投稿の直接投稿 | ⚠️ URL含む投稿はAPI直接投稿がブロックされる場合があります。下書き保存のみ行います。 |
| 画像アップロード失敗 | ⚠️ 画像アップロード失敗。テキストのみで続行します。Typefully UIで画像を追加してください。 |

---

## 注意事項

- `TYPEFULLY_API_KEY` は環境変数に設定が必要（~/.zshrc に設定済み）
- 環境変数が読めない場合は `export TYPEFULLY_API_KEY="6HzZ2lQWfqc4L6zC0HN5oUTJCLltxYa2"` をコマンド先頭に付ける
- Social Set ID: `290881`（固定値）
- X（Twitter）の利用規約・自動化ポリシーを遵守すること
- 著作権のあるコンテンツは翻訳・引用であっても元投稿リンクを含めること
- まとめサイト（ml-bear-times等）の情報はリサーチ用。投稿には必ず公式一次ソースを使う

# Claude Code Agent Library

Claude Code で即使える **Agents・Skills・Commands** のライブラリです。

| カテゴリ | 件数 | 説明 |
|----------|------|------|
| Agents | 56 | 専門分野ごとのサブエージェント定義 |
| Skills | 157 | スラッシュコマンドで呼び出せるスキル |
| Commands | 84 | `/` コマンド定義 |

---

## ワンコマンドインストール（推奨）

ターミナルに以下を貼り付けるだけで完了します：

```bash
git clone https://github.com/ryousuke2489/claude-code-agent-library.git && cd claude-code-agent-library && chmod +x install.sh && ./install.sh
```

インストール後、**Claude Code を再起動**すると全 Agents・Skills・Commands が有効になります。

---

## ステップ別インストール

```bash
# 1. クローン
git clone https://github.com/ryousuke2489/claude-code-agent-library.git
cd claude-code-agent-library

# 2. インストール実行
chmod +x install.sh
./install.sh

# 3. Claude Code を再起動
```

---

## 手動インストール

```bash
mkdir -p ~/.claude/agents ~/.claude/skills ~/.claude/commands
cp -r agents/* ~/.claude/agents/
cp -r skills/* ~/.claude/skills/
cp -r commands/* ~/.claude/commands/
```

---

## ディレクトリ構成

```
.
├── agents/          # サブエージェント定義 (.md)
├── skills/          # スキル定義 (各ディレクトリに SKILL.md)
├── commands/        # コマンド定義 (.md)
├── install.sh       # 一括インストールスクリプト
└── README.md
```

### Agents 一覧

| カテゴリ | 含まれるエージェント |
|---------|------------------|
| 言語レビュー系 | TypeScript / Python / Go / Rust / Kotlin / Java / C++ / C# / Flutter |
| ビルドエラー解決系 | 各言語のビルドエラーを自動修正 |
| 設計・アーキテクチャ系 | architect / code-architect / planner |
| セキュリティ系 | security-reviewer / healthcare-reviewer |
| コンテンツ系 | writer / editor / researcher / content-creator |
| 事業開発系 | market-researcher / biz-architect / strategist |
| 特殊エージェント | devil-advocate / loop-operator / gan-evaluator 等 |

### Skills 一覧（主要）

| スキル | 用途 |
|--------|------|
| `deep-research` | 競合・市場の深堀り調査 |
| `tdd-workflow` | テスト駆動開発フロー |
| `verification-loop` | 品質検証ループ |
| `content-engine` | コンテンツ制作パイプライン |
| `agentic-engineering` | AIエージェント設計・実装 |
| `council` | 多角視点評価（Factual/Senior/Risk） |
| `investor-materials` | 投資家・パートナー向け資料 |
| `strategic-compact` | 戦略の圧縮・Go/NoGo研ぎ澄まし |
| `brand-voice` | ブランドトーン一貫性 |
| `frontend-slides` | HTML/Reveal.js スライド作成 |
| その他 | 150+ の専門スキル |

### Commands 一覧（主要）

| コマンド | 用途 |
|---------|------|
| `/new-product-dev` | 新規プロダクト・事業開発 |
| `/deep-research` | 深堀り調査 |
| `/code-review` | コードレビュー |
| `/tdd` | テスト駆動開発 |
| `/scale` | 1→10スケールフロー |
| `/content-pipeline` | コンテンツ制作パイプライン |

---

## アップデート方法

```bash
cd claude-code-agent-library
git pull
./install.sh
```

---

## 動作環境

- [Claude Code CLI](https://claude.ai/code) がインストール済みであること
- macOS / Linux
- Git

---

## ライセンス

MIT

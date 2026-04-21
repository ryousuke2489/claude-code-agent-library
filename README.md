# Claude Code Agent Library

Claude Code で即使える **Agents・Skills・Commands** のライブラリです。

| カテゴリ | 件数 | 説明 |
|----------|------|------|
| Agents | 56 | 専門分野ごとのサブエージェント定義 |
| Skills | 157 | スラッシュコマンドで呼び出せるスキル |
| Commands | 84 | `/` コマンド定義 |

---

## クイックスタート

```bash
git clone https://github.com/YOUR_USERNAME/claude-code-agent-library.git
cd claude-code-agent-library
chmod +x install.sh
./install.sh
```

インストール後、Claude Code を再起動すると全 Agents・Skills・Commands が有効になります。

---

## 手動インストール

```bash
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

### Agents の主なカテゴリ

- **言語レビュー系**: TypeScript / Python / Go / Rust / Kotlin / Java / C++ / C# / Flutter
- **ビルドエラー解決系**: 各言語のビルドエラーを自動修正
- **設計・アーキテクチャ系**: architect / code-architect / planner
- **セキュリティ系**: security-reviewer / healthcare-reviewer
- **コンテンツ系**: writer / editor / researcher / content-creator
- **事業開発系**: market-researcher / biz-architect / strategist

### Skills の主なカテゴリ

- `deep-research` — 競合・市場の深堀り調査
- `tdd-workflow` — テスト駆動開発フロー
- `verification-loop` — 品質検証ループ
- `content-engine` — コンテンツ制作パイプライン
- `agentic-engineering` — AIエージェント設計・実装
- その他 150+ の専門スキル

---

## 動作環境

- Claude Code CLI (claude.ai/code)
- macOS / Linux

---

## ライセンス

MIT

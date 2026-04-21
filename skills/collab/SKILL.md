---
name: collab
description: Collaboratorアプリの起動・更新・管理を行うSkill。「/collab」で起動、「/collab update」で最新版に更新。
allowed-tools: Bash, Read, WebFetch
user-invocable: true
argument-hint: "[open|update|status]"
---

# Collaborator 管理スキル

macOS向けAI開発環境「Collaborator」の起動・更新・状態確認を行うスキル。

---

## アプリ情報

| 項目 | 値 |
|------|-----|
| インストール先 | `~/Applications/Collaborator.app` |
| GitHub リポジトリ | `collaborator-ai/collab-public` |
| 対応アーキテクチャ | Apple Silicon (arm64) |

---

## コマンド

### `/collab` または `/collab open`
Collaboratorアプリを起動する。

```bash
open ~/Applications/Collaborator.app
```

起動後に確認メッセージを表示：
```
✅ Collaborator を起動しました
```

アプリが見つからない場合は自動でインストールを実行する。

### `/collab update`
GitHubから最新リリースを取得し、アプリを更新する。

手順：
1. GitHub API で最新バージョンを確認
2. 現在のバージョンと比較
3. 新しいバージョンがあればダウンロード・展開・置換
4. アプリを再起動

```bash
# 最新バージョン確認
LATEST=$(curl -fsSL https://api.github.com/repos/collaborator-ai/collab-public/releases/latest | grep '"tag_name"' | cut -d'"' -f4)
echo "最新バージョン: $LATEST"

# 現在のバージョン確認
CURRENT=$(/usr/libexec/PlistBuddy -c "Print CFBundleShortVersionString" ~/Applications/Collaborator.app/Contents/Info.plist 2>/dev/null || echo "未インストール")
echo "現在のバージョン: $CURRENT"
```

更新が必要な場合：
```bash
TMP_DIR=$(mktemp -d)
ZIP_URL=$(curl -fsSL https://api.github.com/repos/collaborator-ai/collab-public/releases/latest | grep -o '"browser_download_url": *"[^"]*arm64-mac\.zip"' | head -1 | cut -d'"' -f4)
curl -fSL --progress-bar "$ZIP_URL" -o "$TMP_DIR/Collaborator.zip"
# 既存アプリを削除して展開
rm -rf ~/Applications/Collaborator.app
ditto -xk "$TMP_DIR/Collaborator.zip" ~/Applications/
rm -rf "$TMP_DIR"
open ~/Applications/Collaborator.app
```

完了報告：
```
✅ Collaborator を更新しました
📦 バージョン: <old> → <new>
🚀 アプリを再起動しました
```

### `/collab status`
現在のインストール状態を表示する。

```bash
# バージョン確認
/usr/libexec/PlistBuddy -c "Print CFBundleShortVersionString" ~/Applications/Collaborator.app/Contents/Info.plist 2>/dev/null

# 最新バージョン確認
curl -fsSL https://api.github.com/repos/collaborator-ai/collab-public/releases/latest | grep '"tag_name"' | cut -d'"' -f4

# プロセス確認
pgrep -x Collaborator >/dev/null && echo "実行中" || echo "停止中"
```

表示フォーマット：
```
📊 Collaborator ステータス
├ インストール先: ~/Applications/Collaborator.app
├ 現在のバージョン: <version>
├ 最新バージョン: <latest>
├ 状態: 実行中 / 停止中
└ 更新: 最新 / 更新あり
```

### `/collab install`
未インストールの場合にCollaboratorをインストールする。
`/collab update` と同じ手順でダウンロード・展開を行い、起動する。

---

## エラーハンドリング

| エラー | 対応 |
|--------|------|
| アプリが見つからない | 自動でインストールを実行 |
| ダウンロード失敗 | ネットワーク接続を確認するよう案内 |
| 展開失敗 | ディスク容量を確認するよう案内 |
| GitHub API制限 | しばらく待ってから再試行するよう案内 |

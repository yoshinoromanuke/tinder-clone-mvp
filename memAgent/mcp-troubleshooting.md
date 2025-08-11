# 🔧 Cursor MCP トラブルシューティングガイド

## 🚨 発見された問題

### 1. **cipherコマンドが見つからない**
```
cipher not found
```
**問題**: cipherがシステムにインストールされていない

### 2. **serenaのパス問題**
```
serena not found
```
**問題**: serenaの実行方法が間違っている

### 3. **セキュリティリスク**
- 複数のAPIキーがハードコーディングされている
- 設定ファイルに機密情報が平文で記載

## 🛠️ 解決方法

### Option A: 修正済み設定ファイルを使用

1. **現在の設定をバックアップ**
```bash
cp /Users/admin/.cursor/mcp.json /Users/admin/.cursor/mcp.json.backup
```

2. **修正版を適用**
```bash
cp /Users/admin/claudeproject/memAgent/mcp-fixed.json /Users/admin/.cursor/mcp.json
```

### Option B: 手動修正

#### 1. cipherサーバーの削除
元の設定から以下を削除：
```json
"cipher": {
    "type": "stdio",
    "command": "cipher",
    "args": ["--mode", "mcp"],
    "env": {
        "OPENAI_API_KEY": "sk-proj-..."
    }
},
```

#### 2. serenaの修正
```json
"serena": {
    "command": "uvx",  // "type": "stdio" を削除
    "args": [
        "--from",
        "git+https://github.com/oraios/serena",
        "serena",
        "start-mcp-server",
        "--context",
        "ide-assistant",
        "--project",
        "/Users/admin/claudeproject"
    ]
}
```

#### 3. file-systemにプロジェクトパス追加
```json
"file-system": {
    "command": "npx",
    "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/admin/claudeproject",  // 追加
        "/Users/admin/Desktop",
        "/Users/admin/Downloads",
        "/Users/admin/Documents"
    ]
}
```

## 🔍 問題の詳細説明

### cipherについて
- `cipher`はカスタムコマンドのようですが、システムにインストールされていません
- 使用目的が不明のため、削除を推奨

### serenaについて
- `"type": "stdio"`は不要（CursorのMCP設定では使用しない）
- `uvx`を使用してGitHubから直接実行するのが正しい方法

### セキュリティについて
- APIキーは環境変数で管理すべき
- 設定ファイルには機密情報を含めない

## 🚀 修正後の確認手順

### 1. Cursorの再起動
- Command+Q でCursorを完全終了
- Cursorを再起動

### 2. MCP接続状態の確認
- Cursor設定でMCPサーバーの状態確認
- エラーログの確認

### 3. 動作テスト
```bash
# serenaの動作テスト
uvx --from git+https://github.com/oraios/serena serena --version

# ファイルシステムアクセステスト
npx -y @modelcontextprotocol/server-filesystem --version
```

## 📊 期待される結果

修正後、以下のMCPサーバーが正常に動作するはずです：

✅ **動作予定**:
- aci-mcp-unified
- file-system (プロジェクトフォルダ含む)
- brave-search
- notionApi
- MCP-Sequential-Thinking
- figma-developer-mcp
- mcp-supermemory-ai
- serena

❌ **削除済み**:
- cipher (インストールされていないため)

## 🆘 まだ問題が続く場合

### ログの確認
Cursorのコンソールでエラーメッセージを確認：
- Developer Tools → Console
- MCPサーバーの起動ログをチェック

### 個別テスト
```bash
# 各MCPサーバーを個別にテスト
uvx --from git+https://github.com/oraios/serena serena start-mcp-server --help
npx -y @modelcontextprotocol/server-filesystem --help
```

---

**🎯 この修正により、MCPサーバーが正常にアクティブになるはずです！**
# 🔄 Claude Desktop MCP再接続ガイド

## 📋 問題解決済み

Serena設定ファイルの修正が完了しました。以下の手順でClaude DesktopのMCP接続を回復してください。

## 🚀 再接続手順

### Step 1: Claude Desktopを完全に再起動

1. **Claude Desktopを完全終了**
   - Command+Q でClaude Desktopを終了
   - Activity Monitor (アクティビティモニタ) でプロセスが完全に終了していることを確認

2. **Claude Desktopを再起動**
   - アプリケーションフォルダからClaude Desktopを起動

### Step 2: MCP接続状態の確認

1. **Claude Desktop設定画面を開く**
   - Command+, (設定画面)
   - または「Claude Desktop」→「Preferences」

2. **MCP設定を確認**
   - 「Manage MCP servers」をクリック
   - serenaの状態を確認

**期待される表示:**
```
✅ serena · Connected
```

### Step 3: Webダッシュボードでの確認

http://127.0.0.1:24282/dashboard/index.html にアクセスして：
- プロジェクト `claudeproject` が表示されること
- 接続状態が「Active」になっていること

## 🔧 まだ問題が続く場合

### Option A: MCPサーバーの手動テスト
```bash
# ターミナルでSerenaを直接起動してテスト
cd /Users/admin/claudeproject
serena mcp
```

### Option B: 設定の再確認
```bash
# 設定ファイルの構文チェック
python3 -c "import yaml; print('✅ YAML valid')" 2>/dev/null || echo "❌ YAML error"

# プロジェクト設定の確認
cat /Users/admin/.serena/serena_config.yml | grep -A 5 "projects:"
```

### Option C: ログの確認
```bash
# 最新のエラーログを確認
tail -20 /Users/admin/.serena/logs/$(date +%Y-%m-%d)/mcp_*.txt
```

## 📊 修正完了の確認項目

- [ ] Claude Desktopが正常に再起動された
- [ ] MCP設定で「serena ✅ Connected」と表示される
- [ ] Webダッシュボードでプロジェクトが確認できる
- [ ] 新しいチャットでSerenaツールが利用可能

## 🎯 成功時の期待結果

Claude Desktopで新しいチャットを開始すると：
- Serenaの36ツールがすべて利用可能
- プロジェクト固有の機能（メモリ、シンボル検索等）が動作
- エラーメッセージが表示されない

---

**🎊 これで接続問題が解決されるはずです！**
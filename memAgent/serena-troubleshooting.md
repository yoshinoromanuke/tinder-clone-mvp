# 🔧 Serena トラブルシューティングガイド

## 📊 現在の状況

### ✅ 正常に動作している機能
- MCPサーバー (version 0.1.3) が正常起動
- Webダッシュボード: http://127.0.0.1:24282/dashboard/index.html
- 21ツールがアクティブ状態
- ログ機能とダッシュボードが利用可能

### 🚨 発生中の問題
```
ERROR: Project '/Users/admin/claudeproject01~' not found
```

## 🔍 問題の詳細分析

### 1. プロジェクトパスの不整合
- **設定されているパス**: `/Users/admin/claudeproject01~`
- **実際のパス**: `/Users/admin/claudeproject`
- **問題**: チルダ（~）とディレクトリ名の相違

### 2. プロジェクト未登録
- 現在の登録プロジェクト: `[]` (空)
- プロジェクトがSerenaに正しく登録されていない

## 🛠️ 解決手順

### Step 1: プロジェクトの正しい登録

```bash
# Method 1: Serenaダッシュボード経由
# http://127.0.0.1:24282/dashboard/index.html にアクセス
# "Activate Project" で正しいパスを指定

# Method 2: 設定ファイル直接編集 (推奨)
# /Users/admin/.serena/serena_config.yml を編集
```

### Step 2: プロジェクト設定ファイルの作成

```bash
# プロジェクト用設定ディレクトリ作成
mkdir -p /Users/admin/claudeproject/.serena

# プロジェクト設定ファイル作成
cat > /Users/admin/claudeproject/.serena/project.yml << 'EOF'
name: claudeproject
description: "Claude AI development project"
language_servers:
  - typescript
  - python
EOF
```

### Step 3: Serena設定の更新

```yaml
# /Users/admin/.serena/serena_config.yml に追加
projects:
  - name: claudeproject
    path: /Users/admin/claudeproject
    last_activated: "2025-08-06T21:29:35"
```

### Step 4: Serenaの再起動

```bash
# 現在のSerenaプロセスを終了
pkill -f "serena"

# Serenaを再起動
# (MCPクライアント経由で自動的に再起動)
```

## 🔧 高度なトラブルシューティング

### プロセス確認とクリーンアップ

```bash
# Serenaプロセスの確認
ps aux | grep serena

# 複数プロセスが動いている場合の終了
pkill -f "serena.*mcp"

# ポート使用状況の確認
lsof -i :24282
```

### ログファイルの確認

```bash
# 最新のログファイル確認
ls -la /Users/admin/.serena/logs/2025-08-06/

# エラーログの詳細確認
tail -f /Users/admin/.serena/logs/2025-08-06/mcp_20250806-212934.txt
```

### 設定ファイルのバックアップと復元

```bash
# 現在の設定をバックアップ
cp /Users/admin/.serena/serena_config.yml /Users/admin/.serena/serena_config.yml.backup

# 設定ファイルのリセット（必要時）
rm /Users/admin/.serena/serena_config.yml
# → Serena再起動時に自動生成される
```

## 📝 予防措置

### 1. 定期的な設定確認
```bash
# プロジェクト設定の確認
cat /Users/admin/.serena/serena_config.yml | grep -A 5 "projects:"

# プロジェクト個別設定の確認
cat /Users/admin/claudeproject/.serena/project.yml
```

### 2. ログ監視の設定
```bash
# リアルタイムログ監視
tail -f /Users/admin/.serena/logs/$(date +%Y-%m-%d)/mcp_*.txt
```

### 3. 定期的なクリーンアップ
```bash
# 古いログファイルの削除（30日以上）
find /Users/admin/.serena/logs -name "*.txt" -mtime +30 -delete

# 不要なプロセスの確認と終了
ps aux | grep "serena.*defunct"
```

## 🌐 リソースとリンク

- **Webダッシュボード**: http://127.0.0.1:24282/dashboard/index.html
- **設定ファイル**: `/Users/admin/.serena/serena_config.yml`
- **プロジェクト設定**: `/Users/admin/claudeproject/.serena/project.yml`
- **ログディレクトリ**: `/Users/admin/.serena/logs/`

## 🆘 緊急時の対応

### 完全リセット（最終手段）
```bash
# Serenaのすべての設定を削除
rm -rf /Users/admin/.serena/

# プロジェクト設定を削除
rm -rf /Users/admin/claudeproject/.serena/

# Serena再起動（自動的に初期設定が再生成される）
```

⚠️ **注意**: 完全リセットは既存のプロジェクト設定や履歴が失われます。
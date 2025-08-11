#!/bin/bash

# ==============================================
# Serena クイック修正スクリプト
# ==============================================
# プロジェクトが見つからない問題を自動修正

echo "🔧 Serena プロジェクト設定の修正を開始します..."

# Step 1: プロジェクトディレクトリの確認
PROJECT_PATH="/Users/admin/claudeproject"
if [ ! -d "$PROJECT_PATH" ]; then
    echo "❌ エラー: プロジェクトディレクトリが見つかりません: $PROJECT_PATH"
    exit 1
fi
echo "✅ プロジェクトディレクトリを確認: $PROJECT_PATH"

# Step 2: プロジェクト設定ディレクトリの作成
SERENA_DIR="$PROJECT_PATH/.serena"
mkdir -p "$SERENA_DIR"
echo "✅ Serena設定ディレクトリを作成: $SERENA_DIR"

# Step 3: プロジェクト設定ファイルの作成
PROJECT_CONFIG="$SERENA_DIR/project.yml"
cat > "$PROJECT_CONFIG" << 'EOF'
name: claudeproject
description: "Claude AI development project with memAgent"
root_path: /Users/admin/claudeproject
language_servers:
  - typescript
  - python
  - yaml
settings:
  auto_save: true
  backup_enabled: true
  max_file_size_mb: 50
exclude_patterns:
  - "node_modules/**"
  - ".git/**"
  - "*.log"
  - ".env"
EOF
echo "✅ プロジェクト設定ファイルを作成: $PROJECT_CONFIG"

# Step 4: Serena設定ファイルのバックアップ
SERENA_CONFIG="/Users/admin/.serena/serena_config.yml"
if [ -f "$SERENA_CONFIG" ]; then
    cp "$SERENA_CONFIG" "$SERENA_CONFIG.backup.$(date +%Y%m%d_%H%M%S)"
    echo "✅ Serena設定ファイルをバックアップ"
fi

# Step 5: プロジェクト登録情報の追加
if [ -f "$SERENA_CONFIG" ]; then
    # projects: [] を projects: に置換
    sed -i '' 's/^projects: \[\]$/projects:/' "$SERENA_CONFIG"
    
    # プロジェクト情報を追加
    cat >> "$SERENA_CONFIG" << EOF
  - name: claudeproject
    path: /Users/admin/claudeproject
    last_activated: "$(date -u +%Y-%m-%dT%H:%M:%S)Z"
    status: active
EOF
    echo "✅ Serena設定ファイルにプロジェクト情報を追加"
else
    echo "⚠️  警告: Serena設定ファイルが見つかりません"
fi

# Step 6: 権限設定
chmod 644 "$PROJECT_CONFIG"
chmod 755 "$SERENA_DIR"
echo "✅ ファイル権限を設定"

# Step 7: 現在のSerenaプロセス確認
echo "🔍 Serenaプロセスの確認..."
SERENA_PIDS=$(pgrep -f "serena.*mcp" || true)
if [ -n "$SERENA_PIDS" ]; then
    echo "📋 実行中のSerenaプロセス:"
    ps -p $SERENA_PIDS -o pid,ppid,command
    echo "ℹ️  MCPクライアント（Claude Desktop等）の再接続により自動的に新設定が読み込まれます"
else
    echo "ℹ️  Serenaプロセスが見つかりません（正常な状態です）"
fi

# Step 8: 確認メッセージ
echo ""
echo "🎉 修正完了！"
echo ""
echo "📋 次の手順:"
echo "1. Claude Desktopを再起動"
echo "2. または新しいチャットを開始"
echo "3. Webダッシュボードで確認: http://127.0.0.1:24282/dashboard/index.html"
echo ""
echo "📁 作成されたファイル:"
echo "   - $PROJECT_CONFIG"
echo "   - $SERENA_CONFIG.backup.*"
echo ""
echo "🔧 問題が続く場合は serena-troubleshooting.md を参照してください"
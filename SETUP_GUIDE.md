# 🚀 開発環境セットアップガイド

このガイドでは、開発環境を0から構築する手順を詳しく説明します。

## 📋 前提条件

### 必要なOS
- macOS 12.0以上
- Ubuntu 20.04 LTS以上
- Windows 11 (WSL2使用)

### 必要な権限
- sudo権限（一部のツールインストールに必要）
- インターネット接続

## 🔧 セットアップ手順

### ステップ1: 基本ツールのインストール

#### macOSの場合

```bash
# Xcodeコマンドラインツールのインストール
xcode-select --install

# Homebrewのインストール（未インストールの場合）
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Homebrewを最新に更新
brew update && brew upgrade
```

#### Ubuntuの場合

```bash
# パッケージリストの更新
sudo apt update && sudo apt upgrade -y

# 基本的な開発ツールのインストール
sudo apt install -y build-essential curl wget git
```

### ステップ2: プロジェクトディレクトリのセットアップ

```bash
# プロジェクトルートディレクトリへ移動
cd ~/projects

# セットアップスクリプトに実行権限を付与
chmod +x scripts/*.sh

# 自動セットアップの実行
./scripts/setup-dev-tools.sh
```

### ステップ3: Node.js環境の設定

```bash
# nvmを有効化（新しいターミナルセッションで必要）
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Node.jsバージョンの確認
node --version  # v20.11.0が表示されるはず

# pnpmの確認
pnpm --version
```

### ステップ4: Python環境の設定

```bash
# pyenvを有効化
export PYENV_ROOT="$HOME/.pyenv"
export PATH="$PYENV_ROOT/bin:$PATH"
eval "$(pyenv init -)"

# Pythonバージョンの確認
python --version  # Python 3.11.7が表示されるはず
```

### ステップ5: 環境変数の設定

```bash
# 環境変数マネージャーの初期化
./scripts/env-manager.sh init

# 必要なAPIキーの設定（例）
./scripts/env-manager.sh set-global OPENAI_API_KEY "sk-..."
./scripts/env-manager.sh set-global ANTHROPIC_API_KEY "sk-..."
./scripts/env-manager.sh set-global GITHUB_TOKEN "ghp_..."
```

### ステップ6: Docker環境の確認

```bash
# Dockerのインストール確認
docker --version
docker-compose --version

# Dockerサービスの起動（Linuxの場合）
sudo systemctl start docker
sudo systemctl enable docker
```

## 🎯 プロジェクト別セットアップ

### Webアプリケーションプロジェクト

```bash
# 新規プロジェクトの作成
PROJECT_NAME="my-awesome-app"
cp -r templates/webapp personal/$PROJECT_NAME
cd personal/$PROJECT_NAME

# 環境変数の設定
../../scripts/env-manager.sh set $PROJECT_NAME VITE_API_URL "http://localhost:3001"
../../scripts/env-manager.sh load $PROJECT_NAME

# 依存関係のインストール
pnpm install

# 開発サーバーの起動
pnpm dev
```

### APIプロジェクト

```bash
# 新規プロジェクトの作成
PROJECT_NAME="my-api-service"
cp -r templates/api work/$PROJECT_NAME
cd work/$PROJECT_NAME

# データベース設定
../../scripts/env-manager.sh set $PROJECT_NAME DATABASE_URL "postgresql://user:pass@localhost:5432/mydb"
../../scripts/env-manager.sh load $PROJECT_NAME

# 依存関係のインストール
pnpm install

# Dockerでデータベースを起動
docker-compose up -d postgres redis

# データベースマイグレーション
pnpm db:migrate

# 開発サーバーの起動
pnpm dev
```

## 🔍 動作確認

### 1. Node.js環境

```bash
# Node.jsとnpmのバージョン確認
node --version
npm --version
pnpm --version

# グローバルパッケージの確認
npm list -g --depth=0
```

### 2. Python環境

```bash
# Pythonとpipのバージョン確認
python --version
pip --version

# インストール済みパッケージの確認
pip list
```

### 3. Docker環境

```bash
# Dockerの動作確認
docker run hello-world

# Docker Composeの動作確認
docker-compose --version
```

### 4. エディタ設定

VSCode/Cursorで以下を確認：
- EditorConfig拡張機能がインストールされている
- 推奨拡張機能がインストールされている
- `.editorconfig`の設定が適用されている

## 🐛 トラブルシューティング

### 問題: nvmコマンドが見つからない

```bash
# シェル設定の再読み込み
source ~/.zshrc  # or ~/.bashrc

# nvmの手動インストール
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

### 問題: pnpmがインストールできない

```bash
# npmを使ってpnpmをインストール
npm install -g pnpm

# またはcorepackを有効化
corepack enable
corepack prepare pnpm@latest --activate
```

### 問題: Dockerが起動しない

```bash
# macOSの場合
# Docker Desktopアプリケーションを起動

# Linuxの場合
sudo systemctl restart docker
sudo usermod -aG docker $USER
# ログアウト・ログインが必要
```

### 問題: 環境変数が読み込まれない

```bash
# 環境変数ファイルの確認
ls -la .env

# 環境変数の再ロード
./scripts/env-manager.sh load [project-name]

# 手動で環境変数を読み込む
source .env
```

## 📊 設定のカスタマイズ

### エディタ設定の変更

`.editorconfig`ファイルを編集：
```ini
# プロジェクト固有の設定を追加
[*.{js,jsx}]
indent_size = 4  # デフォルトの2から4に変更
```

### Git設定の追加

```bash
# グローバルGit設定
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global init.defaultBranch main

# コミットテンプレートの設定
git config --global commit.template ~/.gitmessage
```

### シェルエイリアスの追加

`~/.zshrc`または`~/.bashrc`に追加：
```bash
# カスタムエイリアス
alias dev="cd ~/projects"
alias gst="git status"
alias dcup="docker-compose up -d"
alias dcdown="docker-compose down"
```

## 🎓 次のステップ

### 推奨学習リソース

1. **TypeScript**
   - [TypeScript公式チュートリアル](https://www.typescriptlang.org/docs/handbook/intro.html)

2. **React**
   - [React公式ドキュメント](https://react.dev/)

3. **Docker**
   - [Docker公式Getting Started](https://docs.docker.com/get-started/)

4. **テスト駆動開発**
   - Jest/Vitestでのテスト作成
   - E2Eテストの実装

### プロジェクトテンプレートの拡張

独自のテンプレートを作成：
```bash
# 既存テンプレートをベースに新規作成
cp -r templates/webapp templates/my-custom-template

# カスタマイズ
cd templates/my-custom-template
# 必要な変更を加える
```

## 💡 ベストプラクティス

### 1. バージョン管理
- すべてのプロジェクトでGitを使用
- 意味のあるコミットメッセージを書く
- 定期的にリモートリポジトリにプッシュ

### 2. 依存関係管理
- `package-lock.json`または`pnpm-lock.yaml`をコミット
- 定期的に依存関係を更新
- セキュリティ脆弱性をチェック

### 3. コード品質
- リンターとフォーマッターを活用
- コードレビューを実施
- テストカバレッジを維持

### 4. セキュリティ
- 環境変数でシークレットを管理
- HTTPSを使用
- 定期的なセキュリティ監査

## 📞 サポート情報

### コミュニティ
- Slack: #dev-help
- Discord: 開発者サーバー

### ドキュメント
- 内部Wiki: http://wiki.internal/dev-env
- このREADME: 定期的に更新

### 問題報告
- GitHubのIssue
- メール: support@dev.team

---

**セットアップ完了！Happy Coding! 🎉**
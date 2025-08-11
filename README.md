# 🏗️ Projects - 統合開発環境

このディレクトリは、すべてのプロジェクトを管理するための統合開発環境です。様々なサービス開発に対応できるよう、共通の設定とツールが整備されています。

## 📁 ディレクトリ構造

```
projects/
├── personal/              # 個人プロジェクト
│   └── experiments/       # 実験的なコード
├── work/                  # 仕事関連プロジェクト
│   └── internal/          # 社内プロジェクト
├── learning/              # 学習用プロジェクト
│   ├── tutorials/         # チュートリアル
│   ├── courses/           # コース学習
│   └── playground/        # 実験場
├── templates/             # プロジェクトテンプレート
│   ├── webapp/            # Webアプリケーション
│   ├── api/               # REST API
│   └── mobile/            # モバイルアプリ
├── scripts/               # 共通スクリプト
├── .claude/               # Claude/Cursor設定
        mcp/ → MCPサーバー（拡張機能）の設定を保存
        templates/ → プロジェクトのひな形を保存
        agents/ → AIの専門的な役割設定を保存
        commands/ → よく使うコマンドを保存
        logs/ → 実行ログを保存（問題解決に使用）
└── memAgent/              # AIエージェント設定
```

## 🚀 クイックスタート

### 1. 開発環境のセットアップ

```bash
# セットアップスクリプトの実行
chmod +x scripts/setup-dev-tools.sh
./scripts/setup-dev-tools.sh
```

### 2. 環境変数の設定

```bash
# 環境変数マネージャーの初期化
chmod +x scripts/env-manager.sh
./scripts/env-manager.sh init

# グローバル環境変数の設定例
./scripts/env-manager.sh set-global OPENAI_API_KEY "your-api-key"

# プロジェクト固有の環境変数設定例
./scripts/env-manager.sh set myproject DATABASE_URL "postgresql://..."
```

### 3. 新規プロジェクトの作成

#### Webアプリケーションの場合
```bash
# テンプレートからプロジェクトを作成
cp -r templates/webapp personal/my-webapp
cd personal/my-webapp

# 依存関係のインストール
pnpm install

# 開発サーバーの起動
pnpm dev
```

#### REST APIの場合
```bash
# テンプレートからプロジェクトを作成
cp -r templates/api work/my-api
cd work/my-api

# 依存関係のインストール
pnpm install

# データベースのセットアップ
pnpm db:migrate

# 開発サーバーの起動
pnpm dev
```

## 🛠️ 利用可能なツール

### 開発言語・ランタイム
- **Node.js**: v20.11.0 (nvmで管理)
- **Python**: v3.11.7 (pyenvで管理)
- **TypeScript**: 最新版

### パッケージマネージャー
- **pnpm**: 高速で効率的なNode.jsパッケージマネージャー
- **npm**: Node.js標準パッケージマネージャー
- **yarn**: 代替パッケージマネージャー
- **pip/pipenv/poetry**: Pythonパッケージ管理

### コンテナ・仮想化
- **Docker**: コンテナ化プラットフォーム
- **Docker Compose**: マルチコンテナアプリケーション管理

### データベース
- **PostgreSQL**: リレーショナルデータベース
- **MySQL**: リレーショナルデータベース
- **MongoDB**: NoSQLデータベース
- **Redis**: インメモリデータストア

### 開発支援ツール
- **ESLint**: JavaScriptリンター
- **Prettier**: コードフォーマッター
- **Black**: Pythonフォーマッター
- **Jest/Vitest**: テストフレームワーク
- **Prisma**: ORMツール

## 🔐 セキュリティ

### 環境変数管理
- 環境変数は暗号化して保存されます
- プロジェクトごとに独立した環境変数を管理
- グローバル環境変数の継承が可能

### シークレット管理
```bash
# シークレットの設定
./scripts/env-manager.sh set-global API_KEY "secret-value"

# プロジェクトへの環境変数ロード
./scripts/env-manager.sh load myproject
```

### セキュリティベストプラクティス
- `.env`ファイルは絶対にコミットしない
- APIキーなどの機密情報は環境変数で管理
- 定期的なセキュリティ監査の実施
- 依存関係の脆弱性チェック

## 📝 コーディング規約

### EditorConfig
すべてのプロジェクトで統一されたエディタ設定が適用されます：
- 文字コード: UTF-8
- 改行コード: LF
- インデント: スペース（サイズは言語により異なる）
- 行末空白: 自動削除

### Git設定
- コミットメッセージは[Conventional Commits](https://www.conventionalcommits.org/)に従う
- ブランチ戦略: Git Flow推奨
- プルリクエストテンプレートを使用

## 🚢 デプロイメント

### CI/CD
GitHub ActionsまたはGitLab CIのテンプレートが用意されています：
- 自動テスト
- コード品質チェック
- セキュリティスキャン
- 自動デプロイ

### Docker
```bash
# Dockerイメージのビルド
docker build -t myapp .

# Docker Composeで起動
docker-compose up -d
```

## 📊 モニタリング

### ログ管理
- アプリケーションログは`logs/`ディレクトリに保存
- ログローテーション設定済み
- ログレベル: development/staging/production

### パフォーマンス監視
- ヘルスチェックエンドポイント: `/health`
- メトリクス収集対応
- エラートラッキング（Sentry等）

## 🤝 コントリビューション

### 新しいテンプレートの追加
1. `templates/`ディレクトリに新しいテンプレートを作成
2. 必要な設定ファイルを含める
3. READMEを追加してドキュメント化

### スクリプトの改善
- `scripts/`ディレクトリにユーティリティスクリプトを追加
- 既存スクリプトの機能拡張や修正

## 📚 参考資料

### 公式ドキュメント
- [Node.js Documentation](https://nodejs.org/docs/)
- [Python Documentation](https://docs.python.org/)
- [Docker Documentation](https://docs.docker.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### 学習リソース
- [MDN Web Docs](https://developer.mozilla.org/)
- [DevDocs](https://devdocs.io/)
- [Can I Use](https://caniuse.com/)

## 🆘 トラブルシューティング

### よくある問題と解決方法

#### Node.jsバージョンの問題
```bash
# nvmを使用してNode.jsバージョンを切り替え
nvm use
```

#### 依存関係のインストールエラー
```bash
# キャッシュクリアと再インストール
pnpm store prune
pnpm install --force
```

#### Dockerコンテナの問題
```bash
# コンテナの再起動
docker-compose down
docker-compose up -d --build
```

#### 環境変数が読み込まれない
```bash
# 環境変数の再ロード
./scripts/env-manager.sh load [project-name]
source .env
```

## 📧 サポート

問題が解決しない場合は、以下の方法でサポートを受けることができます：
- GitHubのIssueを作成
- Slackの#dev-supportチャンネル
- メール: dev-support@example.com

---

## 📅 更新履歴

### v1.0.0 (2024-01-01)
- 初期リリース
- 基本的なプロジェクト構造の確立
- 開発ツールセットアップスクリプトの追加
- プロジェクトテンプレートの作成

---

**Happy Coding! 🎉**
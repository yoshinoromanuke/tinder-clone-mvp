#!/bin/bash

# =============================================
# 環境変数管理スクリプト
# セキュアな環境変数の管理とプロジェクト間共有
# =============================================

set -e

# 設定
ENV_DIR="$HOME/.config/project-env"
PROJECTS_ROOT="$HOME/projects"
ENCRYPTION_KEY_FILE="$ENV_DIR/.key"

# カラー出力
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# ヘルパー関数
print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 初期化
init_env_manager() {
    if [ ! -d "$ENV_DIR" ]; then
        print_info "Initializing environment manager..."
        mkdir -p "$ENV_DIR"
        mkdir -p "$ENV_DIR/global"
        mkdir -p "$ENV_DIR/projects"
        
        # 暗号化キーの生成
        if [ ! -f "$ENCRYPTION_KEY_FILE" ]; then
            openssl rand -base64 32 > "$ENCRYPTION_KEY_FILE"
            chmod 600 "$ENCRYPTION_KEY_FILE"
            print_success "Encryption key generated"
        fi
        
        print_success "Environment manager initialized"
    else
        print_info "Environment manager already initialized"
    fi
}

# 環境変数の暗号化
encrypt_env() {
    local input_file=$1
    local output_file=$2
    
    if [ ! -f "$ENCRYPTION_KEY_FILE" ]; then
        print_error "Encryption key not found. Run 'init' first."
        return 1
    fi
    
    openssl enc -aes-256-cbc -salt -in "$input_file" -out "$output_file" -pass file:"$ENCRYPTION_KEY_FILE"
    print_success "Environment file encrypted"
}

# 環境変数の復号化
decrypt_env() {
    local input_file=$1
    local output_file=$2
    
    if [ ! -f "$ENCRYPTION_KEY_FILE" ]; then
        print_error "Encryption key not found."
        return 1
    fi
    
    openssl enc -aes-256-cbc -d -in "$input_file" -out "$output_file" -pass file:"$ENCRYPTION_KEY_FILE"
    print_success "Environment file decrypted"
}

# グローバル環境変数の設定
set_global_env() {
    local key=$1
    local value=$2
    local env_file="$ENV_DIR/global/env.conf"
    
    # 既存のファイルを読み込むか、新規作成
    if [ -f "$env_file.enc" ]; then
        decrypt_env "$env_file.enc" "$env_file.tmp"
        mv "$env_file.tmp" "$env_file"
    else
        touch "$env_file"
    fi
    
    # 環境変数を設定
    if grep -q "^${key}=" "$env_file"; then
        # 既存のキーを更新
        sed -i.bak "s|^${key}=.*|${key}=${value}|" "$env_file"
        rm "$env_file.bak"
    else
        # 新しいキーを追加
        echo "${key}=${value}" >> "$env_file"
    fi
    
    # 暗号化して保存
    encrypt_env "$env_file" "$env_file.enc"
    rm "$env_file"
    
    print_success "Global environment variable set: ${key}"
}

# プロジェクト固有の環境変数を設定
set_project_env() {
    local project=$1
    local key=$2
    local value=$3
    local project_dir="$ENV_DIR/projects/$project"
    
    mkdir -p "$project_dir"
    local env_file="$project_dir/env.conf"
    
    # 既存のファイルを読み込むか、新規作成
    if [ -f "$env_file.enc" ]; then
        decrypt_env "$env_file.enc" "$env_file.tmp"
        mv "$env_file.tmp" "$env_file"
    else
        touch "$env_file"
    fi
    
    # 環境変数を設定
    if grep -q "^${key}=" "$env_file"; then
        sed -i.bak "s|^${key}=.*|${key}=${value}|" "$env_file"
        rm "$env_file.bak"
    else
        echo "${key}=${value}" >> "$env_file"
    fi
    
    # 暗号化して保存
    encrypt_env "$env_file" "$env_file.enc"
    rm "$env_file"
    
    print_success "Project environment variable set for '$project': ${key}"
}

# 環境変数をプロジェクトにロード
load_env() {
    local project=$1
    local output_file="${2:-.env}"
    
    # 出力ファイルを初期化
    > "$output_file"
    
    # グローバル環境変数をロード
    if [ -f "$ENV_DIR/global/env.conf.enc" ]; then
        print_info "Loading global environment variables..."
        decrypt_env "$ENV_DIR/global/env.conf.enc" "$output_file.tmp"
        cat "$output_file.tmp" >> "$output_file"
        rm "$output_file.tmp"
    fi
    
    # プロジェクト固有の環境変数をロード
    if [ -n "$project" ] && [ -f "$ENV_DIR/projects/$project/env.conf.enc" ]; then
        print_info "Loading project-specific environment variables for '$project'..."
        decrypt_env "$ENV_DIR/projects/$project/env.conf.enc" "$output_file.tmp"
        cat "$output_file.tmp" >> "$output_file"
        rm "$output_file.tmp"
    fi
    
    # テンプレートからデフォルト値をロード（設定されていない変数のみ）
    if [ -f "env.template" ]; then
        print_info "Loading defaults from template..."
        while IFS='=' read -r key value; do
            if [[ ! "$key" =~ ^# ]] && [ -n "$key" ]; then
                if ! grep -q "^${key}=" "$output_file"; then
                    echo "${key}=${value}" >> "$output_file"
                fi
            fi
        done < env.template
    fi
    
    chmod 600 "$output_file"
    print_success "Environment loaded to $output_file"
}

# 環境変数のリスト表示
list_env() {
    local scope=$1
    
    if [ "$scope" = "global" ]; then
        if [ -f "$ENV_DIR/global/env.conf.enc" ]; then
            print_info "Global environment variables:"
            decrypt_env "$ENV_DIR/global/env.conf.enc" "/dev/stdout" | sed 's/=.*/=<hidden>/'
        else
            print_info "No global environment variables set"
        fi
    elif [ -n "$scope" ]; then
        if [ -f "$ENV_DIR/projects/$scope/env.conf.enc" ]; then
            print_info "Environment variables for project '$scope':"
            decrypt_env "$ENV_DIR/projects/$scope/env.conf.enc" "/dev/stdout" | sed 's/=.*/=<hidden>/'
        else
            print_info "No environment variables set for project '$scope'"
        fi
    else
        print_info "Available projects:"
        ls -1 "$ENV_DIR/projects" 2>/dev/null || echo "  (none)"
    fi
}

# 環境変数の削除
delete_env() {
    local scope=$1
    local key=$2
    
    if [ "$scope" = "global" ]; then
        local env_file="$ENV_DIR/global/env.conf"
    else
        local env_file="$ENV_DIR/projects/$scope/env.conf"
    fi
    
    if [ -f "$env_file.enc" ]; then
        decrypt_env "$env_file.enc" "$env_file.tmp"
        grep -v "^${key}=" "$env_file.tmp" > "$env_file"
        rm "$env_file.tmp"
        
        if [ -s "$env_file" ]; then
            encrypt_env "$env_file" "$env_file.enc"
        else
            rm "$env_file.enc"
        fi
        rm "$env_file"
        
        print_success "Environment variable deleted: ${key}"
    else
        print_error "No environment file found for scope: $scope"
    fi
}

# バックアップ
backup_env() {
    local backup_dir="$ENV_DIR/backups/$(date +%Y%m%d_%H%M%S)"
    mkdir -p "$backup_dir"
    
    cp -r "$ENV_DIR/global" "$backup_dir/" 2>/dev/null || true
    cp -r "$ENV_DIR/projects" "$backup_dir/" 2>/dev/null || true
    cp "$ENCRYPTION_KEY_FILE" "$backup_dir/.key" 2>/dev/null || true
    
    # バックアップをtar.gzで圧縮
    tar -czf "$backup_dir.tar.gz" -C "$ENV_DIR/backups" "$(basename $backup_dir)"
    rm -rf "$backup_dir"
    
    print_success "Backup created: $backup_dir.tar.gz"
}

# ヘルプメッセージ
show_help() {
    cat << EOF
環境変数管理ツール

使用方法:
    $0 <command> [options]

コマンド:
    init                    環境変数マネージャーを初期化
    set-global <key> <val>  グローバル環境変数を設定
    set <proj> <key> <val>  プロジェクト固有の環境変数を設定
    load [project]          環境変数を.envファイルにロード
    list [scope]            環境変数をリスト表示
    delete <scope> <key>    環境変数を削除
    backup                  環境変数をバックアップ
    help                    このヘルプを表示

例:
    $0 init
    $0 set-global OPENAI_API_KEY sk-...
    $0 set myproject DATABASE_URL postgres://...
    $0 load myproject
    $0 list global
    $0 list myproject
    $0 delete global UNUSED_KEY

EOF
}

# メイン処理
case "$1" in
    init)
        init_env_manager
        ;;
    set-global)
        init_env_manager
        set_global_env "$2" "$3"
        ;;
    set)
        init_env_manager
        set_project_env "$2" "$3" "$4"
        ;;
    load)
        init_env_manager
        load_env "$2" "$3"
        ;;
    list)
        init_env_manager
        list_env "$2"
        ;;
    delete)
        init_env_manager
        delete_env "$2" "$3"
        ;;
    backup)
        init_env_manager
        backup_env
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        print_error "Unknown command: $1"
        show_help
        exit 1
        ;;
esac
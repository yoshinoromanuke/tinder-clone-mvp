#!/bin/bash

# =============================================
# 開発ツールセットアップスクリプト
# =============================================

set -e  # エラーがあれば停止

# カラー出力の定義
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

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

# OSの検出
detect_os() {
    if [[ "$OSTYPE" == "darwin"* ]]; then
        OS="macos"
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        OS="linux"
    else
        print_error "Unsupported OS: $OSTYPE"
        exit 1
    fi
    print_info "Detected OS: $OS"
}

# Homebrewのインストール（macOS）
install_homebrew() {
    if [[ "$OS" == "macos" ]]; then
        if ! command -v brew &> /dev/null; then
            print_info "Installing Homebrew..."
            /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
            print_success "Homebrew installed"
        else
            print_info "Homebrew already installed"
            brew update
        fi
    fi
}

# 基本ツールのインストール
install_basic_tools() {
    print_info "Installing basic development tools..."
    
    if [[ "$OS" == "macos" ]]; then
        # macOS用のツール
        brew install git curl wget jq tree htop
    else
        # Linux用のツール
        sudo apt-get update
        sudo apt-get install -y git curl wget jq tree htop build-essential
    fi
    
    print_success "Basic tools installed"
}

# Node.jsとnvmのインストール
install_nodejs() {
    print_info "Setting up Node.js environment..."
    
    # nvmのインストール
    if [ ! -d "$HOME/.nvm" ]; then
        print_info "Installing nvm..."
        curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
        
        # nvmをロード
        export NVM_DIR="$HOME/.nvm"
        [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
        
        print_success "nvm installed"
    else
        print_info "nvm already installed"
    fi
    
    # Node.jsのインストール
    if [ -f ".nvmrc" ]; then
        print_info "Installing Node.js version from .nvmrc..."
        nvm install
        nvm use
    else
        print_info "Installing latest LTS Node.js..."
        nvm install --lts
        nvm use --lts
    fi
    
    # グローバルパッケージのインストール
    print_info "Installing global npm packages..."
    npm install -g pnpm yarn npm-check-updates nodemon ts-node typescript @types/node
    
    print_success "Node.js environment setup complete"
}

# Pythonとpyenvのインストール
install_python() {
    print_info "Setting up Python environment..."
    
    # pyenvのインストール
    if [ ! -d "$HOME/.pyenv" ]; then
        print_info "Installing pyenv..."
        if [[ "$OS" == "macos" ]]; then
            brew install pyenv pyenv-virtualenv
        else
            git clone https://github.com/pyenv/pyenv.git ~/.pyenv
            git clone https://github.com/pyenv/pyenv-virtualenv.git ~/.pyenv/plugins/pyenv-virtualenv
        fi
        
        # pyenvをロード
        export PYENV_ROOT="$HOME/.pyenv"
        export PATH="$PYENV_ROOT/bin:$PATH"
        eval "$(pyenv init -)"
        
        print_success "pyenv installed"
    else
        print_info "pyenv already installed"
    fi
    
    # Pythonのインストール
    if [ -f ".python-version" ]; then
        print_info "Installing Python version from .python-version..."
        pyenv install -s $(cat .python-version)
        pyenv local $(cat .python-version)
    else
        print_info "Installing Python 3.11.7..."
        pyenv install -s 3.11.7
        pyenv global 3.11.7
    fi
    
    # pipのアップグレードと基本パッケージのインストール
    print_info "Installing Python packages..."
    pip install --upgrade pip
    pip install pipenv poetry black flake8 mypy pytest ipython jupyter
    
    print_success "Python environment setup complete"
}

# Dockerのインストール
install_docker() {
    print_info "Setting up Docker..."
    
    if ! command -v docker &> /dev/null; then
        if [[ "$OS" == "macos" ]]; then
            print_info "Please install Docker Desktop from https://www.docker.com/products/docker-desktop"
        else
            print_info "Installing Docker..."
            curl -fsSL https://get.docker.com -o get-docker.sh
            sudo sh get-docker.sh
            sudo usermod -aG docker $USER
            rm get-docker.sh
            print_success "Docker installed. Please log out and back in for group changes to take effect."
        fi
    else
        print_info "Docker already installed"
    fi
}

# データベースクライアントのインストール
install_database_clients() {
    print_info "Installing database clients..."
    
    if [[ "$OS" == "macos" ]]; then
        brew install postgresql mysql redis mongodb-community
    else
        sudo apt-get install -y postgresql-client mysql-client redis-tools
    fi
    
    print_success "Database clients installed"
}

# VS Code / Cursor拡張機能の推奨リスト作成
create_vscode_extensions() {
    print_info "Creating VS Code extensions recommendations..."
    
    mkdir -p .vscode
    cat > .vscode/extensions.json << 'EOF'
{
  "recommendations": [
    // 基本的な拡張機能
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "EditorConfig.EditorConfig",
    "streetsidesoftware.code-spell-checker",
    
    // Git
    "eamodio.gitlens",
    "donjayamanne.githistory",
    
    // JavaScript/TypeScript
    "ms-vscode.vscode-typescript-next",
    "christian-kohler.npm-intellisense",
    "christian-kohler.path-intellisense",
    
    // Python
    "ms-python.python",
    "ms-python.vscode-pylance",
    "ms-python.black-formatter",
    
    // Docker
    "ms-azuretools.vscode-docker",
    "ms-vscode-remote.remote-containers",
    
    // データベース
    "mtxr.sqltools",
    "mongodb.mongodb-vscode",
    
    // AI補助
    "GitHub.copilot",
    "GitHub.copilot-chat",
    
    // その他便利ツール
    "humao.rest-client",
    "yzhang.markdown-all-in-one",
    "redhat.vscode-yaml",
    "ms-vscode.live-server",
    "ritwickdey.LiveServer"
  ]
}
EOF
    
    print_success "VS Code extensions recommendations created"
}

# シェル設定の追加
setup_shell_config() {
    print_info "Setting up shell configuration..."
    
    # 使用しているシェルの検出
    SHELL_RC=""
    if [ -n "$ZSH_VERSION" ]; then
        SHELL_RC="$HOME/.zshrc"
    elif [ -n "$BASH_VERSION" ]; then
        SHELL_RC="$HOME/.bashrc"
    fi
    
    if [ -n "$SHELL_RC" ]; then
        # 既に設定があるかチェック
        if ! grep -q "# Development Environment Configuration" "$SHELL_RC" 2>/dev/null; then
            cat >> "$SHELL_RC" << 'EOF'

# Development Environment Configuration
# Added by setup-dev-tools.sh

# nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"

# pyenv
export PYENV_ROOT="$HOME/.pyenv"
export PATH="$PYENV_ROOT/bin:$PATH"
if command -v pyenv 1>/dev/null 2>&1; then
    eval "$(pyenv init -)"
    eval "$(pyenv virtualenv-init -)"
fi

# pnpm
export PNPM_HOME="$HOME/.pnpm"
export PATH="$PNPM_HOME:$PATH"

# エイリアス
alias ll='ls -la'
alias gs='git status'
alias gc='git commit'
alias gp='git push'
alias gpl='git pull'
alias dc='docker-compose'
alias dcu='docker-compose up'
alias dcd='docker-compose down'
alias dcr='docker-compose restart'
alias dps='docker ps'

# プロジェクトディレクトリへの移動
alias projects='cd ~/projects'

EOF
            print_success "Shell configuration updated"
        else
            print_info "Shell configuration already exists"
        fi
    fi
}

# メイン処理
main() {
    echo "======================================"
    echo "   Development Tools Setup Script"
    echo "======================================"
    echo
    
    detect_os
    
    # インストール確認
    read -p "Do you want to proceed with the installation? (y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_info "Installation cancelled"
        exit 0
    fi
    
    # 各ツールのインストール
    install_homebrew
    install_basic_tools
    install_nodejs
    install_python
    install_docker
    install_database_clients
    create_vscode_extensions
    setup_shell_config
    
    echo
    echo "======================================"
    print_success "Setup complete!"
    echo "======================================"
    echo
    print_info "Please restart your terminal or run 'source ~/.zshrc' (or ~/.bashrc) to apply changes"
    print_info "You may need to log out and back in for Docker group changes to take effect"
}

# スクリプトの実行
main
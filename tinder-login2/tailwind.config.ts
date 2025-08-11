import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Tinder公式カラーパレット
      colors: {
        primary: {
          DEFAULT: '#FD5068',      // メインピンク
          hover: '#E8455D',        // ホバー時
          light: '#FFE8EB',        // 薄いピンク
        },
        secondary: '#42CCA8',      // グリーン（Like）
        gold: '#FFCC00',          // ゴールド（Super Like）
        purple: '#7B68EE',        // パープル（Boost）
      },
      // Tinder公式フォント
      fontFamily: {
        sans: [
          'Proxima Nova',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      // レイアウト値
      borderRadius: {
        'button': '28px',        // ボタンの角丸
        'card': '16px',          // カードの角丸
        'input': '8px',          // 入力フィールドの角丸
      },
      height: {
        'button': '56px',        // ボタンの高さ
        'input': '48px',         // 入力フィールドの高さ
      },
      // アニメーション
      transitionDuration: {
        'fast': '150ms',
        'medium': '300ms',
        'slow': '500ms',
      },
      // グラデーション
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #FD5068 0%, #FF8A80 100%)',
        'gradient-gold': 'linear-gradient(135deg, #FFCC00 0%, #FFD700 100%)',
      },
    },
  },
  plugins: [],
}

export default config
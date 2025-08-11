import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const navigationLinks = [
    { name: "ホーム", href: "/" },
    { name: "サービス", href: "/services" },
    { name: "代表者プロフィール", href: "/profile" },
    { name: "会社概要", href: "/about" },
    { name: "お問い合わせ", href: "/contact" },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-lg">UU</span>
              </div>
              <span className="font-bold text-xl">株式会社UU</span>
            </div>
            <p className="text-gray-300 mb-4">
              AIを駆使したリサーチ業務で<br />
              中小企業の成長を加速
            </p>
            <div className="space-y-2 text-sm text-gray-300">
              <p>〒150-0001 東京都渋谷区</p>
              <p>Email: yoshiro.shibata@uu-inc.co.jp</p>
              <p>営業時間: 平日 9:00-18:00</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">サイトマップ</h3>
            <nav className="space-y-2">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">サービス</h3>
            <nav className="space-y-2 text-gray-300">
              <p>AIリサーチ業務受託</p>
              <p>戦略策定支援</p>
              <p>実行支援コンサルティング</p>
            </nav>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 text-center">
          <p className="text-gray-300 text-sm">
            © {currentYear} 株式会社UU. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
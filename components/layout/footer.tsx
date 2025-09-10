import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t bg-gradient-to-br from-gray-50 to-slate-100">
      <div className="container py-12 md:py-16">
        {/* Logo and Brand */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
              S
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Superme Club
            </span>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            打造您的专属Agent，让AI赋能企业发展
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 max-w-5xl mx-auto">
          <div className="group">
            <h3 className="mb-6 text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">产品</h3>
            <ul className="space-y-3 text-base">
              <li>
                <Link href="/agents" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                  Agent 市场
                </Link>
              </li>
              <li>
                <Link href="/contact?type=buyer" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                  定制 Agent
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="group">
            <h3 className="mb-6 text-lg font-bold text-gray-900 group-hover:text-purple-600 transition-colors">创作者</h3>
            <ul className="space-y-3 text-base">
              <li>
                <Link href="/contact?type=creator" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">
                  上架 Agent
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">
                  创作者指南
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="group">
            <h3 className="mb-6 text-lg font-bold text-gray-900 group-hover:text-green-600 transition-colors">公司</h3>
            <ul className="space-y-3 text-base">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-green-600 transition-colors font-medium">
                  关于我们
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-green-600 transition-colors font-medium">
                  联系我们
                </Link>
              </li>
              <li>
                <Link href="/enterprise" className="text-gray-600 hover:text-green-600 transition-colors font-medium">
                  企业合作
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="group">
            <h3 className="mb-6 text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors">支持</h3>
            <ul className="space-y-3 text-base">
              <li>
                <Link href="/faq" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">
                  常见问题
                </Link>
              </li>
              <li>
                <a href="mailto:hannahchen955@gmail.com" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">
                  帮助邮箱
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-center text-base text-gray-600 font-medium">
            © 2025 Superme Club. 打造您的专属Agent，让AI赋能企业发展。
          </p>
        </div>
      </div>
    </footer>
  )
}
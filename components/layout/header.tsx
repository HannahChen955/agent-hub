import Link from 'next/link'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-8">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm mr-2">
              S
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Superme Club
            </span>
          </Link>
        </div>
        
        <nav className="flex flex-1 items-center space-x-8 text-base font-medium">
          <Link href="/agents" className="transition-colors hover:text-foreground/80">
            Agent 市场
          </Link>
          <Link href="/about" className="transition-colors hover:text-foreground/80">
            关于我们
          </Link>
          <Link href="/faq" className="transition-colors hover:text-foreground/80">
            常见问题
          </Link>
          <Link href="/enterprise" className="transition-colors hover:text-foreground/80">
            企业合作
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Link
            href="/contact"
            className="text-sm font-medium transition-colors hover:text-foreground/80"
          >
            联系我们
          </Link>
          <Link
            href="/login"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            登录
          </Link>
        </div>
      </div>
    </header>
  )
}
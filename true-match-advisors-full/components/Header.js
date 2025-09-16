import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-brand text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          True Match Advisors
        </Link>
        <nav className="space-x-4">
          <Link href="/medicare">Medicare</Link>
          <Link href="/marketplace">Marketplace</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}
import Link from 'next/link'
import { navigationItems } from '@/lib/navigation'

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black px-6 py-4 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-10 gap-y-4">
        <Link href="/" className="shrink-0" aria-label="Under Alyx home">
          <span className="block text-xl font-semibold leading-none">
            Under Alyx
          </span>
          <span className="mt-1 block text-xs leading-none text-white/55">
            Game Developer, Musician, Programmer, Artist
          </span>
        </Link>

        <nav
          className="ml-auto flex max-w-full items-center gap-2 overflow-x-auto"
          aria-label="Primary navigation"
        >
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-white/65 transition-[background-color,color] duration-150 ease-out hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
const linkData = [
    { name: 'Performance', path: '/performance' },
    { name: 'Reliability', path: '/reliability' },
    { name: 'Scale', path: '/scale' }
]
export default function Header() {
  const pathname = usePathname()
  return (
        <div className="absolute w-full z-10">
        <div className="flex container justify-between mx-auto px-[100] py-4 text-white">
          <Link href='/' className="text-3xl font-bold">Home</Link>
          <div className="text-xl space-x-4">
            {
                linkData.map((item) => (
                    <Link key={item.path} className={pathname == item.path ? 'text-purple-500' : 'text-white'} href={item.path}>{item.name}</Link>
                ))
            }
          </div>
        </div>
      </div>
  )
}

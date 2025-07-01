import Signature from '@/components/signature.svg' with { type: 'text' }
import { cn } from '@/lib/utils'
import { Link, Svg } from 'buntal'
import { useEffect, useState } from 'react'

export default function Header({
  children
}: Readonly<{
  children?: React.ReactNode
}>) {
  const [top, setTop] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setTop(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return <header className={cn('flex items-center gap-4 container border-b border-current/10 bg-white z-10 sticky top-0 transition-all', top > 64 ? 'h-12' : 'h-16')}>
    {top > 64 && children ? children : <Link className="text-xl font-medium text-current" href="/">
      <Svg className="[&>svg]:h-auto [&>svg]:w-24" src={Signature} />
    </Link>}
  </header>
}

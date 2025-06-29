import { Link } from 'buntal'

export default function Header() {
  return <header className="h-16 flex items-center gap-4 container border-b border-current/10 bg-white z-10">
    <Link className="text-xl font-medium text-current" href="/">
      <img src="/signature.png" alt="Signature" className="h-auto w-24" width={96} loading="lazy" />
    </Link>
  </header>
}

import Signature from '@/components/signature.svg' with { type: 'text' }
import { Link, Svg } from 'buntal'

export default function Header() {
  return <header className="h-16 flex items-center gap-4 container border-b border-current/10 bg-white z-10">
    <Link className="text-xl font-medium text-current" href="/">
      <Svg className="[&>svg]:h-auto [&>svg]:w-24" src={Signature} />
    </Link>
  </header>
}

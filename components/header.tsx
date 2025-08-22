import { AlertTriangle } from 'lucide-react'
import { Button } from './ui/button'
import { AuthButton } from './auth-button'
import { ThemeSwitcher } from './theme-switcher'
import Link from 'next/link'

export default function Header() {
  return (
    <header className='border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10'>
      <nav>
        <div className='container mx-auto px-4 py-4 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <AlertTriangle className='h-8 w-8 text-primary' />
            <Link href={'/'} className='text-xl font-bold text-foreground'>
              Antento al Pánico
            </Link>
            <Button variant='link' asChild>
              <Link href='/download'>Descargar</Link>
            </Button>
          </div>
          <div className='flex gap-2'>
            <ThemeSwitcher />
            <AuthButton />
          </div>
        </div>
      </nav>
    </header>
  )
}

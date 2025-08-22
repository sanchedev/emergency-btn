import { Button } from './ui/button'
import { Badge } from './ui/badge'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className='py-20 px-4'>
      <div className='container mx-auto text-center max-w-4xl'>
        <Badge variant='secondary' className='mb-6'>
          Evidencia Digital para Investigación
        </Badge>

        <h1 className='text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight'>
          Antento al Pánico
          <span className='text-primary block'>Registro de Evidencia</span>
        </h1>

        <p className='text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed'>
          Cuando no puedes comunicarte oralmente ni por escrito, un simple toque
          envía tu ubicación y audio a un servidor seguro para investigación
          posterior. Las autoridades reciben notificación inmediata.
        </p>

        {/* Emergency Button Demo */}
        <div className='mb-12'>
          <div className='relative inline-block'>
            <Button
              size='lg'
              className='h-32 w-32 rounded-full text-2xl font-bold shadow-2xl hover:scale-105 transition-transform duration-200 bg-primary hover:bg-primary/90'>
              PÁNICO
            </Button>
            <div className='absolute -inset-4 rounded-full border-4 border-primary/30 animate-pulse'></div>
            <div className='absolute -inset-8 rounded-full border-2 border-primary/20 animate-pulse animation-delay-75'></div>
          </div>
          <p className='text-sm text-muted-foreground mt-12'>
            Botón de emergencia fácil de presionar
          </p>
        </div>

        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
          <Button size='lg' className='text-lg px-8' asChild>
            <Link href='/download'>Descargar Gratis</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

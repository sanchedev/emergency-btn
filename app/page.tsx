import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'
import Hero from '@/components/hero'
import FeaturesSection from '@/components/features-section'
import HowItWorks from '@/components/how-it-works'
import StatsSection from '@/components/stats-section'
import Testimonials from '@/components/testimonials'
import Link from 'next/link'

export default function Home() {
  return (
    <div className='min-h-screen'>
      <Hero />
      <FeaturesSection />
      <HowItWorks />

      {/* Stats Section */}
      <StatsSection />

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className='py-20 px-4 bg-muted/30'>
        <div className='container mx-auto max-w-4xl text-center'>
          <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
            Tu Evidencia Digital No Puede Esperar
          </h2>
          <p className='text-xl text-muted-foreground mb-8 max-w-2xl mx-auto'>
            Descarga Antento al Pánico hoy y ten la seguridad de que tu
            evidencia será registrada incluso cuando no puedas comunicarte.
          </p>

          <div className='flex flex-col sm:flex-row gap-4 justify-center mb-8'>
            {/* <Button size='lg' className='text-lg px-8' asChild>
              <Link href='/download'>Descargar para iOS</Link>
            </Button> */}
            <Button size='lg' className='text-lg px-8' asChild>
              <Link href='/download'>Descargar para Android</Link>
            </Button>
          </div>

          <p className='text-sm text-muted-foreground'>
            Gratis para descargar • Sin suscripciones • Disponible localmente
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className='border-t border-border bg-card py-12 px-4'>
        <div className='container mx-auto max-w-4xl'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
            <div className='flex items-center gap-2'>
              <AlertTriangle className='h-6 w-6 text-primary' />
              <span className='font-semibold text-foreground'>
                Antento al Pánico
              </span>
            </div>

            <div className='flex gap-6 text-sm text-muted-foreground'>
              <a href='#' className='hover:text-foreground transition-colors'>
                Privacidad
              </a>
              <a href='#' className='hover:text-foreground transition-colors'>
                Términos
              </a>
              <a href='#' className='hover:text-foreground transition-colors'>
                Soporte
              </a>
              <a href='#' className='hover:text-foreground transition-colors'>
                Contacto
              </a>
            </div>
          </div>

          <div className='mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground'>
            © 2025 Antento al Pánico. Todos los derechos reservados. Tu
            evidencia digital es nuestra prioridad.
          </div>
        </div>
      </footer>
    </div>
  )
}

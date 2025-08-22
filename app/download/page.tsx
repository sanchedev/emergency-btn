import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle, Download } from 'lucide-react'
import ScreenshotImg from './screenshot.jpg'

export default function DownloadPage() {
  return (
    <div className='min-h-screen bg-background'>
      <section className='py-20 px-4'>
        <div className='container mx-auto text-center max-w-4xl'>
          <Badge variant='secondary' className='mb-6'>
            Descarga Gratuita
          </Badge>

          <h1 className='text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight'>
            Descarga
            <span className='text-primary block'>Antento al Pánico</span>
          </h1>

          <p className='text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed'>
            Obtén la aplicación que puede salvar vidas. Disponible gratis para
            iOS y Android. Tu evidencia digital estará siempre protegida.
          </p>

          {/* App Screenshot Placeholder */}
          <div className='mb-12'>
            <div className='relative inline-block'>
              <img
                src={ScreenshotImg.src}
                alt='Screenshot de la aplicación Antento al Pánico'
                className='mx-auto rounded-3xl shadow-2xl border-8 border-muted max-h-screen'
              />
              <div className='absolute -inset-4 rounded-3xl border-2 border-primary/20 animate-pulse'></div>
            </div>
            <p className='text-sm text-muted-foreground mt-4'>
              Interfaz simple y efectiva
            </p>
          </div>

          {/* Download Buttons */}
          <div className='flex flex-col sm:flex-row gap-6 justify-center mb-12'>
            <Button size='lg' className='flex items-center gap-3 text-lg'>
              <Download className='h-8 w-8' />
              <div className='text-left font-bold'>Descargar APK</div>
            </Button>
          </div>

          <div className='flex items-center justify-center gap-6 text-sm text-muted-foreground'>
            <div className='flex items-center gap-2'>
              <CheckCircle className='h-4 w-4 text-green-500' />
              <span>Gratis para siempre</span>
            </div>
            <div className='flex items-center gap-2'>
              <CheckCircle className='h-4 w-4 text-green-500' />
              <span>Sin anuncios</span>
            </div>
            <div className='flex items-center gap-2'>
              <CheckCircle className='h-4 w-4 text-green-500' />
              <span>Sin suscripciones</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

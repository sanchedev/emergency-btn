import { LucideProps, MapPin, Mic, ServerIcon } from 'lucide-react'
import { Card, CardContent } from './ui/card'

export default function FeaturesSection() {
  return (
    <section className='py-20 px-4 bg-muted/30'>
      <div className='container mx-auto max-w-6xl'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
            Características Principales
          </h2>
          <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
            Tecnología diseñada para crear evidencia digital en situaciones
            críticas
          </p>
        </div>

        <div className='grid md:grid-cols-3 gap-8'>
          <FeatureCard
            title='Ubicación Precisa'
            description='Registra tu ubicación GPS exacta y la envía al servidor seguro para análisis posterior por parte de las autoridades.'
            icon={MapPin}
          />

          <FeatureCard
            title='Grabación de Evidencia'
            description='Captura audio del entorno como evidencia digital que será fundamental para la investigación posterior del incidente.'
            icon={Mic}
          />

          <FeatureCard
            title='Sin Comunicación Bilateral'
            description='Efectivo cuando no puedes hablar o escribir. Solo envía información sin requerir respuesta, ideal para situaciones comprometidas.'
            icon={ServerIcon}
          />
        </div>
      </div>
    </section>
  )
}

function FeatureCard({
  title,
  description,
  icon: Icon,
}: {
  title: string
  description: string
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>
  >
}) {
  return (
    <Card className='text-center p-8 hover:shadow-lg transition-shadow'>
      <CardContent className='pt-6'>
        <div className='w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6'>
          <Icon className='h-8 w-8 text-primary' />
        </div>
        <h3 className='text-xl font-semibold mb-4'>{title}</h3>
        <p className='text-muted-foreground leading-relaxed'>{description}</p>
      </CardContent>
    </Card>
  )
}

import { LucideProps } from 'lucide-react'
import { Card, CardContent } from './ui/card'

export default function Testimonials() {
  return (
    <section className='py-20 px-4'>
      <div className='container mx-auto max-w-4xl'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
            Lo Que Dicen Nuestros Usuarios
          </h2>
        </div>

        <div className='grid md:grid-cols-2 gap-8'>
          <div className='col-span-full'>
            <p className='text-muted-foreground text-center text-balance'>
              Parece que aún no hay testimonios, puedes probar la aplicación y
              verlo por ti mismo(a).
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({
  content,
  name,
  role,
  icon: Icon,
}: {
  content: string
  name: string
  role: string
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>
  >
}) {
  return (
    <Card className='p-6'>
      <CardContent className='pt-6'>
        <p className='text-muted-foreground mb-4 italic'>"{content}"</p>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center'>
            {<Icon className='h-5 w-5 text-primary' />}
          </div>
          <div>
            <p className='font-semibold'>{name}</p>
            <p className='text-sm text-muted-foreground'>{role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

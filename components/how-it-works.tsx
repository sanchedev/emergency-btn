export default function HowItWorks() {
  return (
    <section className='py-20 px-4'>
      <div className='container mx-auto max-w-4xl'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
            Cómo Funciona
          </h2>
          <p className='text-xl text-muted-foreground'>
            Tres pasos para crear evidencia digital
          </p>
        </div>

        <div className='grid md:grid-cols-3 gap-8'>
          <div className='text-center'>
            <div className='w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold'>
              1
            </div>
            <h3 className='text-lg font-semibold mb-2'>Presiona el Botón</h3>
            <p className='text-muted-foreground'>
              Un toque activa el registro de evidencia digital
            </p>
          </div>

          <div className='text-center'>
            <div className='w-12 h-12 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold'>
              2
            </div>
            <h3 className='text-lg font-semibold mb-2'>Envío al Servidor</h3>
            <p className='text-muted-foreground'>
              Ubicación y audio se almacenan en servidor seguro para
              investigación posterior
            </p>
          </div>

          <div className='text-center'>
            <div className='w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold'>
              3
            </div>
            <h3 className='text-lg font-semibold mb-2'>
              Notificación a Autoridades
            </h3>
            <p className='text-muted-foreground'>
              Las autoridades reciben alerta en su aplicativo para iniciar
              investigación
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

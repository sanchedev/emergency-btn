export default function StatsSection() {
  return (
    <section className='py-20 px-4 bg-muted/30'>
      <div className='container mx-auto max-w-4xl'>
        <div className='grid md:grid-cols-3 gap-8 text-center'>
          <div>
            <div className='text-4xl font-bold mb-2'>99.9%</div>
            <p className='text-muted-foreground/80'>Almacenamiento Seguro</p>
          </div>
          <div>
            <div className='text-4xl font-bold mb-2'>&lt;3s</div>
            <p className='text-muted-foreground/80'>Tiempo de Envío</p>
          </div>
          <div>
            <div className='text-4xl font-bold mb-2'>24/7</div>
            <p className='text-muted-foreground/80'>Servidor Disponible</p>
          </div>
        </div>
      </div>
    </section>
  )
}

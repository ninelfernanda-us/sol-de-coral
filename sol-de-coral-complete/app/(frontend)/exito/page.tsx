import Image from 'next/image'
import { redirect } from 'next/navigation'

interface Props {
  searchParams: Promise<{ session_id?: string }>
}

export const metadata = {
  title: 'Orden confirmada — Sol De Coral',
}

export default async function ExitoPage({ searchParams }: Props) {
  const params = await searchParams
  const sessionId = params.session_id

  if (!sessionId) {
    redirect('/tienda')
  }

  return (
    <div className="min-h-screen bg-[#f7f4ef] text-stone-800 antialiased">
      <div className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
        <Image
          src="/logo-soldecoral.png"
          alt=""
          width={96}
          height={96}
          className="h-16 w-auto object-contain"
        />

        <div className="mt-10">
          <div className="mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-stone-900">
            <svg className="h-6 w-6 text-[#f7f4ef]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-[clamp(1.5rem,4vw,2.25rem)] font-extralight tracking-tight text-stone-900">
            ¡Orden confirmada!
          </h1>

          <p className="mt-5 text-[15px] leading-[1.85] text-stone-600">
            Gracias por tu compra. Tu pieza está siendo preparada con cuidado y será
            enviada por USPS a Puerto Rico.
          </p>

          <div className="mt-8 rounded-2xl border border-stone-200 bg-white/70 px-8 py-7 text-left">
            <h2 className="mb-4 text-[11px] font-medium uppercase tracking-[0.24em] text-stone-500">
              Próximos pasos
            </h2>
            <ul className="space-y-3">
              {[
                'Recibirás un email de confirmación de Stripe.',
                'Tu pieza será preparada y enviada por USPS.',
                'Te enviaremos el número de rastreo por email o Instagram.',
                'Entrega estimada: 3–5 días hábiles dentro de Puerto Rico.',
              ].map((step) => (
                <li key={step} className="flex items-start gap-3 text-[13px] leading-[1.7] text-stone-600">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400" />
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="/tienda"
              className="inline-flex h-11 items-center justify-center rounded-full bg-stone-900 px-8 text-[12px] font-medium tracking-wide text-[#f7f4ef] transition-colors hover:bg-stone-800"
            >
              Ver más piezas
            </a>
            <a
              href="https://www.instagram.com/soldecoral.pr/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-full border border-stone-300 px-8 text-[12px] font-medium tracking-wide text-stone-800 transition-colors hover:bg-stone-100"
            >
              Seguir en Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

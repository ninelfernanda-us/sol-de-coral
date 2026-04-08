import Image from 'next/image'
import { getPayload } from 'payload'
import config from '../../../payload.config'
import BuyButton from './BuyButton'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Tienda — Sol De Coral',
  description: 'Piezas artesanales inspiradas en el mar, hechas a mano en Puerto Rico.',
}

async function getPieces() {
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'pieces',
      where: {
        status: {
          in: ['available', 'sold', 'sold-out'],
        },
      },
      sort: '-createdAt',
      depth: 1,
    })
    return result.docs
  } catch {
    return []
  }
}

const categoryLabels: Record<string, string> = {
  'arm-cuffs': 'Arm Cuff',
  brazaletes: 'Brazalete',
  'hair-twists': 'Hair Twist',
  'hair-pins': 'Hair Pin',
  'braid-twists': 'Braid Twist',
  collares: 'Collar',
  pulseras: 'Pulsera',
  sortijas: 'Sortija',
}

const fitLabels: Record<string, string> = {
  standard: 'Standard',
  small: 'Small Fit',
}

export default async function TiendaPage() {
  const pieces = await getPieces()
  const available = pieces.filter((p: any) => p.status === 'available')
  const sold = pieces.filter((p: any) => p.status !== 'available')

  return (
    <div className="min-h-screen bg-[#f7f4ef] text-stone-800 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/40 bg-[#f7f4ef]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 md:px-10">
          <a href="/" className="flex items-center gap-3">
            <Image
              src="/logo-soldecoral.png"
              alt=""
              width={96}
              height={96}
              className="h-10 w-auto object-contain"
              priority
            />
            <span className="text-sm font-light tracking-[0.12em] text-stone-900">
              Sol De Coral
            </span>
          </a>
          <nav>
            <ul className="flex items-center gap-5 text-[11px] font-medium uppercase tracking-[0.15em] text-stone-600">
              <li>
                <a href="/" className="hover:text-stone-900 transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/tienda" className="text-stone-900">
                  Tienda
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        {/* Page title */}
        <div className="mb-14">
          <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-stone-500">
            Colección actual
          </p>
          <h1 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-extralight tracking-tight text-stone-900">
            Piezas disponibles
          </h1>
          <p className="mt-4 max-w-lg text-[15px] leading-[1.85] text-stone-600">
            Cada pieza está hecha a mano e inspirada en el mar. Las piezas únicas no se
            reproducen exactamente — cada una lleva su propia concha, seaglass o cristal.
          </p>
        </div>

        {/* Available pieces */}
        {available.length === 0 && sold.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white/60 px-10 py-16 text-center">
            <p className="text-[15px] text-stone-500">
              Próximamente nuevas piezas. Síguenos en{' '}
              <a
                href="https://www.instagram.com/soldecoral.pr/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-stone-300 underline-offset-4 hover:decoration-stone-500"
              >
                @soldecoral.pr
              </a>{' '}
              para los anuncios.
            </p>
          </div>
        ) : (
          <>
            {available.length > 0 && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {available.map((piece: any) => (
                  <PieceCard key={piece.id} piece={piece} />
                ))}
              </div>
            )}

            {/* Sold pieces */}
            {sold.length > 0 && (
              <div className="mt-20">
                <h2 className="mb-8 text-[11px] font-medium uppercase tracking-[0.28em] text-stone-400">
                  Vendidas
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 opacity-60">
                  {sold.map((piece: any) => (
                    <PieceCard key={piece.id} piece={piece} sold />
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Shipping note */}
        <div className="mt-16 rounded-2xl border border-stone-200/70 bg-white/50 px-8 py-8">
          <p className="text-[13px] leading-[1.8] text-stone-600">
            <span className="font-medium text-stone-800">Envío a Puerto Rico: $5.</span>{' '}
            Cada pieza se envía con número de rastreo de USPS. Los pagos se procesan de forma
            segura a través de Stripe.
          </p>
        </div>
      </main>

      <footer className="border-t border-stone-200/60 bg-[#e6e0d6]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-8 md:px-10">
          <p className="text-[12px] font-light text-stone-600">
            Sol De Coral · Hecho a mano en Puerto Rico
          </p>
          <a
            href="https://www.instagram.com/soldecoral.pr/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] text-stone-600 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-500"
          >
            @soldecoral.pr
          </a>
        </div>
      </footer>
    </div>
  )
}

function PieceCard({ piece, sold = false }: { piece: any; sold?: boolean }) {
  const mainImage = piece.mainImage?.url || null
  const status = piece.status
  const isSold = status === 'sold' || status === 'sold-out'
  const isAvailable = status === 'available'

  const availableQty = piece.availableQuantity ?? piece.totalQuantity ?? 1

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200/60 bg-white shadow-sm">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full bg-gradient-to-b from-[#e8f2f6] to-[#d8eaef]">
        {mainImage ? (
          <Image
            src={mainImage}
            alt={piece.title}
            fill
            className="object-cover object-center"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone-400">
              {categoryLabels[piece.category] ?? piece.category ?? 'Pieza'}
            </span>
          </div>
        )}

        {isSold && (
          <div className="absolute inset-0 flex items-center justify-center bg-stone-900/40">
            <span className="rounded-full bg-white/95 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-stone-800">
              Vendida
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col px-6 py-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-stone-400">
              {categoryLabels[piece.category] ?? piece.category ?? 'Pieza'}
              {piece.fit && piece.fit !== 'na' && (
                <span className="ml-2">· {fitLabels[piece.fit]}</span>
              )}
            </p>
            <h3 className="mt-1.5 text-base font-light leading-snug tracking-tight text-stone-900">
              {piece.title}
            </h3>
          </div>
          <p className="shrink-0 text-base font-light text-stone-900">
            ${piece.price}
          </p>
        </div>

        {piece.shortDescription && (
          <p className="mt-3 text-[13px] leading-[1.7] text-stone-500">
            {piece.shortDescription}
          </p>
        )}

        {piece.material && (
          <p className="mt-2 text-[11px] text-stone-400">{piece.material}</p>
        )}

        {/* Inventory note */}
        {isAvailable && piece.inventoryType === 'limited' && availableQty > 0 && (
          <p className="mt-3 text-[11px] font-medium text-amber-700">
            Quedan {availableQty} disponibles
          </p>
        )}

        {/* Buy button */}
        <div className="mt-5">
          {isAvailable ? (
            <BuyButton pieceId={piece.id} price={piece.price} />
          ) : (
            <div className="inline-flex h-10 items-center justify-center rounded-full border border-stone-200 px-6 text-[11px] font-medium uppercase tracking-[0.15em] text-stone-400">
              No disponible
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

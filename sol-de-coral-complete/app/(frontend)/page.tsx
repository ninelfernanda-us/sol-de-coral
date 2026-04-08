import Image from "next/image";

const navItems = [
  { href: "#esencia", label: "Esencia" },
  { href: "#coleccion", label: "Colección" },
  { href: "#piedras", label: "Piedras" },
  { href: "#proceso", label: "Proceso" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contáctenos" },
] as const;

const collectionItems = [
  { name: "Arm Cuffs", image: "/product-armcuff.jpg" },
  { name: "Braid Twists" },
  { name: "Hair Twists" },
  { name: "Collares" },
  { name: "Pulseras" },
  { name: "Sortijas", image: "/product-sortijas.jpg" },
  { name: "Hair Sticks" },
] as const;

const stoneCards = [
  {
    name: "Amatista",
    text: "Tradicionalmente asociada con calma, intuición y claridad interior.",
  },
  {
    name: "Citrino",
    text: "Relacionada simbólicamente con luz, energía creativa y una sensación de optimismo.",
  },
  {
    name: "Howlita",
    text: "Frecuentemente elegida por su apariencia serena y por su asociación con quietud y descanso.",
  },
  {
    name: "Aventurina",
    text: "Vinculada con renovación, apertura y una energía fresca y natural.",
  },
  {
    name: "Sodalita",
    text: "Asociada con enfoque mental, expresión y equilibrio interior.",
  },
  {
    name: "Lepidolita",
    text: "Muchas personas la relacionan con balance emocional y suavidad.",
  },
  {
    name: "Ojo de Tigre",
    text: "Tradicionalmente conectado con seguridad, determinación y fuerza personal.",
  },
  {
    name: "Jaspe Rojo",
    text: "Simbólicamente relacionado con estabilidad, arraigo y vitalidad.",
  },
] as const;

const faqItems = [
  {
    q: "¿Cuáles son los productos que ofrece Sol De Coral?",
    a: [
      "En Sol De Coral encontrarás arm cuffs, braid twists, hair twists, collares, pulseras, sortijas y hair sticks. Cada pieza está hecha a mano con conchas, seaglass y cristales naturales. Aunque algunas piezas pueden recrearse, ninguna será exactamente igual — cada elemento orgánico es distinto por naturaleza.",
    ],
  },
  {
    q: "¿De qué materiales están hechas las piezas?",
    a: [
      "En Sol De Coral trabajamos con materiales seleccionados por su durabilidad y por conservar su acabado con el tiempo, entre ellos cobre tratado, aluminio en tonos dorado y plateado, argollas en acero inoxidable y, en algunas piezas o selecciones nuevas, piedras naturales cuidadosamente incorporadas al diseño.",
      "Las piezas en aluminio pueden tener contacto ocasional con el agua; sin embargo, se recomienda evitar la exposición prolongada al agua, cloro, perfumes o productos químicos para preservar su brillo, especialmente en los acabados dorados.",
      "Próximamente se estarán incorporando más piezas en acero inoxidable y nuevas combinaciones con piedras.",
    ],
  },
  {
    q: "¿Cómo funcionan los envíos?",
    a: [
      "Al momento de realizar la compra, se solicitará tu dirección para gestionar el envío. Las piezas se enviarán para que lleguen directamente a tu hogar.",
    ],
  },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f4ef] text-stone-800 antialiased">
      <header className="sticky top-0 z-50 border-b border-white/40 bg-[#f7f4ef]/90 backdrop-blur-md supports-[backdrop-filter]:bg-[#f7f4ef]/82">
        <div className="mx-auto flex min-w-0 max-w-6xl items-center justify-between gap-4 px-6 py-5 md:gap-8 md:px-10 md:py-7 lg:py-8">
          <a
            href="#inicio"
            className="group flex shrink-0 items-center gap-3 sm:gap-4 md:gap-5"
          >
            <Image
              src="/logo-soldecoral.png"
              alt=""
              width={960}
              height={960}
              className="h-16 w-auto object-contain object-center sm:h-20 md:h-36 lg:h-44 xl:h-48"
              sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, (max-width: 1024px) 288px, 384px"
              priority
            />
            <span className="text-[0.9375rem] font-light tracking-[0.12em] text-stone-900 sm:text-base md:text-lg md:tracking-[0.14em] lg:text-xl lg:tracking-[0.15em]">
              Sol De Coral
            </span>
          </a>
          <nav className="min-w-0 flex-1" aria-label="Principal">
            <ul className="flex flex-wrap justify-end gap-x-2.5 gap-y-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-stone-600 sm:gap-x-3 md:gap-x-4 md:tracking-[0.17em] lg:gap-x-5">
              {navItems.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="whitespace-nowrap transition-colors hover:text-stone-900 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section
          id="inicio"
          className="relative overflow-hidden border-b border-stone-200/40"
          aria-labelledby="hero-title"
        >
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src="/hero-beach.jpg"
              alt=""
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#f7f4ef]/82 via-[#f5f2ec]/50 to-[#3d3835]/28" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_130%_70%_at_50%_0%,rgba(255,255,255,0.55),transparent_58%)]" />
          </div>
          <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32 lg:py-36">
            <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-stone-800/85">
              Hecho por el mar.
            </p>
            <h1
              id="hero-title"
              className="mt-8 max-w-2xl text-[clamp(2.4rem,6vw,3.75rem)] font-extralight leading-[1.06] tracking-[-0.02em] text-stone-900"
            >
              Creado para ti.
            </h1>
            <p className="mt-10 max-w-xl text-[15px] leading-[1.85] text-stone-800/92 md:mt-12 md:text-[17px] md:leading-[1.8] md:text-stone-800/88">
              Piezas hechas a mano inspiradas en el mar, la costa y los pequeños
              tesoros naturales que hacen cada diseño especial.
            </p>
            <div className="mt-12 md:mt-14">
              <a
                href="/tienda"
                className="inline-flex h-11 min-w-[11.5rem] items-center justify-center rounded-full bg-stone-900 px-8 text-[12px] font-medium tracking-wide text-[#f7f4ef] transition-colors hover:bg-stone-800"
              >
                Ver tienda
              </a>
            </div>
          </div>
        </section>

        <section
          id="esencia"
          className="border-b border-stone-200/50 bg-[#f7f4ef]"
          aria-labelledby="esencia-title"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <h2
              id="esencia-title"
              className="max-w-2xl text-[clamp(1.75rem,3vw,2.25rem)] font-extralight tracking-tight text-stone-900"
            >
              Nuestra esencia
            </h2>
            <div className="mt-12 max-w-2xl space-y-8 text-[15px] leading-[1.85] text-stone-600 md:text-[17px] md:leading-[1.8]">
              <p>En Sol De Coral creemos en crear piezas con alma.</p>
              <p>
                Cada diseño nace inspirado por el mar, la costa y los pequeños
                tesoros que la naturaleza deja en la orilla.
              </p>
              <p>
                Valoramos la belleza de lo orgánico, lo hecho a mano y lo
                auténtico, para que cada pieza se sienta especial, personal y
                única.
              </p>
            </div>
          </div>
        </section>

        <section
          id="coleccion"
          className="border-b border-sky-100/40 bg-[#e8f2f6]"
          aria-labelledby="coleccion-title"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <h2
              id="coleccion-title"
              className="max-w-xl text-[clamp(1.75rem,3vw,2.25rem)] font-extralight tracking-tight text-stone-900"
            >
              Colección
            </h2>
            <p className="mt-8 max-w-xl text-[15px] leading-[1.85] text-stone-600 md:text-[17px]">
              Una selección de piezas hechas para llevar un pedacito de la costa
              contigo.
            </p>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {collectionItems.map((item) => (
                <article
                  key={item.name}
                  className="flex flex-col overflow-hidden rounded-2xl border border-sky-100/70 bg-white/80"
                >
                  <div className="relative aspect-[4/3] w-full shrink-0 bg-gradient-to-b from-[#d4e8ef] to-[#e4f0f4]">
                    {"image" in item && item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className={
                          item.name === "Sortijas"
                            ? "object-cover object-[center_35%]"
                            : "object-cover object-center"
                        }
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div
                        className="absolute inset-0 bg-gradient-to-br from-[#d8eaef] via-[#e2f0f4] to-[#d0e4eb]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col px-7 py-8">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-stone-400">
                      Hecho a mano
                    </p>
                    <h3 className="mt-3 text-lg font-light tracking-tight text-stone-900">
                      {item.name}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-14 max-w-2xl text-[13px] font-light leading-[1.8] text-stone-500 md:mt-16">
              Cada pieza está hecha a mano con materiales naturales únicos.
              Ver tienda para las piezas disponibles.
            </p>
          </div>
        </section>

        <section
          id="piedras"
          className="border-b border-stone-200/50 bg-[#f7f4ef]"
          aria-labelledby="piedras-title"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <h2
              id="piedras-title"
              className="max-w-2xl text-[clamp(1.75rem,3vw,2.25rem)] font-extralight tracking-tight text-stone-900"
            >
              Piedras naturales
            </h2>
            <p className="mt-8 max-w-2xl text-[15px] leading-[1.85] text-stone-600 md:text-[17px]">
              Además de nuestras piezas hechas a mano, en Sol De Coral también
              nos inspiran las piedras naturales por su color, textura y la
              intención simbólica que muchas personas les atribuyen.
            </p>
            <h3 className="mt-16 text-[11px] font-medium uppercase tracking-[0.28em] text-stone-500">
              Significados simbólicos
            </h3>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {stoneCards.map(({ name, text }) => (
                <article
                  key={name}
                  className="rounded-2xl border border-stone-200/75 bg-[#faf8f4]/80 px-6 py-7 md:px-7 md:py-8"
                >
                  <h4 className="text-base font-normal tracking-tight text-stone-900">
                    {name}
                  </h4>
                  <p className="mt-3 text-[13px] font-light leading-[1.8] text-stone-600">
                    {text}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-12 max-w-2xl border-l border-stone-300/90 pl-5 text-[12px] font-light leading-[1.75] text-stone-500 md:mt-14 md:pl-6">
              Estas asociaciones pertenecen al ámbito simbólico y de bienestar
              personal; no sustituyen consejo médico ni profesional.
            </p>
          </div>
        </section>

        <section
          id="proceso"
          className="border-b border-stone-200/50 bg-white"
          aria-labelledby="proceso-title"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <h2
              id="proceso-title"
              className="max-w-2xl text-[clamp(1.75rem,3vw,2.25rem)] font-extralight tracking-tight text-stone-900"
            >
              El proceso
            </h2>
            <div className="mt-12 max-w-2xl space-y-8 text-[15px] leading-[1.85] text-stone-600 md:text-[17px] md:leading-[1.8]">
              <p>
                Cuando eliges una pieza, te llevas más que un accesorio. Te
                llevas el tiempo, el detalle y la intención que hubo detrás de
                ella.
              </p>
              <p>
                Es una forma de valorar lo hecho a mano y elegir con conciencia.
              </p>
            </div>
          </div>
        </section>

        <section
          id="faq"
          className="border-b border-stone-200/50 bg-[#f1ede6]"
          aria-labelledby="faq-title"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <h2
              id="faq-title"
              className="max-w-xl text-[clamp(1.75rem,3vw,2.25rem)] font-extralight tracking-tight text-stone-900"
            >
              Preguntas frecuentes
            </h2>
            <div className="mt-12 max-w-3xl md:mt-14">
              {faqItems.map(({ q, a }) => (
                <details
                  key={q}
                  className="group border-b border-stone-200/85 first:border-t first:border-stone-200/85"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-6 text-left [&::-webkit-details-marker]:hidden">
                    <span className="text-[15px] font-normal leading-snug text-stone-900">
                      {q}
                    </span>
                    <span
                      className="mt-1.5 inline-block size-2 shrink-0 rotate-45 border-b border-r border-stone-400 transition-transform duration-300 group-open:rotate-[225deg]"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="space-y-4 pb-8 pr-2">
                    {a.map((paragraph, i) => (
                      <p
                        key={i}
                        className="text-[13px] leading-[1.85] text-stone-600"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contacto"
          className="bg-[#e8f2f6]"
          aria-labelledby="contacto-title"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <h2
              id="contacto-title"
              className="max-w-xl text-[clamp(1.75rem,3vw,2.25rem)] font-extralight tracking-tight text-stone-900"
            >
              Contáctenos
            </h2>
            <p className="mt-8 max-w-lg text-[15px] leading-[1.85] text-stone-600 md:text-[17px]">
              Estamos para acompañarte en lanzamientos, piezas personalizadas y
              cualquier consulta.
            </p>
            <dl className="mt-12 space-y-8 border-t border-stone-200/80 pt-12">
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.26em] text-stone-400">
                  Instagram
                </dt>
                <dd className="mt-2">
                  <a
                    href="https://www.instagram.com/soldecoral.pr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-light text-stone-800 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-500"
                  >
                    soldecoral.pr
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.26em] text-stone-400">
                  Email
                </dt>
                <dd className="mt-2">
                  <a
                    href="mailto:soldecoral@gmail.com"
                    className="text-[15px] font-light text-stone-800 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-500"
                  >
                    soldecoral@gmail.com
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200/60 bg-[#e6e0d6]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 py-10 text-center sm:flex-row sm:justify-start sm:gap-6 sm:text-left md:px-10 md:py-12">
          <Image
            src="/logo-soldecoral.png"
            alt=""
            width={96}
            height={96}
            className="h-9 w-auto object-contain opacity-95"
            sizes="96px"
          />
          <div>
            <p className="text-sm font-light tracking-[0.12em] text-stone-900">
              Sol De Coral
            </p>
            <p className="mt-2 max-w-xs text-[12px] font-light leading-relaxed text-stone-600">
              Piezas hechas a mano inspiradas en la costa.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

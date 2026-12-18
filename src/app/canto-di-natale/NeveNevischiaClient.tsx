'use client';

export function NeveNevischiaClient() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black pb-24">
      <section className="relative py-12 md:py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: 'radial-gradient(circle at center, #004183 0%, #001f4c 50%, transparent 100%)',
            }}
          />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-white/60">
              <li>
                <a href="/" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>/</li>
              <li className="text-white">Canto di Natale</li>
            </ol>
          </nav>

          <h1 className="text-3xl md:text-5xl font-bold text-white text-center mb-10">
            Canto di Natale
          </h1>

          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
            <video controls preload="metadata" playsInline className="w-full h-auto">
              <source src="/videos/neve-nevischia.mp4" type="video/mp4" />
            </video>
          </div>

          <div className="mt-12 text-white/85 text-lg leading-relaxed text-center space-y-6 whitespace-pre-line">
            <p>
              Neve nevischia a iosa{'\n'}e fischia aria ventosa al far di festa.
            </p>
            <p>
              Babbo Natale mischia nella cesta{'\n'}i doni dei bambini.
            </p>
            <p>
              Di grandi e piccolini alla rinfusa{'\n'}ché tanto ormai lo sa: non è più cosa.
            </p>
            <p>
              Che in fondo è un&apos;illusione.{'\n'}Pura immaginazione per decoro.
            </p>
            <p>
              Che tanto ormai non porta meraviglia{'\n'}neppure chi s&apos;incaglia in un camino.
            </p>
            <p>
              Ci sta un bambino, dico, almeno uno{'\n'}che batta ciglia e l&apos;occhio gli si sgrani?
            </p>
            <p>
              Sì&hellip; C&apos;è qualcuno&hellip; Un bimbo.{'\n'}Fa un cenno con le mani.
            </p>
            <p>
              &ldquo;Mi porti Biancaneve?&rdquo;.{'\n'}&ldquo;Ti porto pure i nani?&hellip;&rdquo;.
            </p>
            <p>
              Ribatte il bimbo in breve:{'\n'}&ldquo;Sìiii&hellip; Belli! Sono strani&rdquo;.
            </p>
            <p>
              Neve nevischia a iosa{'\n'}e fischia aria ventosa al far di festa.
            </p>
            <p>
              Babbo Natale mischia nella cesta{'\n'}i doni dei bambini alla rinfusa.
            </p>
            <p>
              Di grandi e piccolini{'\n'}ché forse la speranza non s&apos;è chiusa.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

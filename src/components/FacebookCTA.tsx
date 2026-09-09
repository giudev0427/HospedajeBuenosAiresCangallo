import { siteConfig } from '@/config/site'

import { Icon } from './Icon'

export function FacebookCTA() {
  return (
    <section className="bg-white pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-slate-100 bg-gradient-to-r from-slate-50 to-brand-50 p-8 text-center sm:flex-row sm:p-10 sm:text-left">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0866ff] shadow-card">
              <Icon name="facebook" className="h-8 w-8" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-brand-900 sm:text-2xl">
                Síguenos en Facebook
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Conoce novedades y fotos del hospedaje en nuestra página
                oficial.
              </p>
            </div>
          </div>
          <a
            href={siteConfig.links.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0866ff] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#0866ff]/25 transition-colors hover:bg-[#0759d5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866ff] focus-visible:ring-offset-2"
            aria-label="Visitar la página de Facebook de Hospedaje Buenos Aires"
          >
            <Icon name="facebook" className="h-5 w-5" />
            Visitar página
          </a>
        </div>
      </div>
    </section>
  )
}
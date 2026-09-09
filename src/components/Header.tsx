import { useEffect, useState } from 'react'

import { siteConfig } from '@/config/site'
import { cn } from '@/lib/cn'
import { messages } from '@/lib/whatsapp'

import { Icon } from './Icon'
import { WhatsAppButton } from './WhatsAppButton'

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#habitaciones', label: 'Habitaciones' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#galeria', label: 'Galería' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contacto' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 shadow-soft backdrop-blur'
          : 'bg-gradient-to-b from-black/50 to-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="flex items-center gap-2.5"
          aria-label={`${siteConfig.name} — ir al inicio`}
        >
          <span
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-500 bg-white/95 font-display text-lg font-bold text-brand-600',
            )}
          >
            BA
          </span>
          <span
            className={cn(
              'font-display text-xl font-bold uppercase tracking-wide',
              scrolled ? 'text-brand-900' : 'text-white',
            )}
          >
            Hospedaje <span className="text-brand-500">Buenos Aires</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                scrolled
                  ? 'text-slate-700 hover:bg-brand-50 hover:text-brand-700'
                  : 'text-white/90 hover:bg-white/10 hover:text-white',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton message={messages.reservation} />
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={cn(
            'inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden',
            scrolled
              ? 'text-brand-900 hover:bg-brand-50'
              : 'text-white hover:bg-white/10',
          )}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
      </div>

      {/* Menú móvil */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col bg-white sm:top-20 lg:hidden"
        >
          <nav
            className="flex flex-col gap-1 overflow-y-auto p-6"
            aria-label="Móvil"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3.5 text-lg font-medium text-slate-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto border-t border-slate-100 p-6">
            <WhatsAppButton
              message={messages.reservation}
              className="w-full"
            />
            <p className="mt-4 text-center text-sm text-slate-500">
              Respuesta rápida por WhatsApp
            </p>
          </div>
        </div>
      )}
    </header>
  )
}
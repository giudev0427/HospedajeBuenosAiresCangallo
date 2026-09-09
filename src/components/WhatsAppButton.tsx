import { cn } from '@/lib/cn'
import { whatsappUrl } from '@/lib/whatsapp'

import { Icon } from './Icon'

interface WhatsAppButtonProps {
  message: string
  children?: React.ReactNode
  variant?: 'solid' | 'outline' | 'small'
  className?: string
  label?: string
}

export function WhatsAppButton({
  message,
  children,
  variant = 'solid',
  className,
  label,
}: WhatsAppButtonProps) {
  const href = whatsappUrl(message)
  const styles =
    variant === 'solid'
      ? 'bg-whatsapp hover:bg-whatsapp-dark text-white shadow-lg shadow-whatsapp/25'
      : variant === 'outline'
        ? 'border-2 border-whatsapp text-whatsapp-dark hover:bg-whatsapp/10'
        : 'bg-whatsapp hover:bg-whatsapp-dark text-white px-4 py-2 text-sm'

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2',
        variant === 'solid' && 'px-7 py-3.5 text-base',
        styles,
        className,
      )}
      aria-label={label ?? 'Reservar por WhatsApp'}
    >
      <Icon name="whatsapp" className="h-5 w-5 shrink-0" />
      {children ?? 'Reservar por WhatsApp'}
    </a>
  )
}
import { createElement, Fragment, type ReactNode } from 'react'

interface IconProps {
  name: IconName
  className?: string
}

export type IconName =
  | 'whatsapp'
  | 'facebook'
  | 'map-pin'
  | 'phone'
  | 'menu'
  | 'close'
  | 'arrow-right'
  | 'external'
  | 'chevron-left'
  | 'chevron-right'
  | 'zoom'
  | 'door'
  | 'bed'
  | 'calendar'
  | 'users'
  | 'expand'
  | 'download'
  | 'camera'
  | 'sparkle'

interface IconDef {
  viewBox: string
  content: ReactNode
}

const path = (d: string, extra?: Record<string, unknown>) =>
  createElement('path', { d, ...extra })
const circle = (cx: number, cy: number, r: number, extra?: Record<string, unknown>) =>
  createElement('circle', { cx, cy, r, ...extra })
const rect = (x: number, y: number, w: number, h: number, rx: number, extra?: Record<string, unknown>) =>
  createElement('rect', { x, y, width: w, height: h, rx, ...extra })

const icons: Record<IconName, IconDef> = {
  whatsapp: {
    viewBox: '0 0 24 24',
    content: path(
      'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z',
      { fill: 'currentColor' },
    ),
  },
  facebook: {
    viewBox: '0 0 24 24',
    content: path(
      'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z',
      { fill: 'currentColor' },
    ),
  },
  'map-pin': {
    viewBox: '0 0 24 24',
    content: (
      <Fragment>
        {path('M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z')}
        {circle(12, 10, 3)}
      </Fragment>
    ),
  },
  phone: {
    viewBox: '0 0 24 24',
    content: path(
      'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z',
    ),
  },
  menu: {
    viewBox: '0 0 24 24',
    content: (
      <Fragment>
        {path('M4 7h16', { strokeWidth: 2 })}
        {path('M4 12h16', { strokeWidth: 2 })}
        {path('M4 17h16', { strokeWidth: 2 })}
      </Fragment>
    ),
  },
  close: {
    viewBox: '0 0 24 24',
    content: (
      <Fragment>
        {path('m6 6 12 12', { strokeWidth: 2 })}
        {path('M18 6 6 18', { strokeWidth: 2 })}
      </Fragment>
    ),
  },
  'arrow-right': {
    viewBox: '0 0 24 24',
    content: (
      <Fragment>
        {path('M5 12h14')}
        {path('m13 6 6 6-6 6')}
      </Fragment>
    ),
  },
  external: {
    viewBox: '0 0 24 24',
    content: path(
      'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6m4-3h6v6m-11 5L21 3',
    ),
  },
  'chevron-left': {
    viewBox: '0 0 24 24',
    content: path('m15 18-6-6 6-6', { strokeWidth: 2 }),
  },
  'chevron-right': {
    viewBox: '0 0 24 24',
    content: path('m9 18 6-6-6-6', { strokeWidth: 2 }),
  },
  zoom: {
    viewBox: '0 0 24 24',
    content: (
      <Fragment>
        {circle(11, 11, 8)}
        {path('m21 21-4.35-4.35M8 11h6m-3-3v6')}
      </Fragment>
    ),
  },
  door: {
    viewBox: '0 0 24 24',
    content: (
      <Fragment>
        {path('M13 2.5 4 4v16l9 1.5V2.5Z')}
        {path('M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z', { fill: 'currentColor' })}
        {path('M20 4v16')}
      </Fragment>
    ),
  },
  bed: {
    viewBox: '0 0 24 24',
    content: (
      <Fragment>
        {path('M2 8v10M2 13h20v5M2 13v-5h9v5h9v3')}
        {circle(7, 10, 1.5, { fill: 'currentColor' })}
      </Fragment>
    ),
  },
  calendar: {
    viewBox: '0 0 24 24',
    content: (
      <Fragment>
        {rect(3, 5, 18, 16, 2)}
        {path('M3 10h18M8 3v4m8-4v4')}
      </Fragment>
    ),
  },
  users: {
    viewBox: '0 0 24 24',
    content: path(
      'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm14 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    ),
  },
  expand: {
    viewBox: '0 0 24 24',
    content: (
      <Fragment>
        {path('M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7')}
      </Fragment>
    ),
  },
  download: {
    viewBox: '0 0 24 24',
    content: path('M12 3v12m0 0 4-4m-4 4-4-4M4 21h16'),
  },
  camera: {
    viewBox: '0 0 24 24',
    content: (
      <Fragment>
        {path('M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2v11Z')}
        {circle(12, 13, 4)}
      </Fragment>
    ),
  },
  sparkle: {
    viewBox: '0 0 24 24',
    content: path(
      'M12 2 14 8l6 2-6 2-2 6-2-6-6-2 6-2 2-6Zm7 13 .75 2.25L22 18l-2.25.75L19 21l-.75-2.25L16 18l2.25-.75L19 15Z',
      { fill: 'currentColor' },
    ),
  },
}

export function Icon({ name, className = 'h-5 w-5' }: IconProps) {
  const icon = icons[name]
  return (
    <svg
      viewBox={icon.viewBox}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {icon.content}
    </svg>
  )
}
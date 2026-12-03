export const SITE_URL = 'https://brand-marketers.onrender.com'
export const LOGO_FULL = '/logo.png'
export const LOGO_ICON = '/logo-icon.png'
export const INSTAGRAM = 'https://www.instagram.com/thebrandmarketers'
export const EMAIL = 'hello@thebrandmarketers.com'

/** API origin (no trailing slash). Empty string = same host as the page (recommended on Render). */
export const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

export function apiUrl(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${API_BASE}${normalized}`
}

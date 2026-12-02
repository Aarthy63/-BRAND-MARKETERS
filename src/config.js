export const SITE_URL = 'https://brand-marketers.onrender.com'
export const INSTAGRAM = 'https://www.instagram.com/thebrandmarketers'
export const EMAIL = 'hello@thebrandmarketers.com'

/** API origin (no trailing slash). Empty string = same host as the page (recommended on Render). */
export const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

export function apiUrl(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${API_BASE}${normalized}`
}

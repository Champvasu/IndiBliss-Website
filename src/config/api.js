// Optional public backend origin for a future integration. No request is made here.
// Vite embeds this value in the frontend bundle; never place secrets in it.
export const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '')

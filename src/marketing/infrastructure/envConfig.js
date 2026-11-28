export const WEB_APP_BASE = (import.meta.env.VITE_WEB_APP_URL ?? '').replace(/\/$/, '')

export function webAppUrl(path) {
  if (!WEB_APP_BASE) return ''
  const p = path.startsWith('/') ? path : `/${path}`
  return `${WEB_APP_BASE}${p}`
}

export const DEVELOPER_URL = (import.meta.env.VITE_DEVELOPER_URL ?? '').replace(/\/$/, '')

// Firebase App Distribution (BuildingFex Admin). Enlace estable por app: siempre
// apunta al último build publicado por el CI. Los testers deben iniciar sesión
// con una cuenta Google incluida en el grupo de pruebas.
export const APP_DISTRIBUTION_URL = (
  import.meta.env.VITE_APP_DISTRIBUTION_URL ??
  'https://appdistribution.firebase.google.com/testerapps/1:576641251784:android:94438ebfae9f693b9fe8fd'
).replace(/\/$/, '')

// Central place for environment-dependent values.
// Override any of these in `frontend/.env` (see `.env.example`).
// Defaults keep the deployed site working without extra configuration.

export const API_URL = (
  import.meta.env.VITE_API_URL || 'https://portfolio-m60v.onrender.com'
).replace(/\/+$/, '')

export const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_xv34bto',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_9b03aig',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'Nrt6aQrzDZimIGqI8',
}

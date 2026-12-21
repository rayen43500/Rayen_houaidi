import { EMAIL } from '../config/site'

const query = (params: Record<string, string>) =>
  Object.entries(params)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&')

export const mailtoUrl = (subject = '', body = '') => {
  const params = query({ subject, body })
  return `mailto:${EMAIL}${params && `?${params}`}`
}

const gmailUrl = (subject: string, body: string) =>
  `https://mail.google.com/mail/?${query({ view: 'cm', fs: '1', to: EMAIL, su: subject, body })}`

/**
 * Ouvre un nouveau message déjà rempli. Sur ordinateur : Gmail dans un nouvel onglet.
 * Sur téléphone, Gmail web perd les champs : on ouvre l'application de messagerie.
 */
export const openEmail = (subject = '', body = '') => {
  if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) window.location.href = mailtoUrl(subject, body)
  else window.open(gmailUrl(subject, body), '_blank', 'noopener')
}

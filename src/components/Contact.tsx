import { useState, type FormEvent } from 'react'
import EmailLink from './EmailLink'
import { AVAILABILITY, PHONE_DISPLAY, PHONE_E164, WHATSAPP_URL } from '../config/site'
import { mailtoUrl, openEmail } from '../lib/email'

type Channel = 'whatsapp' | 'email'

const subjects = ['Stage de fin d’études (PFE)', 'Site ou application web', 'Application mobile', 'Projet avec IA', 'Autre']

const confirmations: Record<Channel, string> = {
  whatsapp: 'WhatsApp s’ouvre avec votre message. Il reste à appuyer sur « Envoyer ».',
  email: 'Votre message est prêt à partir. Il reste à appuyer sur « Envoyer ».',
}

const Contact = () => {
  const [sent, setSent] = useState<{ channel: Channel; mailto: string } | null>(null)

  // Site statique, sans serveur : le message part depuis WhatsApp ou l'e-mail du visiteur.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const channel: Channel = submitter?.value === 'whatsapp' ? 'whatsapp' : 'email'

    const data = new FormData(event.currentTarget)
    const subject = String(data.get('subject'))
    const name = String(data.get('name')).trim()
    const text = `Nom : ${name}\nDemande : ${subject}\n\nMessage :\n${String(data.get('message')).trim()}`
    const title = `${subject} - ${name}`

    if (channel === 'whatsapp') {
      window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    } else {
      openEmail(title, text)
    }
    setSent({ channel, mailto: mailtoUrl(title, text) })
  }

  return (
    <section id="contact" className="section bg-brand text-coal">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-8">
        <div>
          <h2 className="section-title">Travaillons ensemble</h2>
          <p className="mt-4 max-w-md">{AVAILABILITY}</p>
          <dl className="mt-8 grid max-w-md gap-5 border-t-2 border-coal pt-6">
            <div>
              <dt className="text-lg font-bold">Vous recrutez pour un stage ?</dt>
              <dd>Indiquez l’entreprise, le sujet et les dates.</dd>
            </div>
            <div>
              <dt className="text-lg font-bold">Vous avez un projet ?</dt>
              <dd>Décrivez votre besoin et votre délai. Le devis est gratuit.</dd>
            </div>
          </dl>
          <ul className="mt-6">
            <li><EmailLink className="link text-xl" /></li>
            <li><a href={`tel:${PHONE_E164}`} className="link text-xl">{PHONE_DISPLAY}</a></li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl bg-coal p-6 text-white sm:p-10">
          <div>
            <label htmlFor="name" className="font-semibold">Votre nom</label>
            <input id="name" name="name" type="text" autoComplete="name" required className="field" />
          </div>
          <div>
            <label htmlFor="subject" className="font-semibold">Votre demande</label>
            <select id="subject" name="subject" className="field">
              {subjects.map((subject) => (
                <option key={subject}>{subject}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="message" className="font-semibold">Votre message</label>
            <textarea id="message" name="message" rows={5} maxLength={2000} required className="field" />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="submit" value="email" className="btn btn-solid flex-1">Envoyer par email</button>
            <button type="submit" value="whatsapp" className="btn flex-1 border-white text-white hover:border-brand hover:text-brand">Envoyer par WhatsApp</button>
          </div>
          <div role="status">
            {sent && <p>{confirmations[sent.channel]}</p>}
            {sent?.channel === 'email' && (
              <a href={sent.mailto} className="link">Pas de Gmail ? Ouvrir une autre messagerie</a>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact

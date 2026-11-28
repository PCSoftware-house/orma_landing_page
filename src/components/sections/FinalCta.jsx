import { Mail, MessageCircle, Phone } from 'lucide-react'
import { CONTACTS, whatsappUrl } from '../../config/site'

export default function FinalCta({
  title = 'Porta Orma nel tuo locale',
  body = "Chiamaci per prenotare una dimostrazione dal vivo o per richiedere l'attivazione per la tua struttura.",
}) {
  return (
    <section id="contatti" className="mx-auto max-w-6xl px-4 pb-28 sm:px-6">
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#27272A] bg-[#18181B] px-6 py-12 text-center sm:px-12">
        <h2 className="text-3xl font-medium tracking-[-0.04em] text-ink sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-muted">{body}</p>
        <div className="mt-10 grid w-full grid-cols-1 gap-4 text-left md:grid-cols-2">
          {CONTACTS.map((contact) => (
            <div
              key={contact.name}
              className="flex flex-col rounded-xl border border-line bg-[#111113] p-5 sm:p-6"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-faint">
                {contact.focus}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-elevate text-[15px] font-medium text-ink"
                >
                  {contact.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-medium text-ink">{contact.name}</p>
                  <p className="text-[13px] text-muted">{contact.role}</p>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-muted">{contact.description}</p>
              <div className="mt-6 flex flex-col gap-2.5 sm:mt-auto sm:pt-6">
                <a href={`tel:${contact.phoneTel}`} className="btn-primary !h-auto min-h-11 !px-5 py-2.5 text-center">
                  <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  Chiamaci · {contact.phoneDisplay}
                </a>
                <a href={`mailto:${contact.email}`} className="btn-primary !h-auto min-h-11 !px-5 py-2.5 text-center">
                  <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  Scrivici · {contact.email}
                </a>
                <a
                  href={whatsappUrl(contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !h-auto min-h-11 !px-5 py-2.5 text-center"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  Apri su WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

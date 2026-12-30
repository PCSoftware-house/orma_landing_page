import { useState } from 'react'
import { Link } from 'react-router'
import { COMPANY_COLUMN } from '../../config/site'
import PrivacyPolicyModal from '../legal/PrivacyPolicyModal'
import Logo from '../ui/Logo'

export default function Footer({ site }) {
  const [privacyOpen, setPrivacyOpen] = useState(false)

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 sm:gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <Logo site={site} />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted">
              {site.tagline}
            </p>
          </div>

          {[...site.footer, COMPANY_COLUMN].map((column) => (
            <div key={column.title}>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-faint">
                {column.title}
              </p>
              <ul className="mt-2 sm:mt-4 sm:space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="tap text-[14px] text-muted transition hover:text-ink sm:text-[13px]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-9 flex flex-col gap-2 sm:mt-14 sm:gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-faint">
            {site.legal}
          </p>
          <div className="flex gap-6 sm:gap-4">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="tap text-left text-[13px] sm:text-[12px] text-muted transition hover:text-ink"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}
              className="tap text-left text-[13px] sm:text-[12px] text-muted transition hover:text-ink"
            >
              Preferenze Cookie
            </button>
          </div>
        </div>
      </div>
      <PrivacyPolicyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </footer>
  )
}

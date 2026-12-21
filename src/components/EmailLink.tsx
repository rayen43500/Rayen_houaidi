import { EMAIL } from '../config/site'
import { mailtoUrl, openEmail } from '../lib/email'

const EmailLink = ({ className }: { className?: string }) => (
  <a
    href={mailtoUrl()}
    onClick={(event) => {
      event.preventDefault()
      openEmail()
    }}
    className={className}
  >
    {EMAIL}
  </a>
)

export default EmailLink

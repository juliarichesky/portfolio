import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { site } from '@/constants'
import {
  DiscordIcon,
  EmailIcon,
  GitHubIcon,
  LinkedInIcon,
} from '@/components/icons'
import { Post, PostBody, PostDivider, SectionTitle } from '@/components/ui'
import { cn } from '@/utils'

type ChannelIcon = 'email' | 'github' | 'linkedin' | 'discord'

type Channel = {
  label: string
  href?: string
  display: string
  icon: ChannelIcon
}

const channelColumns: Channel[][] = [
  [
    {
      label: 'e-mail',
      href: `mailto:${site.email}`,
      display: site.email,
      icon: 'email',
    },
    {
      label: 'github',
      href: site.github,
      display: 'github.com/juliarichesky',
      icon: 'github',
    },
  ],
  [
    {
      label: 'linkedin',
      href: site.linkedin,
      display: 'linkedin.com/in/juliarichesky',
      icon: 'linkedin',
    },
    {
      label: 'discord',
      href: site.discordUrl,
      display: site.discord,
      icon: 'discord',
    },
  ],
]

const iconMap = {
  email: EmailIcon,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  discord: DiscordIcon,
} as const

type FormStatus = 'idle' | 'sending' | 'sent' | 'error'
type FieldName = 'name' | 'email' | 'subject' | 'message'
type FieldErrors = Partial<Record<FieldName, string>>

type FormValues = Record<FieldName, string>

const emptyForm: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {}

  if (!values.name.trim()) {
    errors.name = 'escreva um nome válido'
  }

  if (!values.email.trim()) {
    errors.email = 'escreva um e-mail'
  } else if (!isValidEmail(values.email.trim())) {
    errors.email = 'esse e-mail não parece válido'
  }

  if (!values.subject.trim()) {
    errors.subject = 'escreva um assunto'
  }

  if (!values.message.trim()) {
    errors.message = 'escreva uma mensagem'
  } else if (values.message.trim().length < 10) {
    errors.message = 'escreva uma mensagem maior'
  }

  return errors
}

function ContactChannel({ channel }: { channel: Channel }) {
  const Icon = iconMap[channel.icon]

  return (
    <li className="contact-links__item">
      <Icon className="contact-links__icon" />
      <span className="contact-links__label">{channel.label}:</span>{' '}
      <a
        href={channel.href}
        target={channel.href?.startsWith('mailto:') ? undefined : '_blank'}
        rel={channel.href?.startsWith('mailto:') ? undefined : 'noreferrer'}
        className="contact-links__value"
      >
        {channel.display}
      </a>
    </li>
  )
}

export function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [values, setValues] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (status !== 'sent') return

    setCooldown(5)

    const intervalId = window.setInterval(() => {
      setCooldown((current) => Math.max(0, current - 1))
    }, 1000)

    const timeoutId = window.setTimeout(() => {
      setStatus('idle')
      setCooldown(0)
    }, 5000)

    return () => {
      window.clearInterval(intervalId)
      window.clearTimeout(timeoutId)
    }
  }, [status])

  const updateField = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setStatus((current) => (current === 'error' ? 'idle' : current))

    if (touched[field] || errors[field]) {
      const nextValues = { ...values, [field]: value }
      const nextErrors = validate(nextValues)
      setErrors((current) => {
        const updated = { ...current }
        if (nextErrors[field]) updated[field] = nextErrors[field]
        else delete updated[field]
        return updated
      })
    }
  }

  const markTouched = (field: FieldName) => {
    setTouched((current) => ({ ...current, [field]: true }))
    const nextErrors = validate(values)
    if (nextErrors[field]) {
      setErrors((current) => ({ ...current, [field]: nextErrors[field] }))
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    })

    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      return
    }

    const form = event.currentTarget
    const data = new FormData(form)

    setStatus('sending')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: data,
      })

      if (!response.ok) throw new Error('send failed')

      const payload = (await response.json().catch(() => null)) as
        | { success?: string | boolean }
        | null

      if (payload && payload.success === false) {
        throw new Error('send failed')
      }

      setValues(emptyForm)
      setErrors({})
      setTouched({})
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = (field: FieldName) =>
    cn('contact-field__input', errors[field] && 'contact-field__input--error')

  return (
    <Post id="contato" title="contato" tags={['contact', 'hello', 'open']}>
      <PostBody className="about-prose contact-section">
        <p>
          aberta a conversas sobre <strong>projetos</strong>,{' '}
          <strong>colaborações</strong>, <strong>vagas</strong> ou só um oi.
          se você tem uma ideia e quer alguém pra construir a interface, me
          chama, respondo assim que puder.
        </p>

        <section aria-labelledby="contact-form-title">
          <SectionTitle
            icon={
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-3.5 shrink-0 text-fg"
                fill="currentColor"
              >
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z" />
              </svg>
            }
          >
            mande uma mensagem
          </SectionTitle>

          {status === 'sent' ? (
            <div
              className="rounded-md border border-border bg-surface/50 p-4"
              role="status"
            >
              <ul className="space-y-2 text-sm leading-[1.8] text-muted">
                <li>
                  <span className="text-faint">status:</span>{' '}
                  <span className="text-fg">mensagem enviada!</span>
                </li>
                <li>
                  obrigada por escrever. assim que eu ler, te respondo com
                  carinho.
                </li>
                <li className="text-faint">
                  o formulário volta em {cooldown}s
                </li>
              </ul>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <input type="hidden" name="_subject" value="nova mensagem · portfolio" />
              <input type="hidden" name="_template" value="table" />
              <input
                type="text"
                name="_honey"
                className="contact-form__honey"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="contact-form__row">
                <label className="contact-field">
                  <span className="contact-field__label">nome</span>
                  <input
                    type="text"
                    name="name"
                    value={values.name}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      updateField('name', event.target.value)
                    }
                    onBlur={() => markTouched('name')}
                    autoComplete="name"
                    placeholder="como posso te chamar?"
                    className={fieldClass('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <span id="contact-name-error" className="contact-field__error">
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="contact-field">
                  <span className="contact-field__label">e-mail</span>
                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      updateField('email', event.target.value)
                    }
                    onBlur={() => markTouched('email')}
                    autoComplete="email"
                    placeholder="seu@email.com"
                    className={fieldClass('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="contact-field__error">
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              <label className="contact-field">
                <span className="contact-field__label">assunto</span>
                <input
                  type="text"
                  name="subject"
                  value={values.subject}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    updateField('subject', event.target.value)
                  }
                  onBlur={() => markTouched('subject')}
                  placeholder="projeto, vaga, parceria..."
                  className={fieldClass('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                />
                {errors.subject && (
                  <span id="contact-subject-error" className="contact-field__error">
                    {errors.subject}
                  </span>
                )}
              </label>

              <label className="contact-field">
                <span className="contact-field__label">mensagem</span>
                <textarea
                  name="message"
                  value={values.message}
                  onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
                    updateField('message', event.target.value)
                  }
                  onBlur={() => markTouched('message')}
                  rows={5}
                  placeholder="conta um pouco sobre o que você tem em mente..."
                  className={cn(fieldClass('message'), 'contact-field__textarea')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <span id="contact-message-error" className="contact-field__error">
                    {errors.message}
                  </span>
                )}
              </label>

              {status === 'error' && (
                <p className="contact-form__error" role="alert">
                  não deu pra enviar agora. tenta de novo daqui a pouco ou me
                  chama direto:{' '}
                  <a href={`mailto:${site.email}`} className="prose-link">
                    {site.email}
                  </a>
                </p>
              )}

              {Object.keys(errors).length > 0 && status !== 'error' && (
                <p className="contact-form__error" role="alert">
                  confira os campos marcados.
                </p>
              )}

              <button
                type="submit"
                className="contact-form__submit"
                disabled={status === 'sending'}
              >
                <span>{status === 'sending' ? 'enviando...' : 'enviar mensagem'}</span>
                <span aria-hidden>{status === 'sending' ? '…' : '→'}</span>
              </button>
            </form>
          )}
        </section>

        <PostDivider />

        <section aria-labelledby="contact-channels-title">
          <SectionTitle
            icon={
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-3.5 shrink-0 text-fg"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
            }
          >
            outros caminhos
          </SectionTitle>

          <div className="contact-links-grid">
            {channelColumns.map((column, columnIndex) => (
              <ul key={columnIndex} className="contact-links">
                {column.map((channel) => (
                  <ContactChannel key={channel.label} channel={channel} />
                ))}
              </ul>
            ))}
          </div>
        </section>
      </PostBody>
    </Post>
  )
}

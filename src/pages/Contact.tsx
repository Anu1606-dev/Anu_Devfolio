import { useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Heart,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')


  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch(
        'https://formspree.io/f/xdezwrbj',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
          },
          body: formData,
        },
      )

      const result: {
        ok?: boolean
        error?: string
        errors?: Array<{ message?: string }>
      } | null = await response.json().catch(() => null)

      if (!response.ok || result?.ok === false) {
        const details = result?.errors
          ?.map((item) => item.message)
          .filter(Boolean)
          .join(' ')

        throw new Error(
          details || result?.error || 'Unable to send your message.',
        )
      }

      setStatus('success')
      form.reset()
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
      )
    }
  }

  return (
    <section className="container contact-page section-padding">
      <div className="contact-heading">
        <div className="projects-eyebrow mono-font">
          <Sparkles size={15} />
          HAVE SOMETHING IN MIND?
        </div>

        <h1 className="display-font projects-title">
          Let's <span className="text-gradient">Connect!</span>
          <span className="contact-heart">♡</span>
        </h1>

        <p className="projects-intro">
          Have a project idea, an opportunity, or just want to say hi?
          I'd love to hear from you. Let's make something meaningful together.
          ✨
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-visual" aria-hidden="true">
            <div className="contact-visual-glow" />
            <div className="contact-orbit contact-orbit-one" />
            <div className="contact-orbit contact-orbit-two" />

            <div className="contact-envelope">
              <Mail size={76} strokeWidth={1.2} />
              <span className="contact-envelope-heart">
                <Heart size={23} fill="currentColor" />
              </span>
            </div>

            <span className="contact-float contact-float-one">✦</span>
            <span className="contact-float contact-float-two">♡</span>
            <span className="contact-float contact-float-three">✿</span>
          </div>

          <div className="contact-note">
            <span className="mono-font">A LITTLE NOTE</span>
            <h2 className="display-font">
              I'd love to hear from you!
            </h2>
            <p>
              Whether it's collaboration, a job opportunity, or a friendly
              conversation — my inbox is always open.
            </p>
          </div>

          <div className="contact-links">
            <a href="mailto:sarkaranushka614@gmail.com">
              <span className="contact-link-icon"><Mail size={18} /></span>
              <span>
                <small>Email me</small>
                <strong>sarkaranushka614@gmail.com</strong>
              </span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://linkedin.com/in/anushka-sarkar-07b2502b9"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-link-icon">in</span>
              <span>
                <small>Connect professionally</small>
                <strong>LinkedIn profile</strong>
              </span>
              <ArrowUpRight size={17} />
            </a>

            <div className="contact-location">
              <MapPin size={17} />
              <span>Kolkata, India</span>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <div>
              <span className="mono-font">DROP A MESSAGE ✦</span>
              <h2 className="display-font">Say hello!</h2>
            </div>
            <div className="contact-form-sparkle">✧</div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <input
              type="text"
              name="_gotcha"
              className="contact-honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <input
              type="hidden"
              name="_subject"
              value="New portfolio contact message"
            />

            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="What should I call you?"
              autoComplete="name"
              minLength={2}
              maxLength={80}
              required
            />

            <label htmlFor="contact-email">Your email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              maxLength={254}
              required
            />

            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me a little about what's on your mind..."
              rows={5}
              minLength={10}
              maxLength={3000}
              required
            />

            <button
              type="submit"
              disabled={status === 'sending'}
              className="contact-submit"
            >
              {status === 'sending' ? (
                <>Sending... <span className="contact-spinner" /></>
              ) : (
                <>Send message <Send size={17} /></>
              )}
            </button>

            {status === 'success' && (
              <div className="contact-feedback contact-success" role="status">
                <span className="contact-success-flower" aria-hidden="true">🌻</span>
                <CheckCircle2 size={19} />
                <span>Your message has been sent. Thank you for reaching out! 💜</span>
              </div>
            )}

            {status === 'error' && (
              <div className="contact-feedback contact-error" role="alert">
                {errorMessage} Please try again or email me directly.
              </div>
            )}

            <p className="contact-privacy">
              <Heart size={13} /> Your message will only be used to respond
              to your enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

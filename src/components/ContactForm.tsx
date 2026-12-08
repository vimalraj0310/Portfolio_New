import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useForm, useWatch, type Control } from 'react-hook-form'
import { buttonClasses } from '@/components/ui/buttonStyles'
import { profile } from '@/data/profile'
import { cn } from '@/utils/cn'
import {
  ContactError,
  countLinks,
  getContactProvider,
  getCooldownRemaining,
  markSent,
  MAX_LINKS,
  MIN_FILL_TIME_MS,
  sendContactMessage,
} from '@/utils/contact'

interface ContactFormValues {
  name: string
  email: string
  enquiry: string
  message: string
  /** Honeypot — real visitors never see or fill this. */
  website: string
}

type Status = { type: 'idle' } | { type: 'success' | 'error' | 'info'; message: string }

const ENQUIRY_TYPES = ['Freelance project', 'Full-time opportunity', 'Collaboration', 'Something else']
const MESSAGE_MAX = 2000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const provider = getContactProvider()

const fieldClasses =
  'w-full rounded-xl border bg-night-2/80 px-4 py-3 text-[0.95rem] text-fg placeholder:text-muted/60 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4'

function fieldState(hasError: boolean): string {
  return hasError
    ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/15'
    : 'border-line-strong hover:border-primary/40 focus:border-primary focus:ring-primary/20'
}

function MessageCounter({ control }: { control: Control<ContactFormValues> }) {
  const message = useWatch({ control, name: 'message' }) ?? ''
  return (
    <span className={cn('font-mono text-xs', message.length > MESSAGE_MAX ? 'text-rose-300' : 'text-muted')} aria-hidden="true">
      {message.length}/{MESSAGE_MAX}
    </span>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-xs text-rose-300">
      <AlertCircle size={13} aria-hidden="true" />
      {message}
    </p>
  )
}

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    mode: 'onTouched',
    defaultValues: { name: '', email: '', enquiry: ENQUIRY_TYPES[0], message: '', website: '' },
  })
  const [status, setStatus] = useState<Status>({ type: 'idle' })
  const mountedAt = useRef(0)

  useEffect(() => {
    mountedAt.current = Date.now()
  }, [])

  const onSubmit = async (values: ContactFormValues) => {
    const now = Date.now()

    // Honeypot filled → silently accept and drop (bots get no signal).
    if (values.website.trim() !== '') {
      reset()
      setStatus({ type: 'success', message: 'Thank you — your message has been received.' })
      return
    }
    if (now - mountedAt.current < MIN_FILL_TIME_MS) {
      setStatus({ type: 'error', message: 'That was quick! Please take a moment to review your message, then send it again.' })
      return
    }
    const cooldown = getCooldownRemaining(now)
    if (cooldown > 0) {
      setStatus({
        type: 'error',
        message: `You've just sent a message. Please wait ${Math.ceil(cooldown / 1000)} seconds before sending another.`,
      })
      return
    }

    setStatus({ type: 'idle' })
    try {
      const result = await sendContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        enquiry: values.enquiry,
        message: values.message.trim(),
      })
      if (result.kind === 'sent') {
        markSent(now)
        reset()
        setStatus({ type: 'success', message: "Thank you — your message has been sent. I'll get back to you as soon as possible." })
      } else {
        setStatus({
          type: 'info',
          message: `Your email app should open with your message ready to send. If it doesn't, email me at ${profile.email}.`,
        })
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error instanceof ContactError
            ? error.message
            : `Something went wrong. Please try again or email me at ${profile.email}.`,
      })
    }
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      noValidate
      className="relative space-y-5"
      aria-describedby="contact-form-note"
    >
      {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-fg">
            Name <span className="text-secondary" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            aria-required="true"
            className={cn(fieldClasses, fieldState(Boolean(errors.name)))}
            {...register('name', {
              required: 'Please enter your name.',
              validate: (value) => value.trim().length >= 2 || 'Please enter at least 2 characters.',
              maxLength: { value: 80, message: 'Please keep your name under 80 characters.' },
            })}
          />
          <FieldError id="contact-name-error" message={errors.name?.message} />
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-fg">
            Email <span className="text-secondary" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            aria-required="true"
            className={cn(fieldClasses, fieldState(Boolean(errors.email)))}
            {...register('email', {
              required: 'Please enter your email address.',
              pattern: { value: EMAIL_PATTERN, message: 'Please enter a valid email address.' },
              maxLength: { value: 120, message: 'Please use a shorter email address.' },
            })}
          />
          <FieldError id="contact-email-error" message={errors.email?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="contact-enquiry" className="mb-2 block text-sm font-medium text-fg">
          What can I help with?
        </label>
        <select id="contact-enquiry" className={cn(fieldClasses, fieldState(false), 'appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10')} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394A3B8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }} {...register('enquiry')}>
          {ENQUIRY_TYPES.map((type) => (
            <option key={type} value={type} className="bg-night-2">
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="contact-message" className="block text-sm font-medium text-fg">
            Message <span className="text-secondary" aria-hidden="true">*</span>
          </label>
          <MessageCounter control={control} />
        </div>
        <textarea
          id="contact-message"
          rows={6}
          placeholder="Tell me about your project, timeline and goals…"
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          aria-required="true"
          className={cn(fieldClasses, fieldState(Boolean(errors.message)), 'min-h-36 resize-y')}
          {...register('message', {
            required: 'Please write a message.',
            validate: {
              length: (value) => value.trim().length >= 20 || 'Please write at least 20 characters so I understand your request.',
              links: (value) => countLinks(value) <= MAX_LINKS || `Please include no more than ${MAX_LINKS} links.`,
            },
            maxLength: { value: MESSAGE_MAX, message: `Please keep your message under ${MESSAGE_MAX} characters.` },
          })}
        />
        <FieldError id="contact-message-error" message={errors.message?.message} />
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={isSubmitting} className={buttonClasses('primary', 'lg', 'w-full sm:w-auto')}>
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              <Send size={17} aria-hidden="true" />
              Send message
            </>
          )}
        </button>
        <p id="contact-form-note" className="text-xs leading-relaxed text-muted sm:max-w-[16rem] sm:text-right">
          {provider === 'mailto'
            ? 'Sending opens your email app with the message ready to go.'
            : 'Your details are only used to reply to your enquiry.'}
        </p>
      </div>

      <div aria-live="polite" role="status" className="min-h-0">
        <AnimatePresence mode="wait">
          {status.type !== 'idle' ? (
            <m.div
              key={status.message}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className={cn(
                'flex items-start gap-3 rounded-xl border px-4 py-3 text-sm',
                status.type === 'success' && 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200',
                status.type === 'error' && 'border-rose-400/40 bg-rose-400/10 text-rose-200',
                status.type === 'info' && 'border-secondary/40 bg-secondary/10 text-cyan-100',
              )}
            >
              {status.type === 'success' ? <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> : null}
              {status.type === 'error' ? <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> : null}
              {status.type === 'info' ? <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> : null}
              <span>{status.message}</span>
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  )
}

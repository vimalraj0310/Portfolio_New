import { profile } from '@/data/profile'

export interface ContactPayload {
  name: string
  email: string
  enquiry: string
  message: string
}

export type ContactProvider = 'formspree' | 'emailjs' | 'mailto'

export type ContactResult = { kind: 'sent' } | { kind: 'mailto' }

const REQUEST_TIMEOUT_MS = 15000
const env = import.meta.env

export function getContactProvider(): ContactProvider {
  if (env.VITE_FORMSPREE_FORM_ID?.trim()) return 'formspree'
  if (env.VITE_EMAILJS_SERVICE_ID?.trim() && env.VITE_EMAILJS_TEMPLATE_ID?.trim() && env.VITE_EMAILJS_PUBLIC_KEY?.trim()) {
    return 'emailjs'
  }
  return 'mailto'
}

export class ContactError extends Error {}

async function postJson(url: string, body: unknown): Promise<Response> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    return await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ContactError('The request timed out. Please check your connection and try again.')
    }
    throw new ContactError('Network error — please check your connection and try again.')
  } finally {
    window.clearTimeout(timer)
  }
}

async function sendWithFormspree(payload: ContactPayload): Promise<void> {
  const formId = env.VITE_FORMSPREE_FORM_ID!.trim()
  const response = await postJson(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
    name: payload.name,
    email: payload.email,
    enquiry: payload.enquiry,
    message: payload.message,
    _subject: `Portfolio enquiry (${payload.enquiry}) from ${payload.name}`,
  })
  if (!response.ok) {
    let detail = ''
    try {
      const data = (await response.json()) as { errors?: { message?: string }[] }
      detail = data.errors?.map((item) => item.message).filter(Boolean).join(' ') ?? ''
    } catch {
      // Response body was not JSON — fall through to the generic message.
    }
    throw new ContactError(detail || 'The message could not be sent. Please try again or email me directly.')
  }
}

async function sendWithEmailJs(payload: ContactPayload): Promise<void> {
  const response = await postJson('https://api.emailjs.com/api/v1.0/email/send', {
    service_id: env.VITE_EMAILJS_SERVICE_ID!.trim(),
    template_id: env.VITE_EMAILJS_TEMPLATE_ID!.trim(),
    user_id: env.VITE_EMAILJS_PUBLIC_KEY!.trim(),
    template_params: {
      from_name: payload.name,
      from_email: payload.email,
      reply_to: payload.email,
      enquiry: payload.enquiry,
      message: payload.message,
    },
  })
  if (!response.ok) {
    throw new ContactError('The message could not be sent. Please try again or email me directly.')
  }
}

export function buildMailtoUrl(payload: ContactPayload): string {
  const subject = `Portfolio enquiry (${payload.enquiry}) from ${payload.name}`
  const body = `${payload.message}\n\n— ${payload.name}\n${payload.email}`
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export async function sendContactMessage(payload: ContactPayload): Promise<ContactResult> {
  const provider = getContactProvider()
  if (provider === 'formspree') {
    await sendWithFormspree(payload)
    return { kind: 'sent' }
  }
  if (provider === 'emailjs') {
    await sendWithEmailJs(payload)
    return { kind: 'sent' }
  }
  window.location.href = buildMailtoUrl(payload)
  return { kind: 'mailto' }
}

/* ───────────── Spam protection helpers ───────────── */

const COOLDOWN_KEY = 'portfolio:contact:last-sent'
export const COOLDOWN_MS = 60_000
/** Submissions faster than this after the form appears are almost certainly bots. */
export const MIN_FILL_TIME_MS = 2500
export const MAX_LINKS = 3

export function getCooldownRemaining(now: number): number {
  try {
    const last = Number(window.localStorage.getItem(COOLDOWN_KEY) ?? 0)
    return Math.max(0, last + COOLDOWN_MS - now)
  } catch {
    return 0
  }
}

export function markSent(now: number): void {
  try {
    window.localStorage.setItem(COOLDOWN_KEY, String(now))
  } catch {
    // Storage unavailable (private mode) — cooldown simply won't persist.
  }
}

export function countLinks(text: string): number {
  return (text.match(/https?:\/\/|www\./gi) ?? []).length
}

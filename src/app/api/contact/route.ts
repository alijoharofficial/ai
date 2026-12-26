import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

interface ContactPayload {
  name: string
  email: string
  company: string
  website?: string
  service: string
  budget?: string
  preferredContact: string
  phone?: string
  message?: string
  _hp?: string        // honeypot
  _t?: number         // submit timestamp (ms since page load)
}

function isSpam(payload: ContactPayload): boolean {
  if (payload._hp && payload._hp.length > 0) return true
  if (typeof payload._t === 'number' && payload._t < 2000) return true
  return false
}

export async function POST(req: NextRequest) {
  let body: ContactPayload
  try {
    body = await req.json() as ContactPayload
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  if (!body.name?.trim() || !body.email?.trim() || !body.company?.trim() || !body.service?.trim() || !body.preferredContact?.trim()) {
    return NextResponse.json({ error: 'missing_fields' }, { status: 422 })
  }

  if (isSpam(body)) {
    // silently accept so bots don't know they were blocked
    return NextResponse.json({ ok: true })
  }

  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const submission = {
    id,
    name: body.name.trim(),
    email: body.email.trim(),
    company: body.company.trim(),
    website: body.website?.trim() || '',
    service: body.service,
    budget: body.budget || '',
    preferredContact: body.preferredContact,
    phone: body.phone?.trim() || '',
    message: body.message?.trim() || '',
    status: 'new' as const,
    createdAt: new Date().toISOString(),
  }

  // Save to KV if available, otherwise log
  try {
    if (process.env.KV_REST_API_URL) {
      const { kv } = await import('@vercel/kv')
      await kv.set(`submission:${id}`, JSON.stringify(submission))
      const index: string[] = (await kv.get<string[]>('submission:index')) || []
      index.unshift(id)
      await kv.set('submission:index', JSON.stringify(index))
    }
  } catch (err) {
    console.error('KV save failed:', err)
  }

  // Send email via Resend if configured
  if (process.env.RESEND_API_KEY) {
    try {
      const { Resend } = await import('resend')
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: 'AJ Website <onboarding@resend.dev>',
        to: ['info@alijohar.work'],
        subject: `New enquiry from ${submission.name} (${submission.company})`,
        html: `
          <h2>New contact form submission</h2>
          <table cellpadding="6" style="border-collapse:collapse">
            <tr><td><strong>Name</strong></td><td>${submission.name}</td></tr>
            <tr><td><strong>Email</strong></td><td><a href="mailto:${submission.email}">${submission.email}</a></td></tr>
            <tr><td><strong>Company</strong></td><td>${submission.company}</td></tr>
            ${submission.website ? `<tr><td><strong>Website</strong></td><td>${submission.website}</td></tr>` : ''}
            <tr><td><strong>Service interest</strong></td><td>${submission.service}</td></tr>
            ${submission.budget ? `<tr><td><strong>Budget</strong></td><td>${submission.budget}</td></tr>` : ''}
            <tr><td><strong>Preferred contact</strong></td><td>${submission.preferredContact}${submission.phone ? ` — ${submission.phone}` : ''}</td></tr>
            ${submission.message ? `<tr><td><strong>Message</strong></td><td>${submission.message}</td></tr>` : ''}
          </table>
          <p style="color:#666;font-size:12px">Submitted: ${submission.createdAt}</p>
        `,
      })
    } catch (err) {
      console.error('Resend failed:', err)
    }
  }

  return NextResponse.json({ ok: true })
}

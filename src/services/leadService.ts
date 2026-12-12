export interface LeadPayload {
  name?: string
  email?: string
  phone?: string
  subject?: string
  message?: string
  role?: string
  cover?: string
  source?: string
  [key: string]: any
}

// Target recipient email (change here anytime)
export const RECIPIENT_EMAIL = 'info@realtychamber.com'

/**
 * Submits lead data to RECIPIENT_EMAIL via FormSubmit AJAX.
 * Configured with deliverability optimizations to prevent emails landing in Spam.
 */
export async function submitLead(payload: LeadPayload): Promise<{ success: boolean; message: string }> {
  try {
    const senderName = payload.name?.trim() || 'Website Visitor'
    const cleanSubject = payload.subject 
      ? `[Bhawana Enterprises] ${payload.subject}` 
      : `[Bhawana Enterprises] Lead from ${senderName}`

    const formattedData: Record<string, any> = {
      _subject: cleanSubject,
      _template: 'table',
      _captcha: 'false',
    }

    // Set reply-to so you can directly click "Reply" in your email app
    if (payload.email && payload.email.trim()) {
      formattedData._replyto = payload.email.trim()
      formattedData['Client Email'] = payload.email.trim()
    }

    if (payload.name && payload.name.trim()) {
      formattedData['Client Name'] = payload.name.trim()
    }

    if (payload.phone && payload.phone.trim()) {
      formattedData['Phone Number'] = payload.phone.trim()
    }

    if (payload.role && payload.role.trim()) {
      formattedData['Applied Role'] = payload.role.trim()
    }

    if (payload.source && payload.source.trim()) {
      formattedData['Form Source'] = payload.source.trim()
    }

    const messageContent = payload.message || payload.cover
    if (messageContent && messageContent.trim()) {
      formattedData['Message / Details'] = messageContent.trim()
    }

    // Extra dynamic fields
    const standardKeys = new Set(['name', 'email', 'phone', 'subject', 'message', 'role', 'cover', 'source'])
    Object.entries(payload).forEach(([key, val]) => {
      if (!standardKeys.has(key) && val !== undefined && val !== null && String(val).trim() !== '') {
        formattedData[key] = val
      }
    })

    formattedData['Submission Time'] = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })

    const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(formattedData),
    })

    const data = await response.json()
    return {
      success: data.success === 'true' || data.success === true,
      message: data.message || 'Inquiry submitted successfully.',
    }
  } catch (err) {
    console.error('Lead submission error:', err)
    return {
      success: false,
      message: 'Failed to submit inquiry.',
    }
  }
}

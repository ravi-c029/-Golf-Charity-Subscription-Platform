import { Resend } from 'resend'

// Only initialize if API key is present to avoid crashing on startup
const apiKey = process.env.RESEND_API_KEY
const resend = apiKey ? new Resend(apiKey) : null

const APP_NAME = 'GolfCharity'
const FROM_EMAIL = 'GolfCharity <notifications@golfcharity.com>'

// --- STYLES & LAYOUT ---
const emailStyle = {
  container: 'background-color: #000000; color: #ffffff; font-family: sans-serif; padding: 40px; border-radius: 20px;',
  header: 'margin-bottom: 40px;',
  logo: 'background-color: #7c3aed; color: #ffffff; padding: 12px; border-radius: 8px; font-weight: 900; display: inline-block;',
  h1: 'font-size: 32px; font-weight: 900; margin-bottom: 24px; letter-spacing: -1px;',
  p: 'font-size: 16px; color: #a1a1aa; line-height: 1.6; margin-bottom: 24px;',
  button: 'background-color: #7c3aed; color: #ffffff; padding: 16px 32px; border-radius: 99px; text-decoration: none; font-weight: 900; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; display: inline-block;',
  footer: 'margin-top: 60px; border-top: 1px solid #18181b; padding-top: 32px; font-size: 12px; color: #52525b;',
  accent: 'color: #7c3aed; font-weight: bold;',
  statBox: 'background-color: #09090b; padding: 24px; border-radius: 16px; border: 1px solid #18181b; margin-bottom: 24px;'
}

const wrapTemplate = (content: string) => `
<div style="${emailStyle.container}">
  <div style="${emailStyle.header}">
    <div style="${emailStyle.logo}">G</div>
    <span style="font-weight: 900; margin-left: 10px; text-transform: uppercase; letter-spacing: 2px;">GolfCharity</span>
  </div>
  ${content}
  <div style="${emailStyle.footer}">
    <p>© 2024 GolfCharity Subscription Platform. All Rights Reserved.</p>
    <p>A Digital Heroes Project. Playing for a purpose.</p>
  </div>
</div>
`

// --- EMAIL FUNCTIONS ---

export async function sendWelcomeEmail(to: string, name: string) {
  if (!resend) {
    console.warn('Resend API key missing. Skipping welcome email.')
    return
  }
  const html = wrapTemplate(`
    <h1 style="${emailStyle.h1}">Welcome to the Club, ${name}! 🏌️</h1>
    <p style="${emailStyle.p}">You've just joined a community that hits long and gives back even more.</p>
    <div style="${emailStyle.statBox}">
      <h3 style="color: #ffffff; margin-bottom: 12px;">Next Steps:</h3>
      <ul style="color: #a1a1aa; padding-left: 20px; line-height: 2;">
        <li>Select your preferred charity in settings</li>
        <li>Enter your last 5 Stableford scores</li>
        <li>Wait for the monthly draw (last day of every month)</li>
      </ul>
    </div>
    <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" style="${emailStyle.button}">Go to Dashboard</a>
  `)

  return resend!.emails.send({
    from: FROM_EMAIL,
    to,
    subject: `Welcome to ${APP_NAME}! 🏌️`,
    html
  })
}

export async function sendSubscriptionConfirmationEmail(to: string, name: string, plan: string) {
  if (!resend) {
    console.warn('Resend API key missing. Skipping subscription email.')
    return
  }
  const html = wrapTemplate(`
    <h1 style="${emailStyle.h1}">Subscription Confirmed! ✅</h1>
    <p style="${emailStyle.p}">Hi ${name}, your <span style="${emailStyle.accent}">${plan}</span> subscription is now active.</p>
    <div style="${emailStyle.statBox}">
      <p style="margin: 0;">25% of your subscription now goes directly to your selected charity every single month.</p>
    </div>
    <p style="${emailStyle.p}">You are now eligible for all upcoming draws and prize pools. Time to make those scores count.</p>
    <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/settings" style="${emailStyle.button}">Manage Subscription</a>
  `)

  return resend!.emails.send({
    from: FROM_EMAIL,
    to,
    subject: "Subscription confirmed — you're in!",
    html
  })
}

export async function sendWinnerNotificationEmail(to: string, name: string, prizeAmount: number, drawMonth: string, tier: string) {
  if (!resend) {
    console.warn('Resend API key missing. Skipping winner notification.')
    return
  }
  const html = wrapTemplate(`
    <h1 style="${emailStyle.h1}">🎉 YOU WON £${prizeAmount}!</h1>
    <p style="${emailStyle.p}">Congratulations ${name}, you've hit the mark in the <span style="${emailStyle.accent}">${drawMonth}</span> draw!</p>
    <div style="${emailStyle.statBox}">
      <p style="color: #ffffff; font-size: 18px; font-weight: bold; margin-bottom: 10px;">Result Summary:</p>
      <p style="color: #a1a1aa; margin: 4px 0;">Tier: <span style="color: #fbbf24; font-weight: bold;">${tier.replace('_', ' ').toUpperCase()}</span></p>
      <p style="color: #a1a1aa; margin: 4px 0;">Prize Amount: <span style="color: #10b981; font-weight: bold;">£${prizeAmount.toLocaleString()}</span></p>
    </div>
    <h3 style="color: #ffffff; margin-bottom: 16px;">How to claim:</h3>
    <p style="${emailStyle.p}">To receive your payout, please log in and upload a valid photo ID for verification.</p>
    <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/winnings" style="${emailStyle.button}">Claim Your Prize</a>
  `)

  return resend!.emails.send({
    from: FROM_EMAIL,
    to,
    subject: `🎉 You won £${prizeAmount} in the ${drawMonth} draw!`,
    html
  })
}

export async function sendVerificationResultEmail(to: string, name: string, approved: boolean, adminNotes?: string) {
  if (!resend) {
    console.warn('Resend API key missing. Skipping verification result email.')
    return
  }
  const subject = approved ? "Your win has been verified ✅" : "Verification update — Action Required"
  const html = wrapTemplate(`
    <h1 style="${emailStyle.h1}">${approved ? 'Verification Approved! 🎉' : 'Verification Update'}</h1>
    <p style="${emailStyle.p}">Hi ${name}, your prize claim has been reviewed by our team.</p>
    <div style="${emailStyle.statBox}">
      <p style="color: #ffffff; font-weight: bold; margin-bottom: 8px;">Status: ${approved ? 'APPROVED' : 'REJECTED'}</p>
      ${adminNotes ? `<p style="color: #ef4444; font-size: 14px; font-style: italic;">Notes: "${adminNotes}"</p>` : ''}
    </div>
    <p style="${emailStyle.p}">
      ${approved 
        ? 'Your payout is being processed and should reach your account within 3-5 business days.' 
        : 'Unfortunately, we could not verify your identity. Please see the notes above and try re-uploading your proof.'}
    </p>
    <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/winnings" style="${emailStyle.button}">View Claim</a>
  `)

  return resend!.emails.send({
    from: FROM_EMAIL,
    to,
    subject,
    html
  })
}

export async function sendDrawResultsEmail(to: string, name: string, matchCount: number, drawnNumbers: number[], userScores: number[]) {
  if (!resend) {
    console.warn('Resend API key missing. Skipping draw results email.')
    return
  }
  const hasMatch = matchCount >= 3
  const subject = hasMatch ? "You have a match! 🎯" : "This month's draw results"
  
  const html = wrapTemplate(`
    <h1 style="${emailStyle.h1}">Monthly Draw Results</h1>
    <p style="${emailStyle.p}">Hi ${name}, here are the official numbers for this month.</p>
    
    <div style="margin-bottom: 32px;">
      <p style="font-[10px]; font-weight: 900; text-transform: uppercase; letter-spacing: 2px; color: #52525b; margin-bottom: 12px;">The Winning Numbers:</p>
      <div style="display: flex; gap: 8px;">
        ${drawnNumbers.map(n => `
          <div style="width: 40px; height: 40px; background-color: #10b981; border-radius: 50%; color: #000; display: flex; align-items: center; justify-content: center; font-weight: 900; margin-right: 8px;">${n}</div>
        `).join('')}
      </div>
    </div>

    <div style="${emailStyle.statBox}">
      <p style="color: #ffffff; margin-bottom: 8px;">Your Performance:</p>
      <p style="color: #a1a1aa; margin: 4px 0;">Matches: <span style="color: ${hasMatch ? '#10b981' : '#ffffff'}; font-weight: 900;">${matchCount}</span></p>
      <p style="color: #a1a1aa; margin-top: 12px; font-size: 14px;">Your scores: ${userScores.join(', ')}</p>
    </div>

    ${hasMatch ? '<p style="color: #10b981; font-weight: bold; margin-bottom: 24px;">Congratulations! Check your dashboard for prize details.</p>' : ''}
    
    <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/draws" style="${emailStyle.button}">View Full History</a>
  `)

  return resend!.emails.send({
    from: FROM_EMAIL,
    to,
    subject,
    html
  })
}

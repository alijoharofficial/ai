/**
 * Booking form configuration.
 * Keep in sync with the actual Web3Forms account and Calendly event.
 */

export const CALENDLY_URL = 'https://calendly.com/alijohar36/30min'

export const CALENDLY_PAGE_SETTINGS = {
  backgroundColor:         '09090b',
  textColor:               'fafafa',
  primaryColor:            '2563eb',
  hideLandingPageDetails:  true,
  hideGdprBanner:          true,
}

export const HELP_OPTIONS = [
  {
    group: 'AI Marketing',
    options: [
      'Generate more qualified leads with AI',
      'Reduce cost per lead / acquisition',
      'Scale paid ads profitably (Google / Meta / TikTok)',
      'Set up analytics and attribution properly',
      'Improve conversion rates and funnel performance',
    ],
  },
  {
    group: 'AI Automation',
    options: [
      'Build GHL CRM and automation system',
      'Automate internal workflows and reporting',
      'Build a custom AppSheet app for my team',
      'Automate lead follow-up and nurturing',
    ],
  },
  {
    group: 'Full Package',
    options: [
      'AI Marketing + AI Automation combined strategy',
      '90-day AI roadmap for my business',
    ],
  },
] as const

export const BOOKING_BULLETS = [
  'Review your current marketing and identify your highest-ROI AI opportunities',
  'Show you exactly which automations would save you the most time and money',
  'Give you a clear 90-day AI roadmap you can act on immediately',
]

export const BOOKING_ASSURANCES = [
  { icon: '📅', text: '30-minute call' },
  { icon: '🚫', text: 'No sales pressure' },
  { icon: '💡', text: 'Actionable insights' },
  { icon: '🌍', text: 'Remote — anywhere' },
]

export interface CaseStudy {
  company: string
  country: string
  metric: string
  unit: string
  description: string
  pill: string
}

export const caseStudies: CaseStudy[] = [
  {
    company: 'Black Silk Studio',
    country: 'UK',
    metric: '500+',
    unit: 'Qualified Leads',
    description: 'Qualified leads in 30 days through multi-channel AI-optimized campaigns at record cost efficiency.',
    pill: 'CPL $1.23 · 30 Days',
  },
  {
    company: 'HARRY AI Platform',
    country: 'UAE',
    metric: '65',
    unit: 'Qualified Leads',
    description: 'Qualified leads in 2 days using hyper-targeted Meta Ads with AI audience layering and creative testing.',
    pill: 'CPL $2.10 · 2 Days',
  },
  {
    company: 'Pro Traders Fund',
    country: 'USA',
    metric: '3.2×',
    unit: 'ROAS',
    description: 'Return on $14,000 ad spend through performance-driven campaign architecture and AI optimization.',
    pill: '$14K Budget · ROAS 3.2×',
  },
  {
    company: 'TS Orbit',
    country: 'USA',
    metric: '108+',
    unit: 'Leads',
    description: 'Leads via unified Google, Meta, and TikTok campaigns with full attribution and real-time optimization.',
    pill: 'CPL $7.62 · Multi-Channel',
  },
  {
    company: 'Build-A-Bear',
    country: 'Denmark',
    metric: '2.5×',
    unit: 'Revenue Growth',
    description: 'Revenue increase with 28% conversion rate improvement through AI paid media and funnel redesign.',
    pill: '+28% CVR · 2.5× Revenue',
  },
  {
    company: 'Prime Amazon Services',
    country: 'UK',
    metric: '65',
    unit: 'Leads',
    description: 'Leads in 7 days through precision targeting and AI-backed acquisition with near-zero wasted spend.',
    pill: 'CPL ~$2.00 · 7 Days',
  },
]

// Hero stats (also exported for the Hero section)
export const heroStats = [
  { value: '10+',  label: 'Years Experience', source: 'Marketing & Automation' },
  { value: '20×',  label: 'ROAS',             source: 'Curl by M · Sweden' },
  { value: '$1.23',label: 'Cost per Lead',     source: 'Build-A-Bear · Sweden' },
  { value: '500+', label: 'Leads in 30 Days', source: 'The Joint · USA' },
]

// Before/after stats
export const beforeAfterStats = [
  { value: '10×',  label: 'Lead volume increase in 90 days' },
  { value: '−85%', label: 'Reduction in cost per lead' },
  { value: '15+',  label: 'Hours saved per week via automation' },
  { value: '2.5×', label: 'Avg revenue growth at 6 months' },
]

export interface AutomationCard {
  title: string
  description: string
  metric: string
}

export const automationCards: AutomationCard[] = [
  {
    title: 'GHL CRM Full Automation Build',
    description: 'End-to-end GHL pipeline with automated lead intake, AI follow-up via SMS, email and WhatsApp, appointment booking and no-show recovery.',
    metric: '40% show-up rate · 90% follow-up fully automated',
  },
  {
    title: 'AppSheet Employee Reporting App',
    description: 'Custom no-code mobile app for a field operations team covering daily check-ins, photo uploads, job completion, and manager dashboards.',
    metric: '15+ hrs/week eliminated · Zero data entry errors',
  },
  {
    title: 'AI Lead Qualification Chatbot',
    description: 'AI chatbot inside GHL that qualifies inbound leads 24/7 and scores by intent, routes hot leads to sales, and cold leads to nurture sequences.',
    metric: '3× lead-to-meeting rate · Response: instant vs 4+ hrs',
  },
  {
    title: 'Invoice & Document Processing',
    description: 'Zapier + AI workflow that extracts data from invoices, categorizes them, updates Google Sheets, and triggers follow-up or approval emails automatically.',
    metric: '8 hrs/week saved · 99.8% accuracy · Zero manual input',
  },
  {
    title: 'Reputation & Review Automation',
    description: 'Post-service GHL triggers send automated review requests via SMS. Negative feedback is privately captured and routed to management.',
    metric: '220% Google reviews in 60 days · 4.8 maintained',
  },
  {
    title: 'Unified KPI Dashboard',
    description: 'Connected GA4, Meta Ads, Google Ads, and CRM into one automated Looker Studio dashboard refreshed hourly.',
    metric: 'Full cross-channel visibility · Issues caught in 1 hour',
  },
]

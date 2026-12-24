export interface ServiceFeature { icon: string; title: string; description: string }
export interface ServiceResult  { value: string; label: string }
export interface Service {
  icon: string
  title: string
  subtitle: string
  description: string
  features: ServiceFeature[]
  results: ServiceResult[]
}

export const services: Service[] = [
  {
    icon: '🎯',
    title: 'AI Paid Media',
    subtitle: 'Google, Meta, TikTok',
    description: 'Campaigns on Google, Meta, TikTok and LinkedIn managed by AI with smart bidding, dynamic audiences, and automated creative testing running 24/7 to maximize ROAS at minimum spend.',
    features: [
      { icon: '🎯', title: 'Smart Audience Targeting',    description: 'AI-layered intent signals, lookalike expansion, and behavioral exclusions' },
      { icon: '⚡', title: 'Automated A/B Testing',       description: '100+ creative variants tested simultaneously with AI-driven winners' },
      { icon: '💰', title: 'Dynamic Budget Allocation',   description: 'Real-time reallocation from underperformers to top-ROAS campaigns' },
      { icon: '📈', title: 'Performance Reporting',       description: 'Weekly Looker Studio dashboards with clear numbers and no jargon' },
    ],
    results: [
      { value: '20×',   label: 'ROAS' },
      { value: '$1.23', label: 'Cost per Lead' },
      { value: '500+',  label: 'Leads/30 days' },
    ],
  },
  {
    icon: '📊',
    title: 'Analytics & Attribution',
    subtitle: 'GA4, Looker Studio',
    description: 'Full-funnel visibility from first click to closed deal. GA4 implementation, Tag Manager, Looker Studio dashboards, and attribution models so every marketing dollar is tracked.',
    features: [
      { icon: '📍', title: 'GA4 Full Implementation',     description: 'Events, conversions, audiences, and ecommerce tracking configured correctly' },
      { icon: '🏷️', title: 'Tag Manager Setup',          description: 'Pixel management, server-side tagging, and consent compliance' },
      { icon: '📊', title: 'Looker Studio Dashboards',    description: 'Live automated reporting boards refreshed in real time' },
      { icon: '🔗', title: 'Multi-Touch Attribution',     description: 'Understand which channels actually drive revenue, not just clicks' },
    ],
    results: [
      { value: '100%', label: 'Data Accuracy' },
      { value: 'Zero', label: 'Dark-funnel Gaps' },
      { value: '24/7', label: 'Live Reporting' },
    ],
  },
  {
    icon: '🔄',
    title: 'Funnel & CRO',
    subtitle: 'Conversion optimization',
    description: 'AI-powered conversion rate optimization across your entire funnel. From landing page copy to checkout flow, every touchpoint tested and improved to turn more visitors into paying customers.',
    features: [
      { icon: '🔍', title: 'Funnel Audit',                description: 'Full mapping of leaks, drop-offs, and missed conversion opportunities' },
      { icon: '🧪', title: 'A/B & Multivariate Tests',   description: 'Systematic testing of headlines, CTAs, layouts, and offers' },
      { icon: '🤖', title: 'AI Heatmap Analysis',        description: 'Behavioral data reveals exactly where prospects lose interest' },
      { icon: '📋', title: 'Landing Page Rebuilds',      description: 'High-converting pages built from data, not guesswork' },
    ],
    results: [
      { value: '+28%', label: 'CVR Improvement' },
      { value: '2.5×', label: 'Revenue Growth' },
      { value: '−40%', label: 'Bounce Rate' },
    ],
  },
  {
    icon: '🤖',
    title: 'GHL Automation',
    subtitle: 'Go High Level CRM',
    description: 'Complete Go High Level CRM implementation with automated pipelines, AI-powered follow-up sequences across SMS, email, and WhatsApp, and zero-touch appointment booking flows.',
    features: [
      { icon: '🏗️', title: 'Full GHL Build',             description: 'Pipeline setup, sub-accounts, and integrations from scratch' },
      { icon: '💬', title: 'AI Follow-up Sequences',     description: 'SMS, email, and WhatsApp automations that convert while you sleep' },
      { icon: '📅', title: 'Appointment Automation',     description: 'Booking, reminders, no-show recovery, and rescheduling — all automatic' },
      { icon: '📊', title: 'Pipeline Reporting',         description: 'Real-time visibility into every lead and deal stage' },
    ],
    results: [
      { value: '+40%',  label: 'Show-up Rate' },
      { value: '90%',   label: 'Follow-up Automated' },
      { value: '1,000+',label: 'Locations Built' },
    ],
  },
  {
    icon: '⚙️',
    title: 'Business Automation',
    subtitle: 'Zapier, AppSheet',
    description: 'Custom no-code and low-code automation systems that eliminate repetitive manual work across operations, finance, HR, and reporting — built for SMEs without enterprise IT budgets.',
    features: [
      { icon: '📱', title: 'AppSheet Apps',              description: 'Custom mobile apps for field teams, inventory, inspections, and more' },
      { icon: '⚡', title: 'Zapier & Make Workflows',    description: 'Automated data flows between all your tools with zero manual steps' },
      { icon: '📄', title: 'Document Processing',        description: 'AI-powered invoice, form, and document extraction into your systems' },
      { icon: '📋', title: 'Reporting Automation',       description: 'Automated KPI dashboards and scheduled reports across any data source' },
    ],
    results: [
      { value: '15+',   label: 'hrs/week saved' },
      { value: '99.8%', label: 'Data Accuracy' },
      { value: '8 hrs', label: 'Invoice Processing Saved' },
    ],
  },
  {
    icon: '🧠',
    title: 'AI Strategy',
    subtitle: '90-day roadmap',
    description: 'A structured 90-day AI transformation roadmap built specifically for your business — identifying the highest-impact AI opportunities, sequencing implementation, and training your team.',
    features: [
      { icon: '🔎', title: 'AI Opportunity Audit',       description: 'Identify where AI delivers the fastest and highest ROI for your business' },
      { icon: '🗺️', title: '90-Day Implementation Plan', description: 'Prioritized roadmap with clear milestones, owners, and expected outcomes' },
      { icon: '👥', title: 'Team Training',              description: 'Your team trained to operate and improve the AI systems independently' },
      { icon: '📈', title: 'ROI Measurement',            description: 'Clear KPIs and reporting framework to measure every AI investment' },
    ],
    results: [
      { value: '10×',  label: 'Lead Volume (90 days)' },
      { value: '−85%', label: 'Cost per Lead' },
      { value: '100%', label: 'Team Handover' },
    ],
  },
]

export const marqueeItems = [
  'Google Ads', 'Meta Ads', 'AI Automation', 'GHL · Go High Level',
  'Lead Generation', 'GA4 & Attribution', 'Workflow Automation',
  'CRM Systems', 'AppSheet Apps', 'Zapier & Make',
  'Funnel Optimization', 'AI Strategy', 'SME Growth',
]

export const processSteps = [
  {
    number: '01',
    title: 'Business & AI Audit',
    description: 'Deep review of your marketing, tech stack, and processes to find the highest-impact AI opportunities.',
  },
  {
    number: '02',
    title: 'Strategy & Architecture',
    description: 'Custom AI marketing and automation blueprint aligned to your revenue goals and team capacity.',
  },
  {
    number: '03',
    title: 'Build & Deploy',
    description: 'Campaigns, CRM automations, and workflows built and launched, fully configured and integrated.',
  },
  {
    number: '04',
    title: 'Optimize & Scale',
    description: 'AI continuously tests and reallocates. Clear weekly reports showing revenue impact, not vanity metrics.',
  },
  {
    number: '05',
    title: 'Transfer & Compound',
    description: 'Your team is trained, systems documented, and you own the machine for long-term compounding growth.',
  },
  {
    number: '06',
    title: 'Measure & Report',
    description: 'Monthly performance reviews with clear ROI reporting so every decision is backed by data, not guesswork.',
  },
]

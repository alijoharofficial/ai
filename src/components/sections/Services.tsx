'use client'

import { useState } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'

const TABS = [
  { id: 1, label: 'AI Paid Media' },
  { id: 2, label: 'Analytics' },
  { id: 3, label: 'Funnel & CRO' },
  { id: 4, label: 'GHL Automation' },
  { id: 5, label: 'Business Automation' },
  { id: 6, label: 'AI Strategy' },
]

const PANELS = [
  {
    h3: 'AI-Powered Paid Media Management',
    p: 'Campaigns on Google, Meta, TikTok and LinkedIn managed by AI with smart bidding, dynamic audiences, and automated creative optimisation.',
    features: [
      { name: 'Smart Audience Targeting',    desc: 'AI-layered intent signals, lookalike expansion, and behavioral exclusions' },
      { name: 'Automated A/B Testing',       desc: '100+ creative variants tested simultaneously with AI-driven winners' },
      { name: 'Dynamic Budget Allocation',   desc: 'Real-time reallocation from underperformers to top-ROAS campaigns' },
      { name: 'Performance Reporting',       desc: 'Weekly Looker Studio dashboards with clear numbers and no jargon' },
    ],
    statVal: '20×',
    statLabel: 'ROAS',
  },
  {
    h3: 'Analytics, Tracking & Attribution',
    p: 'Full-funnel visibility from first click to closed deal. GA4 implementation, Tag Manager, Looker Studio dashboards, and attribution modelling.',
    features: [
      { name: 'GA4 Full Implementation',   desc: 'Events, conversions, audiences, and ecommerce tracking configured correctly' },
      { name: 'Tag Manager Setup',         desc: 'Pixel management, server-side tagging, and consent compliance' },
      { name: 'Looker Studio Dashboards',  desc: 'Live automated reporting boards refreshed in real time' },
      { name: 'Multi-Touch Attribution',   desc: 'Understand which channels actually drive revenue, not just clicks' },
    ],
    statVal: '100%',
    statLabel: 'Data Accuracy',
  },
  {
    h3: 'Funnel Design & Conversion Rate Optimization',
    p: 'Most SME funnels lose 70–90% of traffic before conversion. I audit your entire customer journey and implement CRO that turns visitors into buyers.',
    features: [
      { name: 'Full Funnel Audit',          desc: 'Complete mapping of every customer touchpoint and conversion barrier' },
      { name: 'Landing Page Optimization',  desc: 'Copy, layout, and CTA testing guided by heatmap and session data' },
      { name: 'Retargeting Systems',        desc: 'Multi-stage sequences across Meta, Google, and email' },
      { name: 'Email Automation Flows',     desc: 'Klaviyo and Mailchimp flows with AI-personalized content and timing' },
    ],
    statVal: '+28%',
    statLabel: 'CVR Improvement',
  },
  {
    h3: 'Go High Level (GHL) CRM & Marketing Automation',
    p: 'I build your entire sales and marketing pipeline inside GHL that takes a lead from first contact to closed deal, fully automated.',
    features: [
      { name: 'GHL Full Build & Setup',       desc: 'Pipelines, sub-accounts, custom fields, user roles and permissions' },
      { name: 'AI Follow-Up Sequences',       desc: 'Automated SMS, email, and WhatsApp triggered by lead behavior' },
      { name: 'Booking & Appointment AI',     desc: 'Auto-booking funnels with confirmations, reminders, and no-show recovery' },
      { name: 'Reputation Management',        desc: 'Automated Google review requests triggered post-service completion' },
    ],
    statVal: '90%',
    statLabel: 'Automated',
  },
  {
    h3: 'Business Process Automation',
    p: 'I map your internal processes and automate them using Zapier, AppSheet, and AI to save hours every week and eliminate human error.',
    features: [
      { name: 'Custom AppSheet Apps',     desc: 'No-code mobile apps for employee reporting, inventory, and field operations' },
      { name: 'Zapier Workflow Builds',   desc: 'Connect your tools including CRM, sheets, email, and Slack into one automated flow' },
      { name: 'AI Document Processing',  desc: 'Auto-extract, classify, and route data from invoices, forms, and reports' },
      { name: 'Smart Alert Systems',     desc: 'AI-triggered notifications when KPIs deviate so you can catch issues before they escalate' },
    ],
    statVal: '15+',
    statLabel: 'Hrs Saved/Week',
  },
  {
    h3: 'AI Growth Strategy Consulting',
    p: 'I run a deep audit, identify your biggest growth opportunities, and deliver a 90-day AI marketing and automation roadmap with clear KPIs at every milestone.',
    features: [
      { name: 'AI Readiness Audit',  desc: 'Assess your current stack, data quality, and team readiness for AI adoption' },
      { name: '90-Day Roadmap',      desc: 'Prioritized action plan starting with quick wins and building into compounding systems' },
      { name: 'Team Training',       desc: 'Upskill your marketing and ops team on AI tools they will actually use' },
      { name: 'KPI Framework',       desc: 'Define, track, and report metrics tied directly to business revenue' },
    ],
    statVal: '90-Day',
    statLabel: 'Roadmap',
  },
]

export default function Services() {
  const [active, setActive] = useState(0)
  const panel = PANELS[active]

  return (
    <section id="services" className="py-24 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="What I Do"
          h2="AI Marketing &amp; Automation Services"
        />

        <div className="flex flex-wrap gap-2 mb-8">
          {TABS.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                active === i
                  ? 'bg-[var(--tab-active-bg)] border border-[var(--accent)] text-[var(--accent)]'
                  : 'bg-[var(--bg3)] border border-[var(--border)] text-[var(--t2)] hover:text-[var(--text)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 bg-[var(--bg3)] border border-[var(--border)] rounded-2xl p-8">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-[var(--text)] mb-3">{panel.h3}</h3>
            <p className="text-[var(--t2)] mb-6">{panel.p}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {panel.features.map(f => (
                <div key={f.name} className="flex gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-[var(--accent)]/15 flex items-center justify-center flex-shrink-0">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--text)]">{f.name}</div>
                    <div className="text-xs text-[var(--muted)]">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center border-l border-[var(--border)] pl-8">
            <div className="text-5xl font-bold text-[var(--accent)]">{panel.statVal}</div>
            <div className="text-sm font-semibold text-[var(--text)] mt-1">{panel.statLabel}</div>
            <a
              href="#booking"
              className="mt-6 px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-h)] text-white text-sm font-medium transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

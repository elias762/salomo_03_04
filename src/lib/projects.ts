export interface Project {
  category: string;
  title: string;
  tagline: string;
  problem: string[];
  solution: string[];
  features: string[];
  value: string[];
}

export const projects: Project[] = [
  {
    category: 'Real Estate & Property Development',
    title: 'Property Scoring & Scraping',
    tagline: 'Finding the right land or villa before anyone else does — automatically.',
    problem: [
      'Manually browsing multiple listing websites every day',
      'Good deals move fast and are easy to miss',
      'No systematic way to compare opportunities',
      'No alerts when matching properties appear',
    ],
    solution: [
      'Automated monitoring of property listing websites across Bali and beyond',
      'Each listing scored against our investment criteria — location, price per are, zoning, yield potential',
      'Clean dashboard to surface top opportunities',
      'Instant alerts for high-scoring properties',
      'Automated first contact with sellers',
    ],
    features: [
      'Automated daily scraping of multiple listing sites',
      'Scoring engine based on our investment criteria',
      'Dashboard with map view, filters, and comparison',
      'Alert system via email or WhatsApp for top matches',
      'One-click automated outreach to sellers or agents',
    ],
    value: ['Faster deal sourcing', 'No missed opportunities', 'Systematic decision making', 'Competitive edge'],
  },
  {
    category: 'Real Estate & Property Development',
    title: 'Investor Overview Platform',
    tagline: 'Giving investors a clear, real-time view of how their money is performing.',
    problem: [
      'Investors receive updates manually — spreadsheets, PDFs, or messages on request',
      'Time-consuming to produce and inconsistent in quality',
      'Does not build the confidence serious investors expect',
      'Harder to retain existing investors and attract new ones without a clear performance view',
    ],
    solution: [
      'Private online platform where each investor sees a live view of their property performance',
      'Data pulled automatically from accounting and booking tools',
      'Automated P&L reports, occupancy charts, revenue forecasts, and scenario models',
      'Monthly management report published without manual work',
    ],
    features: [
      'Live dashboard: revenue, expenses, net profit per villa',
      'Occupancy and booking trend charts',
      'Forecast and scenario modelling (optimistic / base / conservative)',
      'Automated monthly management report, published without manual work',
      'Document storage: contracts, invoices, permits',
    ],
    value: ['Investor confidence and retention', 'Less admin time', 'Professional positioning', 'Easier fundraising'],
  },
  {
    category: 'Real Estate & Property Development',
    title: 'Cold Outreach Tool',
    tagline: 'Reaching the right people with the right message — at scale.',
    problem: [
      'Investor and management portfolio growth requires systematic outreach',
      'Currently happens ad hoc — a message here, a connection there',
      'No pipeline, no tracking, no follow-up system',
      'Potential relationships fall through the cracks',
    ],
    solution: [
      'Lightweight CRM-style tool for outreach to potential investors and villa owners',
      'Build targeted contact lists and send personalised messages',
      'Track responses and follow up at the right moment',
      'AI-suggested message drafts and approach analytics',
    ],
    features: [
      'Contact list management with tags and segments',
      'Personalised outreach templates for investors and management prospects',
      'Sequence automation: follow-up if no reply after X days',
      'Response tracking and pipeline status',
      'Performance analytics: open rates, reply rates, conversions',
    ],
    value: ['Systematic pipeline growth', 'Consistent follow-up', 'Scalable without more headcount'],
  },
  {
    category: 'Real Estate & Property Development',
    title: 'Custom Offer Generator',
    tagline: 'Turning a property visit into a polished proposal in minutes.',
    problem: [
      'Proposals for villa owners and investors are assembled manually',
      'Takes hours and results in inconsistent documents',
      'Slow or generic proposals lose deals',
    ],
    solution: [
      'Tool that generates branded, professional proposals from a template in minutes',
      'Input property details, client name, and financial projections',
      'Produces a polished PDF ready to send',
      'Fully customisable per client, consistent in design',
    ],
    features: [
      'Branded template with dynamic fields',
      'Property details, photos, and financial projections input',
      'Instant PDF generation',
      'Client-specific customisation (name, terms, focus areas)',
      'Proposal tracking: sent, viewed, signed',
    ],
    value: ['Faster deal conversion', 'Professional impression', 'Hours saved per proposal'],
  },
  {
    category: 'Real Estate & Property Development',
    title: 'Construction Tracker',
    tagline: 'Full transparency on every build — for us, our team, and our investors.',
    problem: [
      'Hard to track progress, delays, and spending across multiple construction sites',
      'Updates happen over WhatsApp and are quickly lost',
      'Investors and owners ask for progress reports that require manual assembly',
    ],
    solution: [
      'Site team logs daily or weekly updates — photos, milestones, issues — from their phone',
      'Owners and investors receive automatic digests',
      'Progress against timeline and budget always visible in one place',
    ],
    features: [
      'Milestone and task tracking per construction project',
      'Photo upload with date and location stamp from the site team',
      'Issue logging and escalation to the right person',
      'Budget vs actual spend tracking',
      'Automated weekly summary sent to owners and investors',
    ],
    value: ['Investor confidence during builds', 'Faster issue resolution', 'Clear accountability', 'Less manual reporting'],
  },
  {
    category: 'Villa Operations',
    title: 'Direct Booking System',
    tagline: 'Keeping 15% commission in our pocket — and giving guests a better experience.',
    problem: [
      'Airbnb charges ~15% on every booking — $45/night on a $300 villa',
      'Over a full year, this is a very significant cost',
      'No direct relationship with guests — Airbnb owns the data',
    ],
    solution: [
      'Custom booking system for mid and long-term villa rentals',
      'Guests book directly on our site with a smooth, professional experience and secure payment',
      'Incentivise direct bookings with small discounts or added perks',
      'Connect with other Bali villa operators to share costs and distribution',
    ],
    features: [
      'Clean, mobile-friendly booking interface for our villas',
      'Secure payment processing (card, bank transfer)',
      'Automated booking confirmation, check-in instructions, reminders',
      'Guest portal for managing their stay',
      'Easy migration pathway for existing Airbnb guests',
      'Potential: shared platform with other Bali operators to reduce cost per villa',
    ],
    value: ['15% cost saving on every direct booking', 'Guest data ownership', 'Stronger guest relationships', 'Long-term platform independence'],
  },
  {
    category: 'Villa Operations',
    title: 'Guest Room Management',
    tagline: 'Every guest need handled instantly, every request tracked, nothing lost.',
    problem: [
      'Guests have no structured way to make requests during their stay',
      'They call, WhatsApp, or flag down staff — creating confusion and delays',
      'Requests get forgotten; staff have no single view across the property',
      'Small service failures lead to bad reviews',
    ],
    solution: [
      'Each room gets a QR code and unique link to a branded guest interface',
      'Guests can request housekeeping, minibar refills, report issues, or leave private feedback',
      'Staff see all requests in a simple dashboard and mark them done',
      'Private feedback collected before it becomes a public review',
    ],
    features: [
      'QR code per room → custom-branded guest interface',
      'Onboarding flow: property guide, local recommendations, house rules',
      'Guest actions: housekeeping, refill, feedback, alarm/issue report',
      'Staff dashboard: live feed of all requests, one-tap to mark complete',
      'Private feedback collection to catch problems before they reach Google',
      'WhatsApp integration for staff notifications',
    ],
    value: ['Higher guest satisfaction', 'Fewer bad reviews', 'Staff efficiency', 'Professional differentiation'],
  },
  {
    category: 'Villa Operations',
    title: 'Client Communications',
    tagline: 'Faster, friendlier, more consistent guest messaging — without more effort.',
    problem: [
      'Responding to guest enquiries on Airbnb and direct bookings is time-consuming and inconsistent',
      'Response speed directly affects Airbnb search ranking',
      'Guests ask the same questions repeatedly',
      'No standard for tone or content',
    ],
    solution: [
      'Smart templates and automation for common guest interactions',
      'Automated sending: confirmations, pre-arrival info, check-in, check-out, review requests',
      'AI assistant drafts personalised responses to unusual questions',
      'Unified inbox for Airbnb messages and direct bookings',
    ],
    features: [
      'Template library for every stage of the guest journey',
      'Automated sending: confirmation, pre-arrival, check-out, review request',
      'AI-assisted drafting for custom questions',
      'Unified inbox: Airbnb messages and direct bookings in one place',
      'Response time tracking and reminders',
    ],
    value: ['Higher Airbnb search ranking', 'Consistent guest experience', 'Hours saved per week'],
  },
  {
    category: 'Community Product',
    title: 'Bali Local Recommendations',
    tagline: 'A curated guide to Bali, built by people who actually live there.',
    problem: [
      'Google Maps is overwhelming for tourists, expats, and digital nomads arriving in Bali',
      'Hundreds of options, outdated reviews, no way to know what is truly good right now',
      'Best spots discovered through word of mouth — scattered across group chats and Instagram stories',
    ],
    solution: [
      'Platform where trusted locals save and contextually rate places',
      'Not just stars — context: best for a date, ideal for remote work, best value, good for groups',
      'Always-current guide that cuts through the noise',
      'Locals build the content; visitors benefit from genuine, relevant recommendations',
    ],
    features: [
      'Place discovery with contextual filters (date night, work, friends, value)',
      'Trusted contributor system: locals and long-term residents rate and save',
      'Categories: restaurants, cafes, coworking, gyms, bars, experiences',
      'Recency signals: recently added and recently confirmed places ranked higher',
      'Personal save lists and sharing',
      'Minimal design — fast, mobile-first',
    ],
    value: ['Large potential user base (tourists + expats)', 'Community-driven content that improves over time', 'Monetisation via featured listings or partnerships'],
  },
];

export type PriorityLevel = 'p1' | 'p2' | 'p3' | 'p4';

export const prioConfig: Record<PriorityLevel, { label: string; color: string; bgClass: string; borderClass: string; dotClass: string; groupClass: string }> = {
  p1: { label: 'Build first', color: 'text-prio-green', bgClass: 'bg-prio-green/10', borderClass: 'border-prio-green/25', dotClass: 'bg-prio-green', groupClass: 'text-prio-green' },
  p2: { label: 'Build soon', color: 'text-prio-yellow', bgClass: 'bg-prio-yellow/10', borderClass: 'border-prio-yellow/25', dotClass: 'bg-prio-yellow', groupClass: 'text-prio-yellow' },
  p3: { label: 'Nice to have', color: 'text-accent', bgClass: 'bg-accent/10', borderClass: 'border-accent/25', dotClass: 'bg-accent', groupClass: 'text-accent' },
  p4: { label: 'Not now', color: 'text-prio-red', bgClass: 'bg-prio-red/10', borderClass: 'border-prio-red/25', dotClass: 'bg-prio-red', groupClass: 'text-prio-red' },
};

export const sidebarSections = [
  { label: 'Real Estate & Property Development', indices: [0, 1, 2, 3, 4] },
  { label: 'Villa Operations', indices: [5, 6, 7] },
  { label: 'Community', indices: [8] },
];

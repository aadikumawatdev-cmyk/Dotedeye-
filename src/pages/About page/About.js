import { createElement as h, useState } from 'react'
import aboutHeroBg from '../../assets/about-hero-bg.jpg'
import AboutCompany from '../../components/AboutCompany.js'
import ServicesSection from '../../components/ServicesSection.js'
import ProjectCta from '../../components/ProjectCta.js'
import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  usePageSeo,
} from '../../utils/seo.js'
import './About.css'

const ABOUT_DESCRIPTION =
  'Learn about Dotedeye Web Technology Pvt Ltd — our mission, digital strategy, and web technology solutions focused on SEO, marketing, and business growth.'

const ABOUT_BREADCRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
]

const ABOUT_FAQS = [
  {
    id: 'services-offered',
    number: '01',
    question: 'What web development and SEO services does Dotedeye provide?',
    answer:
      'Dotedeye Web Technology Pvt Ltd delivers custom responsive web development, technical and on-page SEO, UI/UX brand design, and growth-focused digital marketing. Every solution is engineered with clean semantic code, structured data, and conversion-ready layouts tailored to your business goals.',
  },
  {
    id: 'project-kickoff',
    number: '02',
    question: 'How do you start a new website or digital growth project?',
    answer:
      'We begin with a focused discovery call to review your brand, target audience, competitors, and search visibility goals. From there, we share a clear sitemap, SEO content strategy, timeline, and milestone plan before moving into design and development.',
  },
  {
    id: 'client-inputs',
    number: '03',
    question: 'What should we prepare before kicking off a project?',
    answer:
      'Sharing your brand guidelines or logo, primary services, target locations, and any reference websites you like helps us move faster. If you do not yet have finalized copy or keyword lists, our team can guide your content structure and SEO messaging from scratch.',
  },
  {
    id: 'project-timeline',
    number: '04',
    question: 'How long does it take to design and launch an SEO-ready website?',
    answer:
      'A focused business or portfolio website typically launches within 3 to 5 weeks, depending on page count, custom UI animations, and content readiness. Larger multi-page platforms with advanced integrations follow a phased schedule shared upfront so you always know what comes next.',
  },
  {
    id: 'core-web-vitals',
    number: '05',
    question: 'Are your websites built for Core Web Vitals and search rankings?',
    answer:
      'Yes. We build every page with mobile-first responsiveness, optimized images, proper heading hierarchy, meta tags, canonical URLs, and Schema.org JSON-LD markup. That technical foundation helps pages load fast, pass Core Web Vitals checks, and stay easily crawlable by search engines.',
  },
  {
    id: 'ongoing-support',
    number: '06',
    question: 'Do you offer ongoing maintenance, SEO audits, and post-launch support?',
    answer:
      'We provide dedicated post-launch support covering performance monitoring, security updates, content enhancements, and periodic technical SEO audits. As your business grows, we help expand landing pages and refine keyword targeting using real analytics data.',
  },
  {
    id: 'pricing-milestones',
    number: '07',
    question: 'How do pricing, project milestones, and payment schedules work?',
    answer:
      'Every project is quoted transparently based on scope, custom functionality, and SEO requirements—with no hidden charges. We typically split payments across clear milestones: an initial kickoff deposit, a mid-project design/build review, and the final launch handoff.',
  },
  {
    id: 'contact-team',
    number: '08',
    question: 'How can we request a proposal or consult with the Dotedeye team?',
    answer:
      'Reach out through our Contact Us section or email us directly with a brief overview of your website or SEO goals. Our strategists reply promptly to schedule a consultation and outline the most practical roadmap for your brand.',
  },
]

const ABOUT_SEO_CONFIG = {
  title: `About Us | ${SITE_NAME}`,
  description: ABOUT_DESCRIPTION,
  canonicalPath: '/about',
  ogType: 'website',
  structuredData: {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchema(),
      {
        '@type': 'AboutPage',
        '@id': `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: `About Us | ${SITE_NAME}`,
        description: ABOUT_DESCRIPTION,
        about: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
      buildBreadcrumbSchema(ABOUT_BREADCRUMBS),
      buildFaqSchema(ABOUT_FAQS),
    ],
  },
}

function ChevronRightIcon() {
  return h(
    'svg',
    {
      width: 14,
      height: 14,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    h('path', { d: 'M9 18l6-6-6-6' }),
  )
}

function PlusIcon() {
  return h(
    'svg',
    {
      className: 'faq-card__icon-svg',
      width: 14,
      height: 14,
      viewBox: '0 0 14 14',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      'aria-hidden': 'true',
    },
    h('line', { x1: 7, y1: 1.5, x2: 7, y2: 12.5 }),
    h('line', { x1: 1.5, y1: 7, x2: 12.5, y2: 7 }),
  )
}

function FaqItem({ item, isOpen, onToggle }) {
  const triggerId = `faq-trigger-${item.id}`
  const panelId = `faq-panel-${item.id}`

  return h(
    'article',
    {
      className: `faq-card${isOpen ? ' faq-card--open' : ''}`,
    },
    h(
      'h3',
      { className: 'faq-card__heading' },
      h(
        'button',
        {
          id: triggerId,
          type: 'button',
          className: 'faq-card__trigger',
          'aria-expanded': isOpen,
          'aria-controls': panelId,
          onClick: () => onToggle(item.id),
        },
        h(
          'span',
          { className: 'faq-card__question' },
          `${item.number}. ${item.question}`,
        ),
        h(
          'span',
          { className: 'faq-card__toggle', 'aria-hidden': 'true' },
          h(PlusIcon, null),
        ),
      ),
    ),
    h(
      'div',
      {
        id: panelId,
        role: 'region',
        'aria-labelledby': triggerId,
        className: 'faq-card__panel',
      },
      h(
        'div',
        { className: 'faq-card__panel-inner' },
        h('p', { className: 'faq-card__answer' }, item.answer),
      ),
    ),
  )
}

function About() {
  usePageSeo(ABOUT_SEO_CONFIG)

  const [openLeftFaqId, setOpenLeftFaqId] = useState(ABOUT_FAQS[0].id)
  const [openRightFaqId, setOpenRightFaqId] = useState(
    ABOUT_FAQS[ABOUT_FAQS.length - 1].id,
  )

  const midpoint = Math.ceil(ABOUT_FAQS.length / 2)
  const leftFaqs = ABOUT_FAQS.slice(0, midpoint)
  const rightFaqs = ABOUT_FAQS.slice(midpoint)

  const handleToggleLeftFaq = (itemId) => {
    setOpenLeftFaqId((prev) => (prev === itemId ? null : itemId))
  }

  const handleToggleRightFaq = (itemId) => {
    setOpenRightFaqId((prev) => (prev === itemId ? null : itemId))
  }

  return h(
    'div',
    { id: 'about', className: 'about-page' },
    h(
      'section',
      {
        className: 'about-hero',
        'aria-labelledby': 'about-hero-title',
      },
      h('img', {
        src: aboutHeroBg,
        alt: '',
        'aria-hidden': 'true',
        width: 1920,
        height: 1280,
        loading: 'eager',
        decoding: 'async',
        fetchPriority: 'high',
        className: 'about-hero__bg',
      }),
      h('div', { className: 'about-hero__overlay', 'aria-hidden': 'true' }),
      h(
        'div',
        { className: 'about-hero__content' },
        h('h1', { id: 'about-hero-title', className: 'about-hero__title' }, 'About'),
        h(
          'nav',
          { className: 'about-breadcrumb', 'aria-label': 'Breadcrumb' },
          h(
            'ol',
            { className: 'about-breadcrumb__list' },
            h(
              'li',
              null,
              h(
                'a',
                { href: '/', className: 'about-breadcrumb__link' },
                'Home',
              ),
            ),
            h(
              'li',
              {
                className: 'about-breadcrumb__separator',
                'aria-hidden': 'true',
              },
              h(ChevronRightIcon, null),
            ),
            h(
              'li',
              {
                className: 'about-breadcrumb__current',
                'aria-current': 'page',
              },
              'About',
            ),
          ),
        ),
      ),
    ),

    h(AboutCompany, null),
    h(ServicesSection, null),

    /* About Page FAQ Section (independent open state per column) */
    h(
      'section',
      {
        id: 'faq',
        className: 'faq-section',
        'aria-labelledby': 'faq-heading',
      },
      h(
        'div',
        { className: 'faq-section__container' },
        h(
          'h2',
          { id: 'faq-heading', className: 'faq-section__sr-only' },
          'Frequently Asked Questions',
        ),
        h(
          'div',
          { className: 'faq-section__grid' },
          h(
            'div',
            { className: 'faq-section__column' },
            leftFaqs.map((item) =>
              h(FaqItem, {
                key: item.id,
                item,
                isOpen: openLeftFaqId === item.id,
                onToggle: handleToggleLeftFaq,
              }),
            ),
          ),
          h(
            'div',
            { className: 'faq-section__column' },
            rightFaqs.map((item) =>
              h(FaqItem, {
                key: item.id,
                item,
                isOpen: openRightFaqId === item.id,
                onToggle: handleToggleRightFaq,
              }),
            ),
          ),
        ),
      ),
    ),

    h(ProjectCta, null),
  )
}

export default About

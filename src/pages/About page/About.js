import { createElement as h } from 'react'
import aboutHeroBg from '../../assets/about-hero-bg.jpg'
import AboutCompany from '../../components/AboutCompany.js'
import ServicesSection from '../../components/ServicesSection.js'
import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbSchema,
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

function About() {
  usePageSeo(ABOUT_SEO_CONFIG)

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
  )
}

export default About

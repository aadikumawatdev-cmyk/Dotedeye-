import { createElement as h } from 'react'
import dotedeyeLogo from '../assets/dotedeye-logo.png'
import './Footer.css'

const COMPANY_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Team', href: '#team' },
  { label: 'Contact Us', href: '#contact' },
]

const CONTACT_INFO = {
  addressLine1: '130/B alexon market street',
  addressLine2: 'Sandigo - USA',
  email: 'info.theme@gmail.com',
}

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: '#facebook',
    icon: () =>
      h(
        'svg',
        {
          width: 15,
          height: 15,
          viewBox: '0 0 24 24',
          fill: 'currentColor',
          'aria-hidden': 'true',
        },
        h('path', {
          d: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
        }),
      ),
  },
  {
    name: 'YouTube',
    href: '#youtube',
    icon: () =>
      h(
        'svg',
        {
          width: 16,
          height: 16,
          viewBox: '0 0 24 24',
          fill: 'currentColor',
          'aria-hidden': 'true',
        },
        h('path', {
          d: 'M21.58 7.19a2.51 2.51 0 0 0-1.77-1.78C18.25 5 12 5 12 5s-6.25 0-7.81.41A2.51 2.51 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.78C5.75 19 12 19 12 19s6.25 0 7.81-.41a2.51 2.51 0 0 0 1.77-1.78A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z',
        }),
      ),
  },
  {
    name: 'LinkedIn',
    href: '#linkedin',
    icon: () =>
      h(
        'svg',
        {
          width: 14,
          height: 14,
          viewBox: '0 0 24 24',
          fill: 'currentColor',
          'aria-hidden': 'true',
        },
        h('path', {
          d: 'M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z',
        }),
      ),
  },
  {
    name: 'Instagram',
    href: '#instagram',
    icon: () =>
      h(
        'svg',
        {
          width: 15,
          height: 15,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('rect', { x: 3, y: 3, width: 18, height: 18, rx: 5, ry: 5 }),
        h('path', { d: 'M16 11.37a4 4 0 1 1-7.75 1.26 4 4 0 0 1 7.75-1.26z' }),
        h('line', { x1: 17.5, y1: 6.5, x2: 17.51, y2: 6.5 }),
      ),
  },
]

function ArrowRightIcon() {
  return h(
    'svg',
    {
      className: 'dotedeye-footer__arrow',
      width: 16,
      height: 16,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    h('path', { d: 'M5 12h14' }),
    h('path', { d: 'M13 6l6 6-6 6' }),
  )
}

function ArrowUpIcon() {
  return h(
    'svg',
    {
      width: 18,
      height: 18,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    h('path', { d: 'M12 19V5' }),
    h('path', { d: 'M6 11l6-6 6 6' }),
  )
}

function FooterBackgroundWaves() {
  return h(
    'svg',
    {
      className: 'dotedeye-footer__waves',
      viewBox: '0 0 1440 460',
      preserveAspectRatio: 'xMidYMid slice',
      'aria-hidden': 'true',
    },
    h(
      'defs',
      null,
      h(
        'linearGradient',
        { id: 'de-ribbon-1', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
        h('stop', { offset: '0%', stopColor: '#ffffff', stopOpacity: 0 }),
        h('stop', { offset: '42%', stopColor: '#d9d9d9', stopOpacity: 0.14 }),
        h('stop', { offset: '70%', stopColor: '#9c9c9c', stopOpacity: 0.08 }),
        h('stop', { offset: '100%', stopColor: '#000000', stopOpacity: 0 }),
      ),
      h(
        'linearGradient',
        { id: 'de-ribbon-2', x1: '10%', y1: '0%', x2: '90%', y2: '100%' },
        h('stop', { offset: '0%', stopColor: '#ffffff', stopOpacity: 0 }),
        h('stop', { offset: '50%', stopColor: '#ffffff', stopOpacity: 0.09 }),
        h('stop', { offset: '100%', stopColor: '#000000', stopOpacity: 0 }),
      ),
      h(
        'linearGradient',
        { id: 'de-ribbon-3', x1: '0%', y1: '30%', x2: '100%', y2: '80%' },
        h('stop', { offset: '0%', stopColor: '#ffffff', stopOpacity: 0 }),
        h('stop', { offset: '45%', stopColor: '#e5e5e5', stopOpacity: 0.07 }),
        h('stop', { offset: '100%', stopColor: '#000000', stopOpacity: 0 }),
      ),
      h(
        'filter',
        { id: 'de-soft-blur', x: '-10%', y: '-10%', width: '120%', height: '120%' },
        h('feGaussianBlur', { stdDeviation: 7 }),
      ),
    ),
    h(
      'g',
      { filter: 'url(#de-soft-blur)' },
      h('path', {
        d: 'M-60,30 C160,-40 330,110 470,220 C610,330 760,440 990,480',
        fill: 'none',
        stroke: 'url(#de-ribbon-3)',
        strokeWidth: 42,
      }),
      h('path', {
        d: 'M430,-40 C490,90 540,210 640,330 C710,415 800,455 920,490',
        fill: 'none',
        stroke: 'url(#de-ribbon-1)',
        strokeWidth: 34,
      }),
      h('path', {
        d: 'M495,-50 C540,85 595,215 695,330 C765,410 855,455 975,495',
        fill: 'none',
        stroke: 'url(#de-ribbon-2)',
        strokeWidth: 16,
      }),
      h('path', {
        d: 'M555,-50 C600,90 660,220 770,335 C840,410 925,455 1045,495',
        fill: 'none',
        stroke: 'url(#de-ribbon-1)',
        strokeWidth: 26,
      }),
      h('path', {
        d: 'M625,-40 C670,95 735,235 865,345 C935,405 1020,455 1130,495',
        fill: 'none',
        stroke: 'url(#de-ribbon-2)',
        strokeWidth: 10,
      }),
      h('path', {
        d: 'M715,-35 C765,115 820,235 940,350 C1020,425 1105,460 1205,495',
        fill: 'none',
        stroke: 'url(#de-ribbon-3)',
        strokeWidth: 40,
      }),
      h('path', {
        d: 'M85,15 C270,50 385,165 495,280 C590,380 695,450 840,490',
        fill: 'none',
        stroke: 'url(#de-ribbon-2)',
        strokeWidth: 18,
      }),
    ),
  )
}

function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return h(
    'footer',
    { className: 'dotedeye-footer' },
    h(FooterBackgroundWaves, null),
    h('div', { className: 'dotedeye-footer__sphere', 'aria-hidden': 'true' }),

    h(
      'div',
      { className: 'dotedeye-footer__container' },
      h(
        'div',
        { className: 'dotedeye-footer__grid' },

        /* Brand Column */
        h(
          'div',
          { className: 'dotedeye-footer__brand' },
          h(
            'a',
            {
              href: '#home',
              className: 'dotedeye-footer__logo-link',
              'aria-label': 'Dotedeye Web Technology Pvt Ltd Home',
            },
            h('img', {
              src: dotedeyeLogo,
              alt: 'Dotedeye Web Technology Pvt Ltd',
              width: 312,
              height: 86,
              loading: 'lazy',
              decoding: 'async',
              className: 'dotedeye-footer__logo',
            }),
          ),
          h(
            'p',
            { className: 'dotedeye-footer__tagline' },
            'Helping Marketing Sales and Growing Business',
          ),
          h(
            'div',
            { className: 'dotedeye-footer__socials' },
            SOCIAL_LINKS.map((social) =>
              h(
                'a',
                {
                  key: social.name,
                  href: social.href,
                  className: 'dotedeye-footer__social-btn',
                  'aria-label': social.name,
                  target: '_blank',
                  rel: 'noreferrer',
                },
                social.icon(),
              ),
            ),
          ),
        ),

        /* Company Column */
        h(
          'nav',
          { className: 'dotedeye-footer__column', 'aria-label': 'Company links' },
          h('h2', { className: 'dotedeye-footer__heading' }, 'Company'),
          h(
            'ul',
            { className: 'dotedeye-footer__links' },
            COMPANY_LINKS.map((link) =>
              h(
                'li',
                { key: link.label, className: 'dotedeye-footer__link-item' },
                h(
                  'a',
                  { href: link.href, className: 'dotedeye-footer__link' },
                  h('span', null, link.label),
                  h(ArrowRightIcon, null),
                ),
              ),
            ),
          ),
        ),

        /* Contact Us Column */
        h(
          'div',
          { className: 'dotedeye-footer__column' },
          h('h2', { className: 'dotedeye-footer__heading' }, 'Contact Us'),
          h(
            'address',
            { className: 'dotedeye-footer__address' },
            h(
              'div',
              { className: 'dotedeye-footer__contact-group' },
              h('p', { className: 'dotedeye-footer__contact-label' }, 'Our Address'),
              h(
                'p',
                { className: 'dotedeye-footer__contact-value' },
                CONTACT_INFO.addressLine1,
                h('br', null),
                CONTACT_INFO.addressLine2,
              ),
            ),
            h(
              'div',
              { className: 'dotedeye-footer__contact-group' },
              h('p', { className: 'dotedeye-footer__contact-label' }, 'Send E-Mail'),
              h(
                'a',
                {
                  href: `mailto:${CONTACT_INFO.email}`,
                  className: 'dotedeye-footer__contact-email',
                },
                CONTACT_INFO.email,
              ),
            ),
          ),
        ),
      ),

      /* Bottom Divider & Copyright */
      h(
        'div',
        { className: 'dotedeye-footer__bottom' },
        h(
          'p',
          { className: 'dotedeye-footer__copyright' },
          '\u00A9 Dotedeye 2026 . All rights reserved by Dotedeye Web Technology Pvt Ltd',
        ),
      ),
    ),

    /* Scroll to Top Button */
    h(
      'button',
      {
        type: 'button',
        className: 'dotedeye-footer__scroll-top',
        onClick: handleScrollToTop,
        'aria-label': 'Scroll to top',
      },
      h(ArrowUpIcon, null),
    ),
  )
}

export default Footer

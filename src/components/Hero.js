import React from 'react'
import heroMarketer from '../assets/hero-marketer.png'
import heroOrb from '../assets/hero-orb.png'
import './Hero.css'

const h = React.createElement

const MARQUEE_ITEMS = [
  'SEO Strategy',
  'Performance Marketing',
  'Digital Marketing',
  'Audience Growth',
  'Marketing Automation',
  'Content & Branding',
]

const STATS = [
  { value: '12+', label: 'Years Of Experience' },
  { value: '93k+', label: 'Projects Done' },
  { value: '320+', label: 'Media Featured' },
]

function BadgeStarIcon() {
  return h(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '54',
      height: '54',
      viewBox: '0 0 54 54',
      fill: 'none',
      'aria-hidden': 'true',
    },
    h('path', {
      d: 'M26.5164 7.17243L26.5141 7.17012C24.7069 22.1661 22.9761 21.7199 -1.96192e-06 6.29971e-05C21.7174 22.9742 22.1641 24.7053 7.17478 26.5142L7.17017 26.5142C22.1644 28.3279 21.72 30.0569 0.00011043 53.0331C22.9766 31.3133 24.7071 30.8672 26.5166 45.8606L26.5189 45.863C28.3279 30.8688 30.0616 31.3132 53.0331 53.033C31.3157 30.0589 30.8689 28.3278 45.8583 26.5189H45.8629C30.8687 24.7051 31.3131 22.9761 53.033 6.80128e-06C30.0565 21.7197 28.3259 22.1659 26.5164 7.17243Z',
      fill: '#FCDB66',
    })
  )
}

function StarIcon({ className }) {
  return h(
    'svg',
    { className, viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    h('path', {
      d: 'M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z',
    })
  )
}

function MarqueeGroup({ keyPrefix }) {
  return h(
    'div',
    { className: 'hero-marquee-group' },
    MARQUEE_ITEMS.map((label, idx) =>
      h(
        'span',
        { key: `${keyPrefix}-${idx}`, className: 'hero-marquee-item' },
        label,
        h(StarIcon, { className: 'hero-marquee-star' })
      )
    )
  )
}

function Hero() {
  return h(
    'section',
    { className: 'hero-section', id: 'home' },
    h(
      'div',
      { className: 'hero-container' },
      h(
        'div',
        { className: 'hero-left' },
        h('div', { className: 'hero-star-badge' }, h(BadgeStarIcon)),
        h(
          'p',
          { className: 'hero-description' },
          'We craft unforgettable brand experiences through SEO, strategy, and performance marketing that bring your vision to life.'
        ),
        h(
          'a',
          { href: '#services', className: 'hero-learn-btn' },
          h('span', null, 'Learn More'),
          h(
            'span',
            { className: 'hero-learn-dots', 'aria-hidden': 'true' },
            h('span'),
            h('span'),
            h('span')
          )
        )
      ),
      h(
        'div',
        { className: 'hero-center' },
        h('img', {
          src: heroMarketer,
          alt: 'Digital marketing strategist',
          className: 'hero-portrait',
        }),
        h(
          'div',
          { className: 'hero-title-overlay' },
          h('span', { className: 'hero-title-outline' }, 'CREATIVE'),
          h('span', { className: 'hero-title-solid' }, 'AGENCY')
        )
      ),
      h(
        'div',
        { className: 'hero-right' },
        h('img', {
          src: heroOrb,
          alt: '',
          className: 'hero-orb',
          'aria-hidden': 'true',
        }),
        h(
          'div',
          { className: 'hero-stats' },
          STATS.map((stat) =>
            h(
              'div',
              { key: stat.label, className: 'hero-stat-item' },
              h('p', { className: 'hero-stat-value' }, stat.value),
              h('p', { className: 'hero-stat-label' }, stat.label)
            )
          )
        )
      )
    ),
    h(
      'div',
      { className: 'hero-marquee-wrap', 'aria-label': 'Our core services' },
      h(
        'div',
        { className: 'hero-marquee-track' },
        h(MarqueeGroup, { keyPrefix: 'a' }),
        h(MarqueeGroup, { keyPrefix: 'b' })
      )
    )
  )
}

export default Hero

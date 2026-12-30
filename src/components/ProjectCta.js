import { createElement as h } from 'react'
import dotedeyeMark from '../assets/dotedeye-mark.png'
import './ProjectCta.css'

function CtaBackgroundWaves() {
  return h(
    'svg',
    {
      className: 'project-cta__waves',
      viewBox: '0 0 1440 320',
      preserveAspectRatio: 'xMidYMid slice',
      'aria-hidden': 'true',
    },
    h(
      'defs',
      null,
      h(
        'linearGradient',
        { id: 'pcta-ribbon-1', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
        h('stop', { offset: '0%', stopColor: '#ffffff', stopOpacity: 0 }),
        h('stop', { offset: '38%', stopColor: '#d9d9d9', stopOpacity: 0.16 }),
        h('stop', { offset: '70%', stopColor: '#9c9c9c', stopOpacity: 0.08 }),
        h('stop', { offset: '100%', stopColor: '#000000', stopOpacity: 0 }),
      ),
      h(
        'linearGradient',
        { id: 'pcta-ribbon-2', x1: '0%', y1: '50%', x2: '100%', y2: '50%' },
        h('stop', { offset: '0%', stopColor: '#ffffff', stopOpacity: 0 }),
        h('stop', { offset: '45%', stopColor: '#f0f0f0', stopOpacity: 0.11 }),
        h('stop', { offset: '100%', stopColor: '#000000', stopOpacity: 0 }),
      ),
      h(
        'linearGradient',
        { id: 'pcta-ribbon-3', x1: '10%', y1: '0%', x2: '90%', y2: '100%' },
        h('stop', { offset: '0%', stopColor: '#ffffff', stopOpacity: 0 }),
        h('stop', { offset: '50%', stopColor: '#e5e5e5', stopOpacity: 0.09 }),
        h('stop', { offset: '100%', stopColor: '#000000', stopOpacity: 0 }),
      ),
      h(
        'filter',
        { id: 'pcta-soft-blur', x: '-10%', y: '-10%', width: '120%', height: '120%' },
        h('feGaussianBlur', { stdDeviation: 6 }),
      ),
    ),
    h(
      'g',
      { filter: 'url(#pcta-soft-blur)' },
      h('path', {
        d: 'M-80,190 C120,120 320,125 560,235 C780,335 1040,340 1520,210',
        fill: 'none',
        stroke: 'url(#pcta-ribbon-2)',
        strokeWidth: 26,
      }),
      h('path', {
        d: 'M360,-40 C430,85 520,195 660,345',
        fill: 'none',
        stroke: 'url(#pcta-ribbon-1)',
        strokeWidth: 42,
      }),
      h('path', {
        d: 'M430,-45 C495,80 585,190 735,345',
        fill: 'none',
        stroke: 'url(#pcta-ribbon-3)',
        strokeWidth: 18,
      }),
      h('path', {
        d: 'M510,-40 C585,80 680,185 835,340',
        fill: 'none',
        stroke: 'url(#pcta-ribbon-1)',
        strokeWidth: 32,
      }),
      h('path', {
        d: 'M610,-45 C690,70 795,180 960,335',
        fill: 'none',
        stroke: 'url(#pcta-ribbon-3)',
        strokeWidth: 12,
      }),
      h('path', {
        d: 'M1020,305 C1180,220 1310,165 1510,175',
        fill: 'none',
        stroke: 'url(#pcta-ribbon-2)',
        strokeWidth: 16,
      }),
    ),
  )
}

function ProjectCta({
  id = 'project-cta',
  firstWord = 'LET’S',
  secondWord = 'DISCUSS',
  secondLine = 'NEW PROJECT',
  ctaHref = '#contact',
  ctaLabel = 'Start a new project with Dotedeye Web Technology Pvt Ltd',
}) {
  return h(
    'section',
    {
      id,
      className: 'project-cta',
      'aria-labelledby': `${id}-heading`,
    },
    h(CtaBackgroundWaves, null),
    h(
      'div',
      { className: 'project-cta__container' },
      h(
        'h2',
        { id: `${id}-heading`, className: 'project-cta__heading' },
        h(
          'span',
          { className: 'project-cta__line project-cta__line--top' },
          h('span', null, firstWord),
          h('span', { className: 'project-cta__dash', 'aria-hidden': 'true' }),
          h('span', null, secondWord),
        ),
        h(
          'span',
          { className: 'project-cta__line' },
          secondLine,
        ),
      ),
      h(
        'a',
        {
          href: ctaHref,
          className: 'project-cta__badge',
          'aria-label': ctaLabel,
        },
        h('img', {
          src: dotedeyeMark,
          alt: '',
          'aria-hidden': 'true',
          width: 71,
          height: 71,
          loading: 'lazy',
          decoding: 'async',
          className: 'project-cta__mark',
        }),
      ),
    ),
  )
}

export default ProjectCta

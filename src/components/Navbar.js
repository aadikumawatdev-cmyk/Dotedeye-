import React, { useEffect, useState } from 'react'
import logo from '../assets/dotedeye-logo.png'
import './Navbar.css'

const h = React.createElement

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'PAGES', href: '#pages' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'SERVICES', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
]

function ArrowIcon() {
  return h(
    'svg',
    { className: 'navbar-cta-icon', viewBox: '0 0 16 16', 'aria-hidden': 'true' },
    h('path', { d: 'M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5' })
  )
}

function Navbar() {
  const [panelOpen, setPanelOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setPanelOpen(false)
    }
    if (panelOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [panelOpen])

  const closePanel = () => setPanelOpen(false)

  return h(
    React.Fragment,
    null,
    h(
      'header',
      { className: `navbar ${scrolled ? 'scrolled' : ''}` },
      h(
        'nav',
        { className: 'navbar-container', 'aria-label': 'Main navigation' },
        h(
          'a',
          { href: '#home', className: 'navbar-logo-link' },
          h('img', {
            src: logo,
            alt: 'Dotedeye Web Technology Pvt Ltd',
            className: 'navbar-logo',
          })
        ),
        h(
          'ul',
          { className: 'navbar-links' },
          NAV_ITEMS.map((item) =>
            h(
              'li',
              { key: item.label },
              h('a', { href: item.href, className: 'navbar-link' }, item.label)
            )
          )
        ),
        h(
          'div',
          { className: 'navbar-actions' },
          h(
            'a',
            { href: '#quote', className: 'navbar-cta' },
            h('span', null, 'Get a quote'),
            h(ArrowIcon)
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'navbar-menu-btn',
              'aria-label': 'Open side panel',
              'aria-expanded': panelOpen,
              onClick: () => setPanelOpen(true),
            },
            h('span', { className: 'navbar-menu-line' }),
            h('span', { className: 'navbar-menu-line' }),
            h('span', { className: 'navbar-menu-line' })
          )
        )
      )
    ),
    h('div', {
      className: `side-panel-backdrop ${panelOpen ? 'open' : ''}`,
      onClick: closePanel,
      'aria-hidden': 'true',
    }),
    h(
      'aside',
      {
        className: `side-panel ${panelOpen ? 'open' : ''}`,
        'aria-label': 'Company information and navigation',
        'aria-hidden': !panelOpen,
      },
      h(
        'button',
        {
          type: 'button',
          className: 'side-panel-close',
          'aria-label': 'Close side panel',
          onClick: closePanel,
        },
        '×'
      ),
      h(
        'div',
        { className: 'side-panel-logo-wrap' },
        h('img', {
          src: logo,
          alt: 'Dotedeye Web Technology Pvt Ltd',
          className: 'side-panel-logo',
        })
      ),
      h(
        'ul',
        { className: 'side-panel-mobile-nav' },
        NAV_ITEMS.map((item) =>
          h(
            'li',
            { key: item.label },
            h(
              'a',
              {
                href: item.href,
                className: 'side-panel-mobile-link',
                onClick: closePanel,
              },
              item.label
            )
          )
        )
      ),
      h(
        'div',
        { className: 'side-panel-section' },
        h('h3', { className: 'side-panel-heading' }, 'About Us'),
        h(
          'p',
          { className: 'side-panel-text' },
          'Dotedeye Web Technology Pvt Ltd is a results-driven SEO & Digital Marketing agency. We help brands rank higher on search engines, attract qualified organic traffic, and convert clicks into loyal customers through data-backed SEO, performance marketing, and high-converting web experiences.'
        ),
        h(
          'a',
          {
            href: '#quote',
            className: 'navbar-cta side-panel-cta',
            onClick: closePanel,
          },
          h('span', null, 'Get a Quote'),
          h(ArrowIcon)
        )
      ),
      h(
        'div',
        { className: 'side-panel-section' },
        h('h3', { className: 'side-panel-heading' }, 'Contact Us'),
        h(
          'ul',
          { className: 'side-panel-contact-list' },
          h(
            'li',
            null,
            h(
              'svg',
              { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
              h('path', {
                d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z',
              })
            ),
            h('a', { href: 'tel:+919876543210' }, '+91 98765 43210')
          ),
          h(
            'li',
            null,
            h(
              'svg',
              { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
              h('path', { d: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z' })
            ),
            h('a', { href: 'mailto:hello@dotedeye.com' }, 'hello@dotedeye.com')
          ),
          h(
            'li',
            null,
            h(
              'svg',
              { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
              h('circle', { cx: '12', cy: '12', r: '10' }),
              h('path', {
                d: 'M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
              })
            ),
            h(
              'a',
              {
                href: 'https://dotedeye.com',
                target: '_blank',
                rel: 'noreferrer',
              },
              'www.dotedeye.com'
            )
          ),
          h(
            'li',
            null,
            h(
              'svg',
              { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
              h('path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }),
              h('circle', { cx: '12', cy: '10', r: '3' })
            ),
            h('span', null, 'Tech Park, Sector 62, Noida, India')
          )
        ),
        h(
          'div',
          { className: 'side-panel-socials' },
          h(
            'a',
            { href: '#twitter', 'aria-label': 'Twitter', className: 'social-circle' },
            h(
              'svg',
              { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
              h('path', {
                d: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z',
              })
            )
          ),
          h(
            'a',
            { href: '#facebook', 'aria-label': 'Facebook', className: 'social-circle' },
            h(
              'svg',
              { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
              h('path', {
                d: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
              })
            )
          ),
          h(
            'a',
            { href: '#linkedin', 'aria-label': 'LinkedIn', className: 'social-circle' },
            h(
              'svg',
              { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
              h('path', {
                d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z',
              }),
              h('rect', { x: '2', y: '9', width: '4', height: '12' }),
              h('circle', { cx: '4', cy: '4', r: '2' })
            )
          ),
          h(
            'a',
            { href: '#instagram', 'aria-label': 'Instagram', className: 'social-circle' },
            h(
              'svg',
              { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
              h('rect', { x: '2', y: '2', width: '20', height: '20', rx: '5', ry: '5' }),
              h('path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' }),
              h('line', { x1: '17.5', y1: '6.5', x2: '17.51', y2: '6.5' })
            )
          )
        )
      )
    )
  )
}

export default Navbar

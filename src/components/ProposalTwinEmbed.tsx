'use client'

import { useEffect, useState } from 'react'

export type ProposalTwinEmbedProps = {
  /** Direct Planpoint viewer URL (app.planpoint.io) — loads inside iframe. */
  viewerUrl: string
  title: string
  note?: string
  backHref?: string
}

const PASS_THROUGH = [
  'f',
  'u',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'token',
  'lang',
  'style',
  'colorBase',
] as const

function withPageParams(viewerUrl: string): string {
  const dest = new URL(viewerUrl)
  if (typeof window !== 'undefined') {
    const page = new URLSearchParams(window.location.search)
    for (const key of PASS_THROUGH) {
      const v = page.get(key)
      if (v) dest.searchParams.set(key, v)
    }
  }
  if (!dest.searchParams.has('lang')) dest.searchParams.set('lang', 'English')
  return dest.toString()
}

/**
 * Immersive proposal shell: wowdesign chrome + direct Planpoint iframe.
 * Address bar stays on wowdesign; WebGPU boots from app.planpoint.io (no Vercel proxy).
 */
export default function ProposalTwinEmbed({
  viewerUrl,
  title,
  note,
  backHref = '/proposal#open-the-demos',
}: ProposalTwinEmbedProps) {
  const [src, setSrc] = useState(viewerUrl)

  useEffect(() => {
    setSrc(withPageParams(viewerUrl))
  }, [viewerUrl])

  return (
    <div className="proposal-twin proposal-twin--embed" data-proposal-twin>
      <header className="proposal-twin__bar">
        <div className="proposal-twin__top">
          <a className="proposal-twin__back" href={backHref} aria-label="Back to demos">
            {/* Phosphor ArrowLeft — Relume */}
            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 256 256" width="20" height="20">
              <path
                fill="currentColor"
                d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"
              />
            </svg>
          </a>
          <a className="proposal-twin__brand" href={backHref} aria-label="wowdesign — back to demos">
            <img
              src="/images/wow-design-color-logo-dark.svg"
              alt="wowdesign"
              className="proposal-twin__logo"
              width={132}
              height={28}
            />
          </a>
          <span className="proposal-twin__top-spacer" aria-hidden="true" />
        </div>
        <div className="proposal-twin__meta">
          <p className="proposal-twin__title">{title}</p>
          {note ? <p className="proposal-twin__note">{note}</p> : null}
        </div>
      </header>
      <div className="proposal-twin__frameWrap">
        <iframe
          className="proposal-twin__frame"
          src={src}
          title={title}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}

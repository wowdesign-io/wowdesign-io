import type { Metadata } from 'next'
import ProposalTwinEmbed from '@/components/ProposalTwinEmbed'
import '../proposal-twin.css'

export const metadata: Metadata = {
  title: 'Immersive 3D demo',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.wowdesign.io/proposal/immersive' },
}

/**
 * Direct Planpoint iframe (same URL as planpoint.io Immersive marketing embed).
 * Wowdesign chrome only in the address bar — no 3dimmersive reverse-proxy.
 * WebGPU boots faster from app.planpoint.io than through Vercel middleware.
 */
const VIEWER_URL =
  'https://app.planpoint.io/planpoint3d/demo3d?lang=English&style=Style%2011&colorBase=rgba(255%2C%20255%2C%20255%2C%201)'

export default function ProposalImmersivePage() {
  return (
    <ProposalTwinEmbed
      viewerUrl={VIEWER_URL}
      title="Immersive 3D demo"
      note="Best in Chrome."
    />
  )
}

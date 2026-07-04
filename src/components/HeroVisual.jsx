import { useRef } from 'react'
import Notebook from './Notebook'
import EscapingCards from './EscapingCards'
import GoldParticles from './GoldParticles'

export default function HeroVisual() {
  const containerRef = useRef(null)

  return (
    <div ref={containerRef} className="relative w-full py-10 lg:py-0">
      <GoldParticles className="scale-110" />
      <Notebook containerRef={containerRef} />
      <EscapingCards />
    </div>
  )
}

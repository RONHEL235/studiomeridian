import { Hero } from '@/sections/Hero'
import { EditorialSection } from '@/sections/EditorialSection'
import { FullScreenImage } from '@/sections/FullScreenImage'
import { QuoteBlock } from '@/sections/QuoteBlock'
import { GalleryLayout } from '@/sections/GalleryLayout'
import { StudioManifesto } from '@/sections/StudioManifesto'

export function HomePage() {
  return (
    <>
      <Hero />

      <EditorialSection
        index="01"
        label="Approach"
        title="Design as a form of listening"
        body={[
          'In a world saturated with noise, we choose silence as our medium. Our work begins not with what to add, but with what to remove — distilling complex ideas into experiences that breathe.',
          'Each project is treated as an exhibition: carefully paced, thoughtfully lit, and designed to be wandered through rather than consumed.',
        ]}
      />

      <FullScreenImage
        src="https://images.unsplash.com/photo-1547891654-e966ed135963?w=1920&q=80&auto=format&fit=crop"
        alt="Abstract architectural interior with soft natural light"
        caption="Light Study III — An ongoing exploration of negative space and material texture"
        overlay
      />

      <StudioManifesto />

      <QuoteBlock
        quote="The space between elements is where meaning lives."
        attribution="Elena Voss"
        role="Creative Director, Studio Meridian"
      />

      <GalleryLayout />

      <EditorialSection
        index="02"
        label="Process"
        title="Crafted with deliberate pace"
        align="right"
        body={[
          'We work in seasons, not sprints. Research unfolds over weeks. Typography is tested at every scale. Motion is calibrated to feel inevitable, never decorative.',
          'The result is work that feels inevitable — as though it could not have existed any other way.',
        ]}
      />
    </>
  )
}

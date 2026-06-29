import { ParallaxImage } from '@/components/ParallaxImage'
import { useReveal } from '@/hooks/useReveal'

interface FullScreenImageProps {
  src: string
  alt: string
  caption?: string
  overlay?: boolean
}

export function FullScreenImage({
  src,
  alt,
  caption,
  overlay,
}: FullScreenImageProps) {
  const captionRef = useReveal<HTMLDivElement>({ y: 30 })

  return (
    <section className="relative h-[85vh] min-h-[500px] w-full">
      <ParallaxImage
        src={src}
        alt={alt}
        className="absolute inset-0 h-full"
        speed={0.15}
      />

      {overlay && (
        <div className="absolute inset-0 bg-ink/20" aria-hidden="true" />
      )}

      {caption && (
        <div
          ref={captionRef}
          className="absolute bottom-0 left-0 right-0 section-padding pb-12 pt-32"
        >
          <div className="mx-auto max-w-[1600px]">
            <p className="label-caps max-w-md text-canvas/80">{caption}</p>
          </div>
        </div>
      )}
    </section>
  )
}

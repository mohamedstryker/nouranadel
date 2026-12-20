import Image from 'next/image'

type TurntableProps = {
  image: string
  alt: string
}

export function Turntable({ image, alt }: TurntableProps) {
  return (
    <div className="relative aspect-square w-full max-w-[26rem]">
      <div
        aria-hidden="true"
        className="iced-spin absolute inset-0 rounded-full"
        style={{
          background:
            'repeating-radial-gradient(circle at center, #0e0d0e 0 2px, #1c191b 3px 4px), #0e0d0e',
        }}
      >
        <div className="absolute inset-1/4 overflow-hidden rounded-full">
          <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 14rem, 60vw" className="object-cover" />
        </div>
        <div className="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background" />
      </div>
    </div>
  )
}

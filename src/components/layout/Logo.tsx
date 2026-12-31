import Image from 'next/image'

// Temporary: cut from the Figma export. Swap public/brand/pto-logo.png for
// the original artwork (same name) when the PTO sends it.
export function Logo({ className = '', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/pto-logo.png"
      alt="Fruitville Elementary PTO"
      width={760}
      height={824}
      priority={priority}
      sizes="(max-width: 1024px) 110px, 190px"
      className={`h-auto ${className}`}
    />
  )
}

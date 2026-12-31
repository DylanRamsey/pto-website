import Link from 'next/link'
import type { ComponentProps } from 'react'
import { externalProps, isExternal } from '@/lib/links'

type Props = Omit<ComponentProps<typeof Link>, 'href'> & { href: string }

/** next/link for pages on this site; a plain <a> in a new tab for other sites. */
export function SmartLink({ href, children, ...rest }: Props) {
  if (isExternal(href)) {
    return (
      <a href={href} {...externalProps(href)} {...(rest as ComponentProps<'a'>)}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  )
}

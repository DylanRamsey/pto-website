/** True for links that leave the site (open those in a new tab). */
export const isExternal = (href: string) => /^https?:\/\//i.test(href)

export const externalProps = (href: string) =>
  isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}

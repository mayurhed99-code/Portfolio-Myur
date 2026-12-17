import { useEffect } from 'react'

const DEFAULT_TITLE = 'Mayur Hedau — Full-Stack Developer'
const DEFAULT_DESCRIPTION =
  'Portfolio of Mayur Hedau, a full-stack developer building Java, Spring Boot and React applications.'

export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Mayur Hedau` : DEFAULT_TITLE
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description ?? DEFAULT_DESCRIPTION)
  }, [title, description])
}

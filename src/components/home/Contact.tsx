import { profile } from '../../data/profile'
import { hasUrl } from '../../lib/url'
import ButtonLink from '../ui/ButtonLink'
import Section from '../ui/Section'

interface ContactProps {
  links?: { github: string; linkedin: string; leetcode: string }
}

export default function Contact({ links = profile.links }: ContactProps) {
  return (
    <Section id="contact" title="contact">
      <p className="mb-6 max-w-xl text-muted">
        Open to internships and full-time roles in backend and full-stack development.
      </p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={`mailto:${profile.email}`} variant="primary" external>
          Email me
        </ButtonLink>
        {hasUrl(links.linkedin) && (
          <ButtonLink href={links.linkedin} external>
            LinkedIn
          </ButtonLink>
        )}
        {hasUrl(links.github) && (
          <ButtonLink href={links.github} external>
            GitHub
          </ButtonLink>
        )}
        {hasUrl(links.leetcode) && (
          <ButtonLink href={links.leetcode} external>
            LeetCode
          </ButtonLink>
        )}
      </div>
    </Section>
  )
}

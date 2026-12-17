import { profile } from '../../data/profile'
import { hasUrl } from '../../lib/url'
import Section from '../ui/Section'

export default function About({
  leetcodeUrl = profile.links.leetcode,
}: {
  leetcodeUrl?: string
}) {
  const { education, achievements } = profile
  return (
    <Section id="about" title="about">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3 text-muted">
          <p>
            MCA student at SPIT, Mumbai, focused on backend and real-time systems. I like building
            secure APIs, streaming live data to the browser and packaging everything with Docker.
          </p>
          <p className="font-mono text-sm">
            {education.degree} — {education.school}, {education.location}. {education.period}.{' '}
            {education.cgpa}.
          </p>
          {hasUrl(leetcodeUrl) && (
            <p>
              <a
                className="font-mono text-sm text-accent hover:underline"
                href={leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LeetCode profile
              </a>
            </p>
          )}
        </div>
        <ul className="space-y-2">
          {achievements.map((a) => (
            <li key={a} className="rounded-md border border-border bg-surface px-4 py-3 font-mono text-sm">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

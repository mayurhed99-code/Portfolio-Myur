import { profile } from '../../data/profile'
import Badge from '../ui/Badge'
import Section from '../ui/Section'

export default function Skills() {
  return (
    <Section id="skills" title="skills">
      <dl className="grid gap-6 sm:grid-cols-2">
        {profile.skills.map((g) => (
          <div key={g.group}>
            <dt className="mb-2 font-mono text-sm text-muted">{g.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <li key={item}>
                    <Badge>{item}</Badge>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

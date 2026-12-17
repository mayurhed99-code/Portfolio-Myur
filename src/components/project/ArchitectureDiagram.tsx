import { useEffect, useId, useState } from 'react'
import type { ProjectArchitecture } from '../../types/project'
import ProjectBlock from './ProjectBlock'

function Diagram({ architecture }: { architecture: ProjectArchitecture }) {
  const diagramId = `mmd${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const [svg, setSvg] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    import('mermaid')
      .then(({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: {
            background: '#0B0F14',
            primaryColor: '#11161D',
            primaryBorderColor: '#222B36',
            primaryTextColor: '#E6EDF3',
            lineColor: '#8B98A5',
            fontFamily: 'JetBrains Mono, monospace',
          },
        })
        return mermaid.render(diagramId, architecture.mermaid)
      })
      .then((result) => {
        if (!cancelled) setSvg(result.svg)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [architecture.mermaid, diagramId])

  return (
    <ProjectBlock title="architecture">
      <div className="overflow-x-auto rounded-lg border border-border bg-surface p-4">
        {svg && <div dangerouslySetInnerHTML={{ __html: svg }} />}
        {failed && (
          <pre className="font-mono text-xs text-muted">
            <code>{architecture.mermaid}</code>
          </pre>
        )}
        {!svg && !failed && <p className="font-mono text-sm text-muted">Rendering diagram…</p>}
      </div>
      {architecture.notes.length > 0 && (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted">
          {architecture.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}
    </ProjectBlock>
  )
}

export default function ArchitectureDiagram({
  architecture,
}: {
  architecture?: ProjectArchitecture
}) {
  if (!architecture) return null
  return <Diagram architecture={architecture} />
}

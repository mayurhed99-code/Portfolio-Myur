import ProjectBlock from './ProjectBlock'

export default function RunLocally({ steps }: { steps: string[] }) {
  if (steps.length === 0) return null
  return (
    <ProjectBlock title="run locally">
      <pre className="overflow-x-auto rounded-lg border border-border bg-surface-2 p-4 font-mono text-sm">
        <code>{steps.join('\n')}</code>
      </pre>
    </ProjectBlock>
  )
}

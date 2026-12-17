import { hasUrl } from '../../lib/url'
import type { ProjectApi } from '../../types/project'
import ButtonLink from '../ui/ButtonLink'
import ProjectBlock from './ProjectBlock'

export default function ApiDocs({ api }: { api?: ProjectApi }) {
  if (!api) return null
  const hasSwagger = hasUrl(api.swaggerUrl)
  const hasPostman = hasUrl(api.postmanPath)
  if (api.endpoints.length === 0 && !hasSwagger && !hasPostman) return null

  return (
    <ProjectBlock title="api documentation">
      {api.endpoints.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-surface font-mono text-xs text-muted">
              <tr>
                <th scope="col" className="px-4 py-2">Method</th>
                <th scope="col" className="px-4 py-2">Path</th>
                <th scope="col" className="px-4 py-2">Auth</th>
                <th scope="col" className="px-4 py-2">Description</th>
              </tr>
            </thead>
            <tbody>
              {api.endpoints.map((e) => (
                <tr key={`${e.method} ${e.path}`} className="border-t border-border">
                  <td className="px-4 py-2 font-mono text-accent">{e.method}</td>
                  <td className="px-4 py-2 font-mono">{e.path}</td>
                  <td className="px-4 py-2 font-mono text-muted">{e.auth}</td>
                  <td className="px-4 py-2 text-muted">{e.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {(hasSwagger || hasPostman) && (
        <div className="mt-4 flex flex-wrap gap-3">
          {hasUrl(api.swaggerUrl) && (
            <ButtonLink href={api.swaggerUrl} external>
              Swagger / OpenAPI
            </ButtonLink>
          )}
          {hasUrl(api.postmanPath) && (
            <ButtonLink href={api.postmanPath} download>
              Download Postman collection
            </ButtonLink>
          )}
        </div>
      )}
    </ProjectBlock>
  )
}

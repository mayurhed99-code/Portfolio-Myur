import type { ProjectVideo } from '../../types/project'
import ProjectBlock from './ProjectBlock'

export default function VideoPlayer({ video, title }: { video?: ProjectVideo; title: string }) {
  if (!video || (!video.youtubeId && !video.src)) return null
  return (
    <ProjectBlock title="video demo">
      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        {video.youtubeId ? (
          <iframe
            className="aspect-video w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title={`${title} demo video`}
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video className="aspect-video w-full" src={video.src} controls preload="metadata" />
        )}
      </div>
      {video.chapters && video.chapters.length > 0 && (
        <ul className="mt-4 space-y-1 font-mono text-sm text-muted">
          {video.chapters.map((c) => (
            <li key={c.time}>
              <span className="mr-3 text-accent">{c.time}</span>
              <span>{c.label}</span>
            </li>
          ))}
        </ul>
      )}
    </ProjectBlock>
  )
}

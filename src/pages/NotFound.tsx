import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Not found')
  return (
    <div className="mx-auto w-full max-w-[1100px] px-5 py-24">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">That page does not exist.</p>
      <Link to="/" className="mt-6 inline-block font-mono text-sm text-accent hover:underline">
        ← Back to home
      </Link>
    </div>
  )
}

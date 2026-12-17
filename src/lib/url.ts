export function hasUrl(url?: string): url is string {
  return typeof url === 'string' && url.trim().length > 0
}

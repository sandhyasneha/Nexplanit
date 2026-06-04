export default function sitemap() {
  const base = 'https://nexplanit.com'
  const routes = ['', '/products', '/services', '/contact']
  const now = new Date()
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.8,
  }))
}

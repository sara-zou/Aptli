import Fuse from 'fuse.js'

// fuse only works for small set of data
// I'm planning on swapping the fuzzy search feature to the backend and use Typesense
export function fuzzySearch(items: any, keys: any) {
  const fuse = new Fuse(items, {
    keys,                 
    threshold: 0.35,      
    distance: 100,
    ignoreLocation: true,
    includeScore: true,
  })

  const search = (query: any) => {
    if (!query) return items.map((item: any) => ({ item, score: 0 }))
    return fuse.search(query)
  }

  return { search }
}
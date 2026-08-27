import Fuse from 'fuse.js'

interface DuplicateCheckOptions {
  model: any                    // (Job or WorkOrder)
  candidate: {
    lat?: number
    lng?: number
    textFields: Record<string, string>  // e.g. { name: 'Trench Excavation', description: '...' }
  }
  excludeId?: string            // exclude self from matches
  radiusMeters?: number
  similarityThreshold?: number  // 0–1 Fuse score
  fuseKeys: string[]            // which fields to fuzzy-compare, e.g. ['name', 'description']
}

export async function findPotentialDuplicates(options: DuplicateCheckOptions) {
    const { model, candidate, excludeId, fuseKeys, radiusMeters = 100, similarityThreshold = 0.4 } = options
  
    let candidates: any[]
  
    if (candidate.lat != null && candidate.lng != null) {
      const geoMatch: Record<string, any> = {}
      if (excludeId) geoMatch._id = { $ne: excludeId }
  
      candidates = await model.aggregate([
        {
          $geoNear: {
            near: { type: 'Point', coordinates: [candidate.lng, candidate.lat] },
            distanceField: 'distance',
            maxDistance: radiusMeters,
            spherical: true,
            query: geoMatch
          }
        }
      ])
    } else {
      const filter = excludeId ? { _id: { $ne: excludeId } } : {}
      candidates = await model.find(filter).lean()
    }
  
    if (candidates.length === 0) return { exactMatches: [], possibleMatches: [] }
  
    // find exact copies
    const candidateFingerprint = buildFingerprint(candidate.textFields)
    const exactMatches = candidates.filter(
      (doc: any) => buildFingerprint(pick(doc, fuseKeys)) === candidateFingerprint
    )
    const exactMatchIds = new Set(exactMatches.map((d: any) => d._id.toString()))
  
    const fuse = new Fuse(candidates, { keys: fuseKeys, includeScore: true, threshold: 1 })
    const queryText = Object.values(candidate.textFields).join(' ')
    const fuzzyResults = fuse.search(queryText)
  
    // find possible duplciates due to similarity
    const possibleMatches = fuzzyResults
      .filter(r => !exactMatchIds.has(r.item._id.toString()))
      .filter(r => (r.score ?? 1) <= similarityThreshold)
      .map(r => ({
        doc: r.item,
        score: r.score,
        ...(r.item.distance != null ? { distance: r.item.distance } : {})
      }))
  
    return { exactMatches, possibleMatches }
  }

function buildFingerprint(fields: Record<string, string>) {
  return Object.values(fields)
    .map(v => (v || '').toLowerCase().trim().replace(/[^\w\s]/g, ''))
    .join('|')
}

function pick(obj: any, keys: string[]) {
  return keys.reduce((acc, k) => ({ ...acc, [k]: obj[k] }), {})
}
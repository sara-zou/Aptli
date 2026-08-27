import { Job } from '../../models/job'
import { findPotentialDuplicates } from '../../utils/duplicateDetection'

export default defineEventHandler(async (event) => {
  await connectDB()
  const body = await readBody(event)

  return await findPotentialDuplicates({
    model: Job,
    candidate: {
      lat: body.lat,
      lng: body.lng,
      textFields: { name: body.name, description: body.description }
    },
    excludeId: body.excludeId,
    fuseKeys: ['name', 'description']
  })
})
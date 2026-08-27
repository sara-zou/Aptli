import { WorkOrder } from '../../models/workOrder'
import { findPotentialDuplicates } from '../../utils/duplicateDetection'

export default defineEventHandler(async (event) => {
  await connectDB()
  const body = await readBody(event)

  return await findPotentialDuplicates({
    model: WorkOrder,
    candidate: {
      lat: body.lat,
      lng: body.lng,
      textFields: { name: body.name, description: body.description }
    },
    fuseKeys: ['name', 'description']
  })
})
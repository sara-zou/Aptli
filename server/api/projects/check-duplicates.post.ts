import { Project } from '../../models/project'
import { findPotentialDuplicates } from '../../utils/duplicateDetection'

export default defineEventHandler(async (event) => {
  await connectDB()
  const body = await readBody(event)

  return await findPotentialDuplicates({
    model: Project,
    candidate: {
      textFields: { name: body.name, description: body.description }
    },
    excludeId: body.excludeId, 
    fuseKeys: ['name', 'description']
  })
})
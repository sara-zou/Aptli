import { Project } from '../../models/project'

export default defineEventHandler(async (event) => {
  await connectDB()
  const id = getRouterParam(event, 'id')
  await (Project.findByIdAndDelete as any)(id)
  return { success: true }
})
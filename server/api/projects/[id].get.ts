import { Project } from '../../models/project'

export default defineEventHandler(async (event) => {
  await connectDB()
  const id = getRouterParam(event, 'id')
  const project = await (Project.findById as any)(id)
  if (!project) throw createError({ statusCode: 404, message: 'Project not found' })
  return project
})
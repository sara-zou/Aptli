import { Project } from '../../models/project'

export default defineEventHandler(async (event) => {
  await connectDB()
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)
  const project = await (Project.findByIdAndUpdate as any)(id, body, { new: true })
  if (!project) throw createError({ statusCode: 404, message: 'Job not found' })
  return project
})
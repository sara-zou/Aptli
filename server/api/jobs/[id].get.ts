import { Job } from '../../models/job'

export default defineEventHandler(async (event) => {
  await connectDB()
  const id = getRouterParam(event, 'id')
  const job = await (Job.findById as any)(id)
  if (!job) throw createError({ statusCode: 404, message: 'Project not found' })
  return job
})
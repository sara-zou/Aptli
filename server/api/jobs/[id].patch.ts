import { Job } from '../../models/job'

export default defineEventHandler(async (event) => {
  await connectDB()
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)
  const job = await (Job.findByIdAndUpdate as any)(id, body, { new: true })
  if (!job) throw createError({ statusCode: 404, message: 'Job not found' })
  return job
})
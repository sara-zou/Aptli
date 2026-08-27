import { Job } from '../../models/job'

export default defineEventHandler(async (event) => {
  await connectDB()
  const id = getRouterParam(event, 'id')
  await (Job.findByIdAndDelete as any)(id)
  return { success: true }
})
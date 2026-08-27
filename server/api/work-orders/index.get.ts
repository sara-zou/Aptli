import { WorkOrder } from '../../models/workOrder'

export default defineEventHandler(async (event) => {
  await connectDB()
  const query = getQuery(event)
  const filter: Record<string, string> = {}
  if (query.jobId) filter.jobId = query.jobId as string
  if (query.projectId) filter.projectId = query.projectId as string
  return await (WorkOrder.find as any)(filter).sort({ createdAt: -1 })
})
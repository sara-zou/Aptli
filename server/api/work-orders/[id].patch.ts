import { WorkOrder } from '../../models/workOrder'

export default defineEventHandler(async (event) => {
  await connectDB()
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)
  const workOrder = await (WorkOrder.findByIdAndUpdate as any)(id, body, { new: true })
  if (!workOrder) throw createError({ statusCode: 404, message: 'Job not found' })
  return workOrder
})
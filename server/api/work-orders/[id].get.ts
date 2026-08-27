import { WorkOrder } from '../../models/workOrder'

export default defineEventHandler(async (event) => {
  await connectDB()
  const id = getRouterParam(event, 'id')
  const workOrder = await (WorkOrder.findById as any)(id)
  if (!workOrder) throw createError({ statusCode: 404, message: 'Project not found' })
  return workOrder
})
import { WorkOrder } from '../../models/workOrder'

export default defineEventHandler(async (event) => {
  await connectDB()
  const id = getRouterParam(event, 'id')
  await (WorkOrder.findByIdAndDelete as any)(id)
  return { success: true }
})
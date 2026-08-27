import { WorkOrder } from '../../models/workOrder'

export default defineEventHandler(async (event) => {
  await connectDB()
  const body = await readBody(event)
  return await WorkOrder.create(body)
})
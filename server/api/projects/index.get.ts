import { Project } from '../../models/project'

export default defineEventHandler(async () => {
  await connectDB()
  return await Project.find().sort({ createdAt: -1 })
})
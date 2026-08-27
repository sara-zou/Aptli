import { Project } from '../../models/project'

export default defineEventHandler(async (event) => {
  await connectDB()
  const body = await readBody(event)
  return await Project.create(body)
})
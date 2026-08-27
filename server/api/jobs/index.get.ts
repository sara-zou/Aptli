import { Job } from '../../models/job'
// interface for the query

export default defineEventHandler(async (event) => {
  // authentication
  await connectDB()
  const query = getQuery(event)
  const filter = query.jobId ? { jobId: query.jobId } : {}
  return await (Job.find as any)(filter).sort({ createdAt: -1 })
  // sorted by other things
})

// pagination
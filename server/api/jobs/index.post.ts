import { Job } from '../../models/job'
// interface for the body of the event

export default defineEventHandler(async (event) => {
  // authentication: logged in? and authorization: allowed permission?
  // csrf token
  // maybe check for duplicates here
  await connectDB() // can make it const
  const body = await readBody(event)
  return await Job.create(body)
})
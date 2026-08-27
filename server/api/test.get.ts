export default defineEventHandler(async (event) => {
    const db = event.context.cloudflare.env.aptlisara
    const { results } = await db.prepare('SELECT * FROM test').all()
    return results
  })



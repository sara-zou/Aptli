export default defineEventHandler(async (event) => {
    const db = event.context.cloudflare.env.aptlisara
    const body = await readBody(event)
    await db.prepare('INSERT INTO test (name) VALUES (?)').bind(body.name).run()
    return { success: true }
  })
//import {getUserId, validatePassword} from '../../utils/auth';
//** */
import { useDb } from '../../utils/db';
import type { H3Event } from 'h3';
import { eq } from 'drizzle-orm'

const getUserId = async (event:H3Event, username: string) => {
    const db = useDb(event)
    const [user] = await db.select({ id: usersTable.id })
                   .from(usersTable)
                   .where(eq(usersTable.name, username))

    if(!user){
        throw new Error("no user found")
    }
    return user.id
}

//** */
const validatePassword = async (event:H3Event, id:any, password:string) => {
    const db = useDb(event)
    const [user] = await db.select({ password: usersTable.password })
                   .from(usersTable)
                   .where(eq(usersTable.id, id))

    if(!user){
        throw new Error("no user found")
    }

    if (user.password===password) {
        return true
    }
    
    return false
}


export default defineEventHandler(async (event) => {

    /*const session = await getUserSession(event)
    if (!(session as any)?.user) throw createError({ statusCode: 401, statusMessage: 'Authentication required' })
    */
    const body = await readBody(event)
    const login = body.login
    const password = body.password

    const id = getUserId(event, login)
    const validatedPassword = validatePassword(event, id, password)

    if (!validatedPassword) {
        return {message:"bad password", code:302}
    }

    await setUserSession(event, {
        // User data
        user: {
          login
        },
        // Private data accessible only on server/ routes
        secure: {
          apiToken: '1234567890'
        },
        // Any extra fields for the session data
        loggedInAt: new Date()
      })
      
    return {message:"good password", code:200}


})
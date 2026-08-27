//import {getUserId, validatePassword} from '../../utils/auth';
//** */
import { useDb } from '../../utils/db';
import type { H3Event } from 'h3';
import { eq } from 'drizzle-orm'
import { usersTable } from '../../utils/schemas/auth';

const getUserId = async (event:H3Event, username: string) => {
    const db = useDb(event)
    const [user] = await db.select({ id: usersTable.id })
                   .from(usersTable)
                   .where(eq(usersTable.name, username))

    if(!user){
        throw createError({ statusCode: 401, statusMessage: 'No user found' })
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

    if (!login || !password) {
        throw createError({ statusCode: 400, statusMessage: 'Username and password required' })
      }

    const id = await getUserId(event, login)
    const validatedPassword = await validatePassword(event, id, password)

    if (!validatedPassword) {
        throw createError({ statusCode: 401, statusMessage: 'Invalid username or password' })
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
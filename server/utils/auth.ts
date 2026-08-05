//** */
import { useDb } from './db';
import type { H3Event } from 'h3';
import { eq } from 'drizzle-orm'

export const getUserId = async (event:H3Event, username: string) => {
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
export const validatePassword = async (event:H3Event, id:any, password:string) => {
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

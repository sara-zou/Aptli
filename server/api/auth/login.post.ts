import {getUserId, validatePassword} from '../../utils/auth.ts';


export default defineEventHandler(async (event) => {

    /*const session = await getUserSession(event)
    if (!(session as any)?.user) throw createError({ statusCode: 401, statusMessage: 'Authentication required' })
    */
    const body = await readBody(event)
    const login = body.login
    const password = body.password

    const id = getUserId(login)
    const validatedPassword = validatePassword(id, password)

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
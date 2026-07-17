import 'dotenv/config';
import { drizzle } from 'drizzle-orm/libsql';
import type { H3Event } from 'h3';
import * as schema from './schemas/auth.ts';

export const useDb = (event:H3Event) => {
    const d1 = event.context.cloudFlare?.env?.aptlisara
    if (!d1) {
        throw new Error("no d1")
    }
    return drizzle(d1, { schema })
}

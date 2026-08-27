import 'dotenv/config';
import { drizzle } from 'drizzle-orm/d1';
import type { H3Event } from 'h3';
import * as schema from './schemas/auth';

import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'

export const useDb = (event:H3Event) => {
    const d1 = event.context.cloudflare?.env?.aptlisara
    if (!d1) {
        throw new Error("no d1")
    }
    return drizzle(d1, { schema })
}


// connect to mongo
let isConnected = false
let mongod: MongoMemoryServer | null = null

export async function connectDB() {
  if (isConnected) return

  mongod = await MongoMemoryServer.create({
    instance: {
      dbName: 'duplication-demo',
    }
  })

  const uri = mongod.getUri()
  await mongoose.connect(uri)
  isConnected = true
  console.log('[db] Connected to in-memory MongoDB at', uri)
}
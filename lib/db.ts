import mongoose, { Mongoose } from 'mongoose';

type Cached = { conn: Mongoose | null; promise: Promise<Mongoose> | null };

declare global {
  // eslint-disable-next-line no-var
  var __mongoose: Cached | undefined;
}

const globalCache: Cached = global.__mongoose ?? { conn: null, promise: null };
if (!global.__mongoose) global.__mongoose = globalCache;

export async function connectToDB(): Promise<Mongoose> {
  if (globalCache.conn) return globalCache.conn;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set');

  if (!globalCache.promise) {
    globalCache.promise = mongoose.connect(uri, {
      dbName: process.env.MONGODB_DB || undefined,
    });
  }
  globalCache.conn = await globalCache.promise;
  return globalCache.conn;
}

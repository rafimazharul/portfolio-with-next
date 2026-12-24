import { MongoClient, type Db } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const DB_NAME = (process.env.MONGODB_DB || "rafi_portfolio").trim();

export function isMongoConfigured(): boolean {
  return Boolean((process.env.MONGODB_URI ?? "").trim());
}

export async function getMongoClient(): Promise<MongoClient | null> {
  const uri = (process.env.MONGODB_URI ?? "").trim();
  if (!uri) return null;

  if (!globalThis._mongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    globalThis._mongoClientPromise = client.connect().catch((err) => {
      globalThis._mongoClientPromise = undefined;
      throw err;
    });
  }

  return globalThis._mongoClientPromise;
}

export async function getDb(): Promise<Db | null> {
  const client = await getMongoClient();
  if (!client) return null;
  return client.db(DB_NAME);
}

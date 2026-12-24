import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Missing MONGODB_URI environment variable");

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const client = new MongoClient(uri);
const clientPromise = global._mongoClientPromise ?? client.connect();
if (process.env.NODE_ENV !== "production") global._mongoClientPromise = clientPromise;

export async function getDb(): Promise<Db> {
  const connected = await clientPromise;
  return connected.db(process.env.MONGODB_DB_NAME || "christmas_gifts");
}

export async function ensureIndexes() {
  const db = await getDb();
  await Promise.all([
    db.collection("users").createIndex({ email: 1 }, { unique: true }),
    db.collection("users").createIndex({ phone: 1 }, { unique: true, sparse: true }),
    db.collection("transactions").createIndex({ reference: 1 }, { unique: true }),
    db.collection("spins").createIndex({ userId: 1, createdAt: -1 }),
    db.collection("deposits").createIndex({ providerReference: 1 }, { unique: true, sparse: true }),
    db.collection("withdrawals").createIndex({ userId: 1, createdAt: -1 })
  ]);
}

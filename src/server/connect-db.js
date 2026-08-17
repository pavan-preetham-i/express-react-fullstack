import { MongoClient } from 'mongodb';
import { MemoryDB } from './memory-db';

const url = process.env.MONGODB_URI || `mongodb://localhost:27017/organizer`;
const useMemoryDb = process.env.USE_MEMORY_DB === 'true';
let db = null;

export async function connectDB(){
    if (db) return db;

    if (useMemoryDb) {
        db = new MemoryDB();
        return db;
    }

    try {
        let client = await MongoClient.connect(url, { useNewUrlParser: true, useUnifiedTopology: true });
        db = client.db();
        return db;
    } catch (error) {
        if (process.env.NODE_ENV === 'production') {
            console.warn('MongoDB unavailable, using in-memory database:', error.message);
            db = new MemoryDB();
            return db;
        }
        throw error;
    }
}

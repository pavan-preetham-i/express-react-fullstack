function matches(doc, query = {}) {
    return Object.entries(query).every(([key, value]) => {
        if (value && typeof value === 'object' && !Array.isArray(value) && value.$in) {
            return value.$in.includes(doc[key]);
        }
        return doc[key] === value;
    });
}

class MemoryCollection {
    constructor() {
        this.docs = [];
    }

    async findOne(query) {
        return this.docs.find(doc => matches(doc, query)) || null;
    }

    async insertOne(doc) {
        this.docs.push(doc);
        return { insertedId: doc.id };
    }

    async insertMany(docs) {
        this.docs.push(...docs);
        return { insertedCount: docs.length };
    }

    async updateOne(query, update) {
        const doc = this.docs.find(item => matches(item, query));
        if (doc && update && update.$set) {
            Object.assign(doc, update.$set);
        }
        return { matchedCount: doc ? 1 : 0 };
    }

    find(query) {
        const result = this.docs.filter(doc => matches(doc, query));
        return {
            toArray: async () => result
        };
    }
}

export class MemoryDB {
    constructor() {
        this.collections = {};
    }

    collection(name) {
        if (!this.collections[name]) {
            this.collections[name] = new MemoryCollection();
        }
        return this.collections[name];
    }
}

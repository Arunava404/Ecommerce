import mongoose from "mongoose";

let cached = globalThis._mongooseCache;
if (!cached) {
    cached = globalThis._mongooseCache = { conn: null, promise: null };
}

const connectDB = async () => {
    if (mongoose.connection.readyState === 1 && cached.conn) {
        return cached.conn;
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not defined in environment variables");
    }

    if (mongoose.connection.readyState !== 2) {
        cached.promise = null;
    }

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(process.env.MONGO_URI, {
                dbName: "ecommerce",
                bufferCommands: false,
            })
            .then((mongooseInstance) => {
                console.log("MongoDB connected");
                return mongooseInstance;
            })
            .catch((error) => {
                cached.promise = null;
                throw error;
            });
    }

    try {
        cached.conn = await cached.promise;
        return cached.conn;
    } catch (error) {
        cached.promise = null;
        throw error;
    }
};

export default connectDB;

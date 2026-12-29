import "server-only";
import mongoose, { Schema } from "mongoose";

// Reuse one connection across hot reloads in dev.
const cached = globalThis as unknown as { mongoose?: Promise<typeof mongoose> };

export function connectDb() {
    if (!process.env.MONGODB_URI) throw new Error("Add MONGODB_URI to .env.local");
    cached.mongoose ??= mongoose.connect(process.env.MONGODB_URI);
    return cached.mongoose;
}

const itemSchema = new Schema(
    {
        id: Number,
        title: String,
        url: String,
        repo: String,
        stage: { type: String, enum: ["saved", "working", "pr-opened", "merged"] },
        note: String,
        savedAt: String,
    },
    { _id: false },
);
// One document per signed-in user holds their whole tracker.
const trackerSchema = new Schema({
    userId: { type: String, required: true, unique: true },
    login: { type: String, unique: true },
    items: [itemSchema],
});
//MERN mein iski zaroorat nahi padti thi, kyunki nodemon har save par poora server restart karta hai, 
// to Mongoose sab bhool jata hai. Next.js server chalu rakhta hai aur sirf badla hua code dobara chalata hai.
export const Tracker = mongoose.models.Tracker ?? mongoose.model("Tracker", trackerSchema);
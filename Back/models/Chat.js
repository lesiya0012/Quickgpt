import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    name: {type: String, default: "New Chat"},
    messages:[
        {
            role:{type: String, enum:["user", "assistant"]},
            content: String,
        },
    ],
    updatedAt: {type: Date, default: Date.now},

})
export default mongoose.model("Chat",chatSchema);
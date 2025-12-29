import mongoose, { Schema } from "mongoose"

const expenseSchema = new mongoose.Schema({
    title : {type: String, default: "Unknown Expense"},
    amount : {required: true, type: Number},
    type: {type: String, enum: ["income", "expense"], required: true, lowercase: true},
    user: {type: Schema.Types.ObjectId, ref: "User", required: true}
},
{timestamps: true})

const Expense = mongoose.model("Expense", expenseSchema)

export default Expense
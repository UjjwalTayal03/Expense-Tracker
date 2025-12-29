import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import Expense from "../models/expense.js"
import User from "../models/user.js"
import { deleteModel } from "mongoose"

const router = express.Router()

router.post("/",authMiddleware, async (req, res) => {
    try {
        const {title, amount, type} = req.body

        if(!amount && (type === "income" || type === "expense"))
            return res.status(401).json({message: "Insufficient Information"})

        const expense = await Expense.create({
            title,
            amount,
            type,
            user: req.user.id
        })

        res.status(201).json({message: "Expense created successfully", expense})

    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

router.get("/", authMiddleware, async (req, res) => {
    try {
        const expenses = await Expense.find({user: req.user.id})

        return res.json({expenses})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

router.delete("/:id",authMiddleware, async (req, res) => {
    try {
        const deleted = await Expense.findOneAndDelete({user: req.user.id, _id: req.params.id})
        if(!deleted)
            return res.status(401).json({message: "No such expense exists"})

        res.status(201).json({message: "Expense deleted successfully", deleted})
    } catch (err) {
        res.status(500).json({message: err.message})
    }
})

export default router
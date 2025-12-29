import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import Expense from "../models/expense.js";
import mongoose from "mongoose";

const router = express.Router();

router.get("/monthly", authMiddleware, async (req, res) => {
    try {
        const analytics = await Expense.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id)
                }
            },
            {
                $group: {
                    _id: {
                        year: { $year: "$createdAt" },
                        month: { $month: "$createdAt" }
                    },
                    totalIncome: {
                        $sum: {
                            $cond: [
                                { $eq: ["$type", "income"] },
                                "$amount",
                                0
                            ]
                        }
                    },
                    totalExpense: {
                        $sum: {
                            $cond: [
                                { $eq: ["$type", "expense"] },
                                "$amount",
                                0
                            ]
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    year: "$_id.year",
                    month: "$_id.month",
                    totalIncome: 1,
                    totalExpense: 1,
                    balance: {
                        $subtract: ["$totalIncome", "$totalExpense"]
                    }
                }
            }
        ]);

        res.status(200).json(analytics);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;

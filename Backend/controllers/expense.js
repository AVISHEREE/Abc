const ExpenseSchema = require("../models/expenseModel")


exports.addExpense = async (req, res) => {
    const {title, amount, category, description, date}  = req.body

    try {
        //validations
        if(!title || !category || !description || !date || !amount){
            return res.status(400).json({message: 'All fields are required!'})
        }
        
        // Convert amount to number and validate
        const numAmount = parseFloat(amount);
        if(isNaN(numAmount) || numAmount <= 0){
            return res.status(400).json({message: 'Amount must be a positive number!'})
        }

        const expense = ExpenseSchema({
            title,
            amount: numAmount,
            category,
            description,
            date
        })

        await expense.save()
        res.status(200).json({message: 'Expense Added'})
    } catch (error) {
        console.error('Error adding expense:', error);
        res.status(500).json({message: 'Server Error', error: error.message})
    }
}

exports.getExpense = async (req, res) =>{
    try {
        const expenses = await ExpenseSchema.find().sort({createdAt: -1})
        res.status(200).json(expenses)
    } catch (error) {
        res.status(500).json({message: 'Server Error'})
    }
}

exports.deleteExpense = async (req, res) =>{
    const {id} = req.params;
    ExpenseSchema.findByIdAndDelete(id)
        .then((expense) =>{
            res.status(200).json({message: 'Expense Deleted'})
        })
        .catch((err) =>{
            res.status(500).json({message: 'Server Error'})
        })
}
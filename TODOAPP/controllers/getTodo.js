const Todo = require("../models/Todo");

const getTodo = async (req, res) => {
    try {
        const todos = await Todo.find({});
        res.status(200).json({
            success: true,
            message: "Entire Todos fetched successfully",
            data: todos,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: err.message,
        });
    }
};

const getTodoById = async (req, res) => {
    try {
        const id = req.params.id;
        const todo = await Todo.findById({ _id: id });
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found with given ID",
            });
        }
        res.status(200).json({
            success: true,
            message: `Todo ${id} fetched successfully with given ID`,
            data: todo,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: err.message,
        });
    }
};

module.exports = { getTodo, getTodoById };



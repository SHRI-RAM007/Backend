const Todo = require("../models/Todo");

const updateTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const { title, description } = req.body;
        const todo = await Todo.findByIdAndUpdate(
            id,
            { title, description, updatedAt: Date.now() },
            { new: true }
        );
        res.status(200).json({
            success: true,
            message: `Updated successfully`,
            data: todo
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: err.message,
        });
    }
}

module.exports = updateTodo;
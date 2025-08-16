const Todo = require("../models/Todo");

const deleteTodo = async (req, res) => {
    try {
        const id = req.params.id;
        await Todo.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: ` todo deleted successfully`,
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

module.exports = deleteTodo;
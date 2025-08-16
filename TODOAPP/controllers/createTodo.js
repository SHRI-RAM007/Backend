const Todo = require("../models/Todo");
 
const createTodo = async (req, res) => {
    try {
        const { title, description } = req.body;
        const response = await Todo.create({ title, description });
        res.status(200).json({
            success: true,
            message: "Todo created successfully",
            data: response
        });
    }
    catch(err) {
        console.error(err);
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: err.message
        });
        
    }
}

module.exports = createTodo;
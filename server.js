const express = require('express');
const { title } = require('process');
const app = express();
const PORT = 3000;

let todos = [
    {
        id: 1,
        title: 'Belajar Express.js',
        completed: false
    }
];

app.use(express.json());

app.get('/todos', (req, res) => {
    res.json(todos);
});

app.post('/todos', (req, res) => {
    const newID = todos.length > 0 ? todos[todos.length - 1].id + 1 : 1;
    const newTitle = req.body.title;
    const newTodo = {
        id: newID,
        title: newTitle,
        completed: false
    }
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.get('/todos/:id', (req, res) => {
    const todoId = parseInt(req.params.id);
    const findID = todos.find(todo => {
        return todo.id === todoId;
    });
    if(!findID){
        res.status(404).send("Error, Bad Request!");
    } else {
        res.json(findID);
    }
});

app.put('/todos/:id', (req,res) => {
    const todoId = parseInt(req.params.id);
    const updatedData = req.body;

    const todoIndex = todos.findIndex(todo => {
        return todo.id === todoId;
    })

    if (todoIndex === -1){
        res.status(404).send("Data Not Found.");
    } else {
        const currTodo = todos[todoIndex];
        todos[todoIndex] = {...currTodo, ...updatedData};
        res.json(todos[todoIndex]);
    }
});

app.delete('/todos/:id', (req, res) => {
    const todoId = parseInt(req.params.id);

    const todoIndex = todos.findIndex(todo => todo.id === todoId);

    if(todoIndex === -1){
        res.status(404).send("Data not Found.");
    } else {
        todos = todos.filter(todo => todo.id !== todoId);
        res.sendStatus(204);
    }
});

app.listen(PORT, () => {
    console.log(`Server Berjalan pada http://localhost:${PORT}/todos`);
});
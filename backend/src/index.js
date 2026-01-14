
const express = require('express');
const app = express();

app.use(express.json());

const cors = require('cors');
app.use(cors());

const PORT = process.env.PORT || 5000;

const mockUsers = [
    {id:1, username: "suha", displayName: "Suha" },
    {id:2, username: "nethra", displayName: "Nethra" },
    {id:3, username: "erina", displayName: "Erina" },

]

app.get("/", (request, response) => {
    //response.send("Hello, World!");
    response.status(201).send({msg: "Hello, World!"});
});

app.get('/api/users', (request, response) => {
    console.log(request.query);
    const { 
        query : {filter, value},
    } = request;

    if (filter && value) 
        return response.send(
            mockUsers.filter((user) => user[filter].includes(value))
    );
    return response.send(mockUsers);
});

app.post('/api/users', (request, response) => {
    console.log(request.body);
    const {body} = request;
    const newUser = {id:mockUsers[mockUsers.length -1].id + 1, ...body};
    mockUsers.push(newUser);
    return response.status(201).send(newUser);
});


app.get('/api/users/:id', (request, response) => {
    console.log(request.params);
    const parsedId = parseInt(request.params.id);
    console.log(parsedId);
    if (isNaN(parsedId)) 
        return response.status(400).send({msg: "Bad Request. Invalid ID."});
    const findUser = mockUsers.find((user) => user.id === parsedId);
    if (!findUser) return response.sendStatus(404);
    return response.send(findUser);
});

app.use('/register', require('./register'));
app.use('/auth', require('./auth'));
app.use('/post', require('./post'));
app.use('/uploads', express.static('uploads'));



app.listen(PORT, () => {
    console.log(`Running on PORT ${PORT}`);
});

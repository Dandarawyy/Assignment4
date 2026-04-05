import express from 'express';  
const app = express();
app.use(express.json());
import fs from 'fs';        
let data=fs.readFileSync('users.json');
data=JSON.parse(data);



// 1) Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)

app.post('/add-users',(req,res)=>{
    const newUser=req.body;
    console.log(newUser);
    const emailExists = data.find(user => user.email === newUser.email);
    if (emailExists) {
        return res.status(400).json({message: 'Email already exists'});
    }
    data.push(newUser);
    fs.writeFileSync('users.json', JSON.stringify(data));
    res.json({message:'User added successfully'});
    
});

// 2) Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params.
app.put('/update-users/:id', (req, res) => {
    let {id} = req.params;
    id = parseInt(id);
    let {name, age, email} = req.body;

    let userIndex = data.find(user => user.id === id);
    if (!userIndex) {
        return res.status(404).json({message: 'User not found'});
    }

    userIndex.name=name;
    userIndex.age=age;
    userIndex.email=email;

    fs.writeFileSync('users.json', JSON.stringify(data));
    res.json({message: 'User updated successfully'});
});

// 3) Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params.
app.delete('/delete-users/:id', (req, res) => {
    let {id} = req.params;
    id = parseInt(id);
    const userIndex = data.findIndex(user => user.id === id);
    if (!userIndex) {
        return res.status(404).json({message: 'User not found'});
    }
    data.splice(userIndex, 1);
    fs.writeFileSync('users.json', JSON.stringify(data));
    res.json({message: 'User deleted successfully'});
});

// 4) Create an API that gets a user by their name. The name will be provided as a query parameter.
app.get('/get-users', (req, res) => {
    const {name} = req.query;
    const user = data.find(user => user.name === name);
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    res.json(user);
});

// 5) Create an API that gets all users from the JSON file.
 app.get('/users', (req, res) => {
    res.json(data);
});

// 6) Create an API that filters users by minimum age.

app.get('/filter-users', (req, res) => {
    const {minAge} = req.query;
    const filteredUsers = data.filter(user => user.age > parseInt(minAge));
    if(!filteredUsers){
        return res.status(404).json({message: 'No users found with the specified minimum age'});
    }
    res.json(filteredUsers);

});


//7) Create an API that gets User by ID.
app.get('/get-users/:id', (req, res) => {
    let {id} = req.params;
    id = parseInt(id);
    const user = data.find(user => user.id === id);
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    res.json(user);
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
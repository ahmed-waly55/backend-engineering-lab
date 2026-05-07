import express from 'express';
import connectDB from './config/db';
import itemRoutes from './routes/itemRoutes';
import errorHandler from './middlewares/errorHandler';



const app = express();

app.use(express.json()); // Middleware to parse JSON bodies
app.use(errorHandler); // Middleware to handle errors

// @DS Use item routes for /api/items endpoint
app.use('/api/items', itemRoutes); 

// Connect to MongoDB
connectDB();

/* 
app.get('route'), callback function
route: the path to which the request is made
callback function: a function that is executed when the route is accessed. It takes two parameters: req (the request object) and res (the response object).

*/

app.get('/', (req:express.Request, res:express.Response)=>{
    res.send('Hello, World!');
})

const PORT = 3000;

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})

// EndPoint 

// GET /users - Get a list of users
// POST /users - Create a new user
// GET /users/:id - Get a user by ID
// PUT /users/:id - Update a user by ID
// DELETE /users/:id - Delete a user by ID

// NOSQL => MongoDB, Cassandra, Redis
// ORM (Object-Relational Mapping) => Mongoose, Sequelize, TypeORM
// Database => MongoDB, MySQL, PostgreSQL, SQLite

// SQL => MySQL, PostgreSQL, SQLite
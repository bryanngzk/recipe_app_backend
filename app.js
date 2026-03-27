//import express library
import express from 'express'

//set up express and configure to use JSON when dealing with requests
const app = express()
app.use(express.json());

// Import Body parser, which will help us read any data sent via POST
import bodyParser from "body-parser"

//import mongoose
import mongoose from 'mongoose';
//get the database from the config file
import config from './config/default.json' with { type: "json" };

// Import the Models, the seed data arrays, and the password hasher
import Recipe from './models/recipeModel.js';
import User from './models/userModel.js';
import { recipesData, usersData } from './seed.js';
import { hashPassword } from './controllers/userController.js';

// Configure bodyparser to handle post requests
app.use(bodyParser.urlencoded({
    extended: true
}));
app.use(bodyParser.json())

// Import routes after bodyParser has been initialised.
// Here is where we link to our api-routes.js file.
import apiRoutes from "./routes/api-routes.js"
// Tell the app to use the routes we define in the api-routes.js file.
app.use('/api', apiRoutes);

//connect to mongoose and set connection variable
mongoose.connect(config.DBHost, { dbName: 'mobileapi' })
    .then(async () => {
        console.log("DB Connected");

        // Pre-populate the database if it is currently empty
        const count = await Recipe.countDocuments();
        if (count === 0) {
            await Recipe.insertMany(recipesData);
            console.log("Successfully pre-populated the database with recipes from the JS array!");
        }

        // Pre-populate users db if the collection is empty
        const userCount = await User.countDocuments();
        if (userCount === 0) {
            const hashedUsers = usersData.map(user => ({
                username: user.username,
                password: user.password 
            }));
            await User.insertMany(hashedUsers);
            console.log("Successfully pre-populated the database with users!");
        }
    })
    .catch(err => {
        console.error("Error connecting DB or seeding data:", err);
    });

/*--- This is the end of the new code ---*/
//set up the port number. Defaults to 3000 when we are not using a cloud platform
const PORT = process.env.PORT || 3000

//start listening for connections
app.listen(PORT, () => {
console.log("Server Listening on PORT:", PORT);
});
//configure how to deal with someone visiting /status
app.get("/status", (request, response) => {
    const status = {
        "Status": "Running"
    };
    response.send(status);
});

export default app

process.env.NODE_ENV = 'test';
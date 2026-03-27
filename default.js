//import mongoose
import mongoose from 'mongoose';
//get the database from the config file
import config from './config/default.json' with { type: "json" };

let db = ""
//check the environment variable and change the collection name accordingly
if (process.env.NODE_ENV === 'test') {
    db = "TestRestApi";
} else {
    db = "RestApi";
}
let uri =
    "mongodb+srv://<your_username>:<your_password>@restapi.ia7ka.mongodb.net/?retryWrites=true&w=majority&appName="+db;

    export default uri;


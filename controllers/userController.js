//needed for web token authentication
import jwt from 'jsonwebtoken';
import config from '../config/auth.config.js';

import User from '../models/userModel.js'
import Bcrypt from 'bcryptjs';
/**
* Handle login user action, when a user visits /login with a POST
* @param req - the form data sent with the request
* @param res - the result to send back to the user
*/
export const login = function(req,res){
//normally we look for the user in a database here
//check login details, return token if they are logged in
//     if(req.body.username != "test"){
//         return res.status(401).send({message: "user not found."});
//     }

//     if(req.body.password == "test"){
// //generate a token which the user can use in future API calls
// //in a proper implementation, the secret key would be kept in a separate file!
//         var token = jwt.sign({id:req.body.username},config.secret, {expiresIn:86400});
//         res.status(200).send({message:"Login successful", accessToken:token})
//     }else{
//         return res.status(401).send({message:"Invalid password"});
//     }
User.findOne({username:req.body.username}).then(user => {
//check login details, return token if they are logged in
    if(!user){
        return res.status(401).send({message: "user not found."});
    }
    if(Bcrypt.compareSync(req.body.password, user.password)){
        var token = jwt.sign({id:req.body.username}, config.secret, {expiresIn:86400});
        res.status(200).send({message:"Login successful", accessToken:token})
    }else{
    //if we found a user, but password is invalid, return message.
    return res.status(401).send({message:"Invalid password"});
    }
    }).catch(err => {
    console.log("unspecified error");
    console.log(err);
    res.status(500).send(err);
    });
}   

export const admin = function(req,res){
//we could do something here, like get all the users from the database and
//add them to the JSON being returned
    res.status(200).json({
        status: "success",
        message: "Admin area reached successfully"
    })
}

/**
* Take a plain text password and hash it so that is can be sent to the database
* @param password - the plaintext password that requires hashing
*/

export const hashPassword = function(password){
//needed for web token authentication
    const saltRounds=10;
    return Bcrypt.hashSync(password, saltRounds)
}

export default { hashPassword };
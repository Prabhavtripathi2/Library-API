const express = require("express");
const router = express.Router();
const users = require("../data/users");
const bcrypt = require("bcryptjs");

router.post("/register", async(req,res) =>{
    const { name, email, password} = req.body;
     if(!name || !email || !password){
       return res.status(400).json({message: "Please provide name, email and password"});
     }
     const existingUser = users.find(user => user.email === email);
     if(existingUser){
         return res.status(409).json({message: "User already exists"});
     }

     const hashedPassword = await bcrypt.hash(password,10);
     const newUser = {
        id: users.length+1,
        name,
        email,
        password: hashedPassword
     }
     users.push(newUser);
     res.status(201).json({
       message: "User registered successfully",
       user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email
       }
     });
     
    
});

 module.exports = router;
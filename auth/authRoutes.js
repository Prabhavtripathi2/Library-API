const express = require("express");
const router = express.Router();
const users = require("../data/users");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const jwtSecret = process.env.JWT_SECRET;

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
        password: hashedPassword,
        role: "user"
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

router.post("/login", async(req,res) =>{
   const { email, password} = req.body;
   if(!email || !password){
     return res.status(400).json({message: "Please provide valid email and password"});
   }
   const user = users.find(user => user.email === email);
   if(!user){
    return res.status(401).json({message: "Invalid email or password"});
   }
  //  Compare the paassword here using bcrypt.compare
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
      return res.status(401).json({message: "Invalid email or password"});
    }
    // Genrate a JWT Token here using jwt.sign
    const token = jwt.sign(
      {id: user.id, email: user.email, role: user.role},
      jwtSecret,
      {expiresIn: "1h"}
    );
    // send the token in the response.
    res.status(200).json({
       message: "Login Successful",
       token
    });
});



 module.exports = router;
 // API ke andar kya hongaor kaise  honga uska kaam 
 
 const userModel = require("../model/user.model")
 const jwt = require("jsonwebtoken");

 async function registercontroler(req, res){
    const {username , password} = req.body;
    const existingUser = await userModel.findOne({
      username
    })
  if(existingUser){
    return res.status(409).json({
      message: "username already exists"
    })
  }

     const users = await userModel.create({
        username, password
     })

     const token = jwt.sign({
      id:users._id,
     }, process.env.JWT_SECRET)

   res.cookie("token", token);
     res.status(201).json({
        message: "user created successfully",
        users
     })
 }
 
 async function Logincontroler(req, reg){
    const {username , password} = req.body;

    const user =  await userModel.findOne({
        username 
    })
    if(!user){
       return res.status(401).json({
            message: "invalid username"
        })
    }
    const ispasswordvalid = user.password === password;
       if(!ispasswordvalid){
        return res.status(401).json({
            message: "invalid password"
        })
       }
       const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)
       
       res.cookie("token" , token);
        res.status(200).json({
            message: "login successfully",
            user : {
                username: user.username,
                id: user._id
            }
        })
    }
 

 module.exports = {
    registercontroler, 
    Logincontroler
}
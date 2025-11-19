import bcrypt from "bcrypt"
import prisma from "../lib/prisma.js"
import jwt from "jsonwebtoken"

export const register = async (req,res)=>{
    const {username,email,password}=req.body
    try{
        const existingUser = await prisma.user.findFirst({
            where: {
              OR: [
                { email: email },
                { username: username }
              ]
            }
          })
          if (existingUser) {
            // Return a response if the user already exists
            return res.status(400).json({ message:"User already exists"});
          }

        const saltrounds=10
        const hashedPassword= await bcrypt.hash(password,saltrounds)
        const newUser=await prisma.user.create({
            data:{
                username,
                email,
                password:hashedPassword,
            }
        })
        //Return a response if the user logins succesfully
        res.status(201).json({message:"registered successfully"})
    }catch(err){
        res.status(500).json({message:"failed to register"})
    }

}

export const login = async (req,res)=>{
    const {email,password}=req.body
    try{
        const user=await prisma.user.findUnique({
            where:{email}
        })
        if (!user){
            return res.status(401).json({message:"user doesn't exist"})
        }
        const isPasswordValid=await bcrypt.compare(password,user.password)
        if (!isPasswordValid){
            return res.status(401).json({message:"invalid Password"})
        }
        //res.setHeader("Set-Cookie","cookie="+"Iamin").json("success")
        const token=jwt.sign(
            {
                id:user.id,
                isAdmin:true,
            },
            process.env.JWT_KEY,
            {expiresIn:1000*60*60*24})
        //separate password from user info
        const {password:userPassword, ...userInfo} = user
        res.cookie("token",token,{
                httpOnly:true,
                secure:true,
                maxAge:1000*60*60*24,
                sameSite:"none",
            }
            ).json(userInfo)
    }catch(err){
        console.log(err)
        res.status(500).json({message:"failed to login"})
    }
}

export const logout = (req,res)=>{
    res.clearCookie("token").status(200).json({message:"loged out successfully"})
}
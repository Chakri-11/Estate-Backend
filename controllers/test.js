import jwt from "jsonwebtoken"

export const shouldBeloggedIn = async (req,res)=>{
    console.log(req.userId)
    res.status(200).json({message:"You are Authenticated"})

}

export const shouldBeAdmin = async (req,res)=>{
    const token=req.cookies.token
    if(!token){
        return res.status(401).json({message:"Not Authenticated"})
    }
    jwt.verify(token,process.env.JWT_KEY,async (err,payload)=>{
        if(err){
            return res.status(403).json({message:"Token is not Valid"})
        }
        if(payload.isAdmin){
            return res.status(403).json({message:"You are Authorized"})
        }
    })
    res.status(200).json({message:"You are Authenticated"})

}
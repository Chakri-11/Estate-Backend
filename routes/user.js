import express from "express"
import { getUsers,getUser,updateUser,deleteUser,savePost,profilePosts } from "../controllers/user.js"
import { verifyToken } from "../middlewares/verify.js"

const userRouter = express.Router()

userRouter.get("/",getUsers)
//userRouter.get("/:id",verifyToken,getUser)
userRouter.put("/:id",verifyToken,updateUser)
userRouter.delete("/:id",verifyToken,deleteUser)
userRouter.post("/save",verifyToken,savePost)
userRouter.get("/profilePosts",verifyToken,profilePosts)

export default userRouter
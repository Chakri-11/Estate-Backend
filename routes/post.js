import express from 'express'
import { verifyToken } from '../middlewares/verify.js'
import { getPost,getPosts,addPost,updatePost,deletePost } from '../controllers/post.js'

const PostRouter = express.Router()

PostRouter.get("/",getPosts)
PostRouter.get("/:id",verifyToken,getPost)
PostRouter.post("/",verifyToken,addPost)
PostRouter.put("/:id",verifyToken,updatePost)
PostRouter.delete("/:id",verifyToken,deletePost)


export default PostRouter


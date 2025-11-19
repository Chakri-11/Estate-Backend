import express from "express"
import { shouldBeAdmin, shouldBeloggedIn } from "../controllers/test.js"
import { verifyToken } from "../middlewares/verify.js"

const testRouter=express.Router()

testRouter.get("/should-be-logged-in",verifyToken,shouldBeloggedIn)
testRouter.get("/should-be-logged-in",shouldBeAdmin)

export default testRouter
import express from "express"
import authRoute from "./routes/auth.js";
import testRoute from "./routes/test.js"
import userRoute from "./routes/user.js";
import postRoute from "./routes/post.js"
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
const port = 7300;

app.use(cors({
  origin : process.env.CLIENT_URL,
  credentials : true
}
))
app.use(express.json())
app.use(cookieParser())

app.use('/api/auth',authRoute)
app.use('/api/test',testRoute)
app.use('/api/users',userRoute)
app.use('/api/posts',postRoute)

app.listen(port, () => {
  console.log(`app listening at http://localhost:${port}`);
});

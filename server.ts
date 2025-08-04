import express, { request, Request, Response } from "express"
import { config } from 'dotenv'
import { router } from "./src/routers"
import session from "express-session"
config()

const app = express()

app.use(session({
  secret: 'your_secure_secret', // change in production
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // true if using https
  }
}
))
app.use(express.json());
app.use(router) 
const port = parseInt(process.env.PORT as string) || 5500
app.listen(port, () => {
    console.log("Our server is running 🔥🔥🔥🔥🔥🔥 ")
})

export {app}
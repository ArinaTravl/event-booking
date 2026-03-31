import express from "express"
import userRoutes from "./routes/user.routes"

const app = express()

app.use(express.json())

app.use("/api/users", userRoutes)

app.listen(3001, () =>
{
    console.log("User Service запущен на порту 3001")
})
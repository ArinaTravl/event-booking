import express from "express"
import eventRoutes from "./routes/event.routes.js"

const app = express()

app.use(express.json())

app.use("/api/events", eventRoutes)

app.listen(3002, () =>
{
    console.log("Event Service запущен на порту 3002")
})
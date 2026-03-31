import { Router } from "express"
import { Event } from "../models/event.js"
import { redisClient } from "../config/redis.js"

const router = Router()

let events: Event[] = []

router.post("/", async (req, res) =>
{
    const { title, description, availableSeats } = req.body

    const newEvent: Event =
    {
        id: Date.now().toString(),
        title,
        description,
        availableSeats
    }

    events.push(newEvent)

    await redisClient.del("events")

    res.json(newEvent)
})

router.get("/", async (req, res) =>
{
    const cached = await redisClient.get("events")

    if (cached)
    {
        return res.json(JSON.parse(cached))
    }

    await redisClient.set("events", JSON.stringify(events))

    res.json(events)
})

export default router
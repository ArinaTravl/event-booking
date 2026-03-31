import { Router } from "express"
import { User } from "../models/user"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { authMiddleware } from "../middleware/auth"
import { adminMiddleware } from "../middleware/admin"

const router = Router()

router.post("/register", async (req, res) =>
{
    try
    {
        const { email, password, role } = req.body

        if (!email || !password)
        {
            return res.status(400).json({ message: "Нет данных" })
        }

        const existingUser = await User.findOne({ email })

        if (existingUser)
        {
            return res.status(400).json({ message: "Пользователь уже есть" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            email,
            password: hashedPassword,
            role: role || "user"
        })

        res.json({ message: "Пользователь создан", user })
    }
    catch (e)
    {
        res.status(500).json({ message: "Ошибка сервера" })
    }
})

router.post("/login", async (req, res) =>
{
    try
    {
        const { email, password } = req.body

        const user = await User.findOne({ email })

        if (!user)
        {
            return res.status(400).json({ message: "Пользователь не найден" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch)
        {
            return res.status(400).json({ message: "Неверный пароль" })
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET!,
            { expiresIn: "1d" }
        )

        res.json({ token })
    }
    catch (e)
    {
        res.status(500).json({ message: "Ошибка сервера" })
    }
})

router.get("/me", authMiddleware, async (req: any, res) =>
{
    try
    {
        const user = await User.findById(req.user.id)

        res.json(user)
    }
    catch
    {
        res.status(500).json({ message: "Ошибка" })
    }
})

router.get("/admin/users", authMiddleware, adminMiddleware, async (req, res) =>
{
    try
    {
        const users = await User.find()

        res.json(users)
    }
    catch
    {
        res.status(500).json({ message: "Ошибка" })
    }
})

export default router
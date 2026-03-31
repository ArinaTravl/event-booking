import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../services/userService";

export const register = async (req: Request, res: Response) =>
{
    try
    {
        const { email, password, role } = req.body;

        const existing = await findUserByEmail(email);
        if (existing)
        {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashed = await bcrypt.hash(password, 10);

        const user = await createUser({
            email,
            password: hashed,
            role
        });

        res.json(user);
    }
    catch (e)
{
    console.log("ERROR:", e); // 🔥 ДОБАВЬ ЭТО
    res.status(500).json({ message: "Server error" });
}
};

export const login = async (req: Request, res: Response) =>
{
    try
    {
        const { email, password } = req.body;

        const user = await findUserByEmail(email);
        if (!user)
        {
            return res.status(404).json({ message: "User not found" });
        }

        const valid = await bcrypt.compare(password, user.password);
        if (!valid)
        {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET as string,
            { expiresIn: "1h" }
        );

        res.json({ token });
    }
    catch (e)
{
    console.log("ERROR:", e); // 🔥 ДОБАВЬ ЭТО
    res.status(500).json({ message: "Server error" });
}
};
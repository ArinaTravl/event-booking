import { User } from "../models/user";

export const createUser = async (data: any) =>
{
    return await User.create(data);
};

export const findUserByEmail = async (email: string) =>
{
    return await User.findOne({ email });
};

export const getAllUsers = async () =>
{
    return await User.find();
};
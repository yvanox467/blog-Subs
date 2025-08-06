import { UserModel } from "../model/userModel";
import { Response, Request } from "express";
import { generateToken, hashPassword, isPasswordMatch } from '../utils/helper'
import { CreateUserRequest, LoginUserRequest, UserControllerImplementation, UserInterface } from "../types/userInterface";
import { ResponseService } from "../utils/response";
import { AuthRequest } from "../middleware/authMiddleware";
import { Database } from '../database'
export class UserController implements UserControllerImplementation {

    public async createUser(req: CreateUserRequest, res: Response) {
        try {
            const { email, password, gender, name } = req.body

            const userExist = await Database.User.findOne({
                where: {
                    email
                }
            })
            if (userExist) {
                ResponseService({
                    data: null,
                    res,
                    status: 400,
                    message: "User Already Exists"
                })
            }
            const user = await Database.User.create({
                email,
                password: await hashPassword(password),
                name,
                gender: gender,
                userId: ""
            })
            ResponseService({
                data: user,
                res,
                status: 201,
                message: "UserCreated Succffy"
            })
        } catch (error) {
            const { message, stack } = error as Error
            ResponseService({
                res,
                data: stack,
                message,
                status: 500,
                success: false
            })
        }
    }

   public async getAllUsers(req: AuthRequest, res: Response) {
        try {
            const userId = req?.user?.userId as string
            const user = await Database.User.findOne({
                where: {
                    userId: userId
                },

            })
            ResponseService({
                res,
                data: user?.toJSON(),
                message: "user Details"
            })
        } catch (error) {
            const { message, stack } = error as Error
            ResponseService({
                res,
                data: stack,
                message,
                status: 500,
                success: false
            })
        }
    }
    public async login(req: LoginUserRequest, res: Response) {
        try {
            const { email, password } = req.body
            const user = await Database.User.findOne({
                where: {
                    email
                },
                // include:['']
            })
            console.log(">>>>>>>>", user?.dataValues.password)
            if (!user) {
                ResponseService({
                    data: null,
                    res,
                    status: 404,
                    message: "User doesn't exists please sign-in"
                });
            }
            const isMatching = await isPasswordMatch(password, user?.dataValues.password as string)
            if (!isMatching) {
                ResponseService({
                    message: "Invalid email or password",
                    res,
                    status: 401
                });
            }

            const token = generateToken({ userId: user?.dataValues.userId.toString() as string, email: user?.email as string, role: user?.dataValues.role as string })
            ResponseService({
                data: token,
                message: "User Logins successfully",
                status: 200,
                success: true,
                res
            })
        } catch (error) {
            const { message, stack } = error as Error
            ResponseService({
                res,
                data: stack,
                message,
                status: 500,
                success: false
            })
        }
    }

}
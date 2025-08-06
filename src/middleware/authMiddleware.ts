import { Request, Response, NextFunction } from "express";
import { ResponseService } from "../utils/response";
import jwt from "jsonwebtoken"
import { secretkey } from "../utils/helper";
import { any } from "joi";
interface jwtPayloadExtra extends jwt.JwtPayload {
    userId: string,
    email: string,
    role: string
}
export interface AuthRequest extends Request {
    user?: jwtPayloadExtra | any
}
export const AuthMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { authorization }  = req.headers
        if (!authorization) ResponseService({
            res,
            message: "Unauthorize Access",
            status: 401,
        })
        const token = authorization?.split(' ')[1]
        const isValid = jwt.verify(token as string, secretkey)
        const user: jwtPayloadExtra = {
            userId: (isValid as jwtPayloadExtra).userId,
            email: (isValid as jwtPayloadExtra).email,
            role: (isValid as jwtPayloadExtra).role
        }
        req.user = user
        next()
    } catch (error) {
        const { stack } = error as Error
       ResponseService({
            res,
            data: stack,
            message: "please Login Again",
            status: 401
           
        }
    )
    }
}

export const checkRole =(allowedRoles: string[])=>{

    return (req:AuthRequest, res: Response, next:NextFunction)=>{
         try {
            const user = req.user;

            if (!user || !allowedRoles.includes(user.role)) {
                return ResponseService({
                    data: null,
                    status: 403,
                    success: false,
                    message: "You do not have permission to perform this action",
                    res
                });
            }
            
            next();
        } catch (error) {
            const { message, stack } = error as Error;
            ResponseService({
                data: { message, stack },
                status: 500,
                success: false,
                res
            });
        }
    }
}
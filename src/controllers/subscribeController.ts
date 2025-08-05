import { Request, Response } from "express";
import { Database } from "../database";
import { ResponseService } from "../utils/response";
import { sendMail } from "../utils/mailer";

interface unSubscribe extends Request {
    query: {
        email: string
    }
}

export class SubscribeController {
    public async subscribe(req: Request, res: Response) {
        try {
            const { email } = req.body;
            const existing = await Database.Subscribe.findOne();
            if (existing) {
                ResponseService({
                    res,
                    data: null,
                    status: 400,
                    message: "Already subscribed"
                });

                await sendMail({
                to: email,
                subject: "You're now subscribed! 🎉",
                html: `
                    <h2>Welcome to our blog!</h2>
                    <p>Hi there,</p>
                    <p>Thanks for subscribing. You’ll now receive updates when new content is published.</p>
                    <p>If you didn’t request this, you can <a href="http://yourdomain.com/unsubscribe?email=${email}">unsubscribe here</a>.</p>
                `,
            });

                return;
            }
            const subscription = await Database.Subscribe.create({
                email,
                isSubscribe:true
            });
            ResponseService({
                res,
                data: subscription,
                status: 201,
                message: "Subscribed successfully"
            });
        } catch (error) {
            console.log(error)
            ResponseService({
                res,
                data: error,
                status: 500,
                message: "Subscription failed",
                success: false
            });
        }
    }

    public async unsubscribe(req: unSubscribe, res: Response) {
        try {
            const { email } = req.query;

            if (!email) {
              return ResponseService({
                res,
                data: null,
                status: 400,
                message: "Email query parameter is required",
              });
            }
             
            const subscribe = await Database.Subscribe.findOne({
                where: { email }
        });

        console.log("kjhkjsdfkldjsfkljsdklf",email)

            if (!subscribe) {
                return ResponseService({
                    res,
                    data: null,
                    status: 404,
                    message: "Email not found in subscriptions"
                });
            }
            if(!subscribe.isSubscribe) {
                return ResponseService({
                    res,
                    data: null,
                    status: 400,
                    message: "Email is already unsubscribed"
                });
            }

            await subscribe.update({ isSubscribe: false });

             await sendMail({
                to: email,
                subject: "You've unsubscribed",
                html: `
                    <h2>You've been unsubscribed</h2>
                    <p>We're sorry to see you go.</p>
                    <p>If this was a mistake, you can <a href="http://yourdomain.com/resubscribe?email=${email}">subscribe again here</a>.</p>
                `,
            });

             ResponseService({
                res,
                data: subscribe,
                status: 200,
                message: "Unsubscribed successfully"
            });
        } catch (error) {
            const { message, stack } = error as Error
            ResponseService({
                res,
                data: {message, stack},
                status: 500,
                success: false
            })
        }
    }

    public async getSubscriptions(req: Request, res: Response) {
        try {
            const { email } = req.params;
            const subscriptions = await Database.Subscribe.findAll();
            return ResponseService({
                res,
                data: subscriptions,
                status: 200,
                message: "Subscriptions fetched"
            });
        } catch (error) {
            return ResponseService({
                res,
                data: error,
                status: 500,
                message: "Failed to fetch subscriptions",
                success: false
            });
        }
    }
}

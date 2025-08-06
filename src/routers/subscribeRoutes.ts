import { Router } from "express";
import { SubscribeController } from "../controllers/subscribeController";
import { AuthMiddleware } from "../middleware/authMiddleware";

const subscribeRouter = Router();
const controller = new SubscribeController();

subscribeRouter.post("/subscribe", controller.subscribe);
subscribeRouter.get("/unsubscribe", controller.unsubscribe);
subscribeRouter.get("/subscriptions/:userId", controller.getSubscriptions);

export { subscribeRouter };

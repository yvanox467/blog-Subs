import { Router } from "express";
import { userRouter } from "./userRoutes";
import { blogRouter } from "./blogRoutes";
import authRoute from "./authRoutes";
import { subscribeRouter } from "./subscribeRoutes";

const router = Router();
const allRoutes = [userRouter, blogRouter, authRoute, subscribeRouter];
router.use('/api/v1', ...allRoutes);

export { router };
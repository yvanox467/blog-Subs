import { Router } from "express";
import { getAllBlogs, createBlog, getABlog } from '../controllers/blogController'
import { ValidationMiddleware } from "../middleware/validationMiddleware";
import { AddBlogSchema, IdValidationSchema } from '../schema/blogSchema'
import { AuthMiddleware, checkRole } from "../middleware/authMiddleware";
// import { storage } from "../utils/uploads";
// import multer from "multer";
// const uploadMiddleware = multer({storage})
const blogRouter = Router();
blogRouter.get('/blogs', getAllBlogs)
blogRouter.post('/blogs', AuthMiddleware, checkRole(['admin']),
// uploadMiddleware.single('image'),
ValidationMiddleware({ type: 'body', schema: AddBlogSchema }), createBlog)
blogRouter.get('/blogs/:id', ValidationMiddleware({type: 'params', schema: IdValidationSchema,}), getABlog)
export { blogRouter }
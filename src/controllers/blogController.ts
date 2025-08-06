import { ResponseService } from "../utils/response";
import { BlogInterface, GetAllBlogs, interfaceAddBlog } from '../types/blogInterface'
import { Database } from "../database";
import { Request, Response } from 'express'
import { generateSlug } from "../utils/helper";
import { AuthRequest } from "../middleware/authMiddleware";
import { UserModel } from "../model/userModel";
const getAllBlogs = async (req: Request, res: Response) => {
    try {
        const blogs = await Database.Blog.findAll();
        ResponseService({
            data: blogs,
            status: 200,
            success: true,
            res
        });
    } catch (err) {
        const { message, stack } = err as Error;
        res.status(500).json({ message, stack });
    }
};
interface IRequestBlog extends AuthRequest {
    body: interfaceAddBlog
}
const createBlog = async (req: IRequestBlog, res: Response) => {
    try {
        const author = req?.user?.userId;

        console.log("Author ID:", author);
        if (!author) {
            return ResponseService({
                res,
                status: 401,
                success: false,
                message: "Unauthorized: No user ID found"
            });

        }
        const { title, description, content, isPublished } = req.body;
        if (!title || !description || !content || typeof isPublished !== 'boolean') {
            return ResponseService({
                res,
                status: 400,
                success: false,
                message: "Missing required blog fields"
            });
        }
        const blog = await Database.Blog.create({
            title,
            description,
            content,
            slug: generateSlug(title),
            author,
            isPublished
        });
        return ResponseService({
            data: blog,
            success: true,
            message: "Saved well",
            status: 201,
            res
        });
    } catch (error) {
        const { message, stack } = error as Error;
        return ResponseService({
            res,
            data: stack,
            message,
            status: 500,
            success: false
        });
    }
};
interface GetBlogByIdRequestInterface extends Request {
    params: {
        id: string
    }
}
const getABlog = async (req: GetBlogByIdRequestInterface, res: Response) => {
    try {
        const { id } = req.params;
        // Validate UUID format (Postgres uses UUIDs for blog IDs)
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        if (!uuidRegex.test(id)) {
            // Only return 400 for truly invalid UUIDs
            return ResponseService({
                res,
                status: 400,
                success: false,
                message: "Invalid blog id format"
            });
        }
        // If UUID is valid but not found, return 404
        const blog = await Database.Blog.findByPk(id);
        if (!blog) {
            return ResponseService({
                res,
                status: 404,
                success: false,
                message: "Blog not Found"
            });
        }
        return ResponseService({
            data: blog,
            res,
            message: "Blog Fetch successfuly"
        });
    } catch (error) {
        const { message, stack } = (error as Error);
        return ResponseService({
            res,
            data: stack,
            message,
            status: 500,
            success: false
        });
    }
};

export { getAllBlogs, createBlog, getABlog }
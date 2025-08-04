import mongoose, {model,Schema} from "mongoose"
import { BlogInterface } from "../types/blogInterface"

interface BlogSchemaInterface{
    slug: string
    title: string
    author: { type: typeof mongoose.Types.ObjectId; ref: string; }
    content: string
    blog_image:string
    isPublished: boolean
    description: string
    createdAt: NativeDate
    updatedAt: NativeDate
    deletedAt: null | string | undefined
    comments: object[] 
    likes: object[]    
}
const blogModelSchema = new Schema<BlogSchemaInterface> ({
    title: String,
    slug: String,
    description: String,
    content: String,
    blog_image: String,
    author: {
        type: String, // Accept UUID or ObjectId as string
        required: true
    },
    comments:[{
        type: mongoose.Types.ObjectId,
        ref:"comments"
    }],
    likes:[{
         type: mongoose.Types.ObjectId,
        ref:"Like"
    }],
    isPublished: Boolean,
    createdAt: Date,
    updatedAt: {
        type: Date,
        default: new Date(),
        unique:true
    },
    deletedAt:Date
})
export const blogModel =  model<BlogSchemaInterface>("blogs", blogModelSchema)
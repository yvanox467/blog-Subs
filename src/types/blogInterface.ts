export interface BlogInterface{
    blogId: string
    slug:string
    title: string
    author: string
    content:string
    blog_image:string
    isPublished: boolean
    description: string
    createdAt: string
    updatedAt: string
    deletedAt: null|string |undefined
}
export interface interfaceAddBlog extends Omit<BlogInterface,'id'>{}
export interface GetAllBlogs{
    blogs:BlogInterface[]
}
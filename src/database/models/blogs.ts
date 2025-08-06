import { Sequelize, Model, DataTypes, CreationOptional } from "sequelize";

interface BlogAttribute {
    blogId: string;
    title: string;
    slug: string;
    description?: string;
    content: string;
    blog_image?: string;
    author: string;
    isPublished: boolean;
    createdAt?: Date;
    updatedAt?: Date;
    deletedAt?: Date | null;
    comments?: any[];
    likes?: any[];
    authorDetails?: any;
}

export interface BlogCreationAttribute extends Omit<BlogAttribute, 'blogId' | 'createdAt' | 'updatedAt' | 'deletedAt'> {
    // id?: string;
}

export class Blog extends Model<BlogAttribute, BlogCreationAttribute> implements BlogAttribute {
    public blogId!: CreationOptional<string>;
    public title!: string;
    public slug!: string;
    public description?: string;
    public content!: string;
    public blog_image?: string;
    public author!: string;
    public isPublished!: boolean;
    public createdAt!: Date;
    public updatedAt!: Date;
    public deletedAt?: Date | null;
    public comments?: any[];
    public likes?: any[];
    public authorDetails?: any;

    public static associate(models: any) {
        Blog.belongsTo(models.User, {
            foreignKey: 'author',
            as: 'author'
        });

        Blog.hasMany(models.Comment, {
            foreignKey: 'blogId',
            as: 'comments'
        });
        
        Blog.hasMany(models.Like, {
            foreignKey: 'blogId',
            as: 'likes'
        });
    }

    public toJSON(): object | BlogAttribute {
        return {
            blogId: this.blogId,
            title: this.title,
            slug: this.slug,
            description: this.description,
            content: this.content,
            blog_image: this.blog_image,
            author: this.author,
            isPublished: this.isPublished,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt,
            deletedAt: this.deletedAt
        };
    }
}

export const BlogModel = (sequelize: Sequelize) => {
    Blog.init({
        blogId: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        slug: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        blog_image: {
            type: DataTypes.STRING,
            allowNull: true
        },
        author: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'user',
                key: 'id'
            }
        },
        isPublished: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    }, {
        sequelize,
        timestamps: true,
        paranoid: true,
        modelName: "blog",
        tableName: 'blogs',
    });
    
    return Blog;
};

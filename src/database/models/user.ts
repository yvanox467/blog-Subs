import { Sequelize, Model, DataTypes } from "sequelize";

interface UserAttribute {
    userId: string,
    name: string,
    email: string,
    gender: 'male' | 'female' | 'other'
    role: 'admin' | 'user'
    googleId?: string
    profilePicture?: string
    provider?: string
    password: string
    createdAt?: Date,
    updatedAt?: Date,
    deletedAt?: null
    blogs?: any[];
    comments?: any[];
    likes?: any[];
}
export interface UserCreationAttribute extends Omit<UserAttribute, 'id' | 'role'> {
    id?: string,
    role?: string
}

export class User extends Model<UserAttribute, UserCreationAttribute> implements UserAttribute {
    public userId!: string;
    public email!: string;
    public password!: string;
    public role!: 'admin' | 'user';
    public googleId?: string;
    public profilePicture?: string;
    public provider?: string;
    public gender!: "male" | "female" | "other";
    public updatedAt!: Date;
    public deletedAt: null = null;
    public createdAt: Date = new Date;
    public name!: string;
    public blogs?: any[];
    public comments?: any[];
    public likes?: any[];

    public association(models: any) {
        User.hasMany(models.Blog, {
            foreignKey: 'author',
            as: 'blogs'
        });
    }
    public toJSON(): object | UserAttribute {
        return {
            userId: this.userId,
            name: this.name,
            email: this.email,
            password: this.password,
            gender: this.gender,
            role: this.role,
            updatedAt: this.updatedAt,
            createdAt: this.createdAt
        }
    }
}

export const UserModal = (sequelize: Sequelize) => {
    User.init({
        userId: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: true
        },
         googleId: {
            type: DataTypes.STRING,
            allowNull: true,
            unique: true
        },
         profilePicture: {
            type: DataTypes.STRING,
            allowNull: true
        },
         provider: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        role: {
            type: DataTypes.ENUM('admin', 'user'),
            defaultValue: 'user',
            allowNull: false
        },
        gender: {
            type: DataTypes.ENUM('male', 'female', 'other'),
            allowNull: false
        },
    }, {
        sequelize,
        timestamps: true,
        modelName: "user",
        tableName: 'users',
    })
    return User
}

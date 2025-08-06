import { Sequelize, Model, DataTypes } from "sequelize";

export interface SubscribeAttributes {
    subscribeId?: string;
    email: string;
    isSubscribe:boolean
}

export class Subscribe extends Model<SubscribeAttributes> implements SubscribeAttributes {
    public subscribeId!: string;
    public email!: string;
    public isSubscribe!: boolean;
    
}

export const subscribeModel = (sequelize: Sequelize) => {
    Subscribe.init(
        {
            subscribeId: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            isSubscribe:{
                type: DataTypes.BOOLEAN,
                defaultValue: true       
            }
        },
        {
            sequelize,
            modelName: "Subscribe",
            tableName: "subscribes",
            timestamps: false,
        }
    );
    return Subscribe;
};
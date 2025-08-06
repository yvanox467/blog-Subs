import { UserModal, User } from "./user";
import { BlogModel, Blog } from "./blogs";
import { Sequelize } from "sequelize";
import { Subscribe, subscribeModel } from "./subscribe";

export interface Modals {
    User: typeof User;
    Blog: typeof Blog;
    Subscribe: typeof Subscribe;


}

export const AllModal = (sequelize: Sequelize): Modals => {
    return {
        User: UserModal(sequelize),
        Blog: BlogModel(sequelize),
        Subscribe: subscribeModel(sequelize),
    };
};
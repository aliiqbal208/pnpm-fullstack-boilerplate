import { FastifyInstance } from "fastify";

import { utils } from "../helpers/utils";
import userRoutes from "../modules/user/user.routes";
import authRoutes from "../modules/auth/auth.routes";

declare module "fastify" {
    interface FastifyInstance {
        authorize: () => void;
        roleChecker: () => void;
    }
}

const privateRoutes = async (fastify: FastifyInstance) => {
    fastify.decorate('authorize', utils.authorize);
    fastify.decorate('roleChecker', utils.roleChecker);
    fastify.decorateRequest('user', null);
    fastify.addHook('onRequest', fastify.authorize);

    // fastify.register(fastifyAuth);

    fastify.register(userRoutes, { prefix: "/user" });
};

// public routes
const publicRoutes = async (fastify: FastifyInstance, _opts: any) => {
    fastify.register(authRoutes, { prefix: "/auth" });
}

export default async function router(fastify: FastifyInstance) {
    fastify.register(privateRoutes);
    fastify.register(publicRoutes);
}


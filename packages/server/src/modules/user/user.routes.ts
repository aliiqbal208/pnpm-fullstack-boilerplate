import { FastifyInstance } from "fastify";
import {
    getUserById,
    getUserDraftPostsByUserId,
    getUsersHandler,
} from "./user.controller";

async function userRoutes(server: FastifyInstance) {
    //   server.post(
    //     "/",
    //     {
    //       schema: {
    //         body: $ref("createUserSchema"),
    //         response: {
    //           201: $ref("createUserResponseSchema"),
    //         },
    //       },
    //     },
    //     registerUserHandler
    //   );

    //   server.post(
    //     "/login",
    //     {
    //       schema: {
    //         body: $ref("loginSchema"),
    //         response: {
    //           200: $ref("loginResponseSchema"),
    //         },
    //       },
    //     },
    //     loginHandler
    //   );

    server.get(
        "/",
        getUsersHandler
    );

    server.get(
        "/:id/drafts",
        getUserDraftPostsByUserId
    );

    server.get(
        "/:id",
        getUserById
    );
}

export default userRoutes;
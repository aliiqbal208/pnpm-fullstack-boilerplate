import { FastifyInstance } from "fastify";
import { signUpSchema } from "./auth.schema";
import { signUp } from "./auth.controller";

async function authRoutes(server: FastifyInstance) {
    server.post(
        "/signup",
        {
            schema: signUpSchema
        },
        signUp
    );
}

export default authRoutes;
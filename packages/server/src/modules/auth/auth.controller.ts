import { FastifyRequest, FastifyReply } from "fastify";
import { prisma } from "../../helpers/utils";
import { ISignupBody } from "./auth.types";
import { ERRORS, handleServerError } from "../../helpers/errors";


export async function signUp(req: FastifyRequest<{
    Body: ISignupBody
}>, reply: FastifyReply) {
    try {
        const { password, email, orgId, teamId } = req.body;
        const userCheck = await prisma.user.findFirst(
            { where: { email } }
        );
        if (userCheck) {
            return reply.code(409).send(ERRORS.userExists)
        }
        const result = await prisma.user.create({
            data: {
                password,
                email,
                clients: {
                    connect: [{ id: orgId }],
                },
                Team: {
                    connect: [{ id: teamId }]
                }
            },
        })
        return result
    } catch (err) {
        handleServerError(reply, err)
    }
}
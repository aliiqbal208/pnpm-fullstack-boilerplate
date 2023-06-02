
import { FastifyReply, FastifyRequest } from "fastify";
import { prisma } from "../../helpers/utils"

export async function getUsersHandler() {
    const users = await prisma.user.findMany()
    return users
}

export async function getUserById(request: FastifyRequest<{
    Params: { id: number };
}>,
    reply: FastifyReply) {
    const userId = request.params.id;
    const user = await prisma.user
        .findUnique({
            where: { id: Number(userId) },
            include: {
                "posts": true,
                "clients": true,
                "Team": true
            },
        })
    return user
}

export async function getUserDraftPostsByUserId(request: FastifyRequest<{
    Params: { id: number };
}>) {
    const { id } = request.params

    const drafts = await prisma.user
        .findUnique({
            where: { id: Number(id) },
        })
        .posts({
            where: { published: false },
        })

    return drafts
}

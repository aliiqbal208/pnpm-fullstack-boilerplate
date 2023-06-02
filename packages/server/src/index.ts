import fastify, { FastifyInstance } from 'fastify';
import Ajv from "ajv"
import router from './routes';
import { prisma } from './helpers/utils';
import { ERROR400 } from './helpers/constants';

const schemaCompilers: Record<string, Ajv> = {
    'body': new Ajv({
        removeAdditional: false,
        coerceTypes: false,
        allErrors: true
    }),
    'params': new Ajv({
        removeAdditional: false,
        coerceTypes: true,
        allErrors: true
    }),
    'querystring': new Ajv({
        removeAdditional: false,
        coerceTypes: true,
        allErrors: true,
    })
};

const FASTIFY_PORT = Number(process.env.API_PORT) || 3000;

const startServer = async () => {
    try {
        const server: FastifyInstance = fastify({
            ajv: {
                customOptions: {
                    allErrors: true,
                },
            },
            logger: {
                transport: {
                    target: "pino-pretty"
                }
            }
        });

        // register all routes plugin
        server.register(router);

        server.addHook("onReady", async () => {
            await prisma.$connect()
        });

        server.addHook("onClose", async (instance) => {
            await prisma.$disconnect()
        });

        server.setValidatorCompiler(req => {
            if (!req.httpPart) { throw new Error('Missing httpPart'); }
            const compiler = schemaCompilers[req.httpPart];
            if (!compiler) { throw new Error(`Missing compiler for ${req.httpPart}`); }

            return compiler.compile(req.schema);
        });

        server.setErrorHandler(function (error, request, reply) {
            if (error.validation) {
                reply.status(400).send({
                    statusCode: error.statusCode,
                    error: error.validation[0].message || error || 'Bad Request',
                    message: error.validation.map(err => `${err.instancePath} ${err.message}`)
                });
            }
            return reply.status(ERROR400.statusCode).send(error);
        })

        for (const signal of ['SIGINT', 'SIGTERM']) {
            process.on(signal, () =>
                server.close().then((err) => {
                    console.log(`close application on ${signal}`)
                    process.exit(err ? 1 : 0)
                }),
            )
        }
        await server.listen({ host: "0.0.0.0", port: FASTIFY_PORT })
        console.log(`🚀 Fastify server running on port ${FASTIFY_PORT}`);
    } catch (e) {
        console.error(e)
    }
}

process.on('unhandledRejection', (e) => {
    console.error("unhandledRejection", e)
    process.exit(1)
})

startServer()
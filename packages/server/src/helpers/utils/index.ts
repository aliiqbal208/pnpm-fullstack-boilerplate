import { PrismaClient } from '@prisma/client'
import { FastifyReply } from 'fastify';
import { ERROR401, ERROR403 } from '../constants';

export const prisma = new PrismaClient({
  log: ["info"]
});

export const utils = {
  isJSON: (data: string) => {
    try {
      JSON.parse(data)
    } catch (e) {
      return false
    }
    return true
  },
  authorize: async (req: any, reply: FastifyReply) => {
    try {
      console.log("inside preRequest")
      if (!req.headers.authorization) {
        return reply.status(ERROR401.statusCode).send(ERROR401);
      }
      req.user = "MuHaMMaD Ali";
    } catch (error) {
      reply.code(401).send(error);
    }
  },
  roleChecker: async (req: any, reply: FastifyReply) => {
    try {
      console.log("inside role checker")
      if (!req.headers.role) {
        return reply.status(ERROR401.statusCode).send(ERROR403);
      }
    } catch (error) {
      reply.code(401).send(error);
    }
  },
  getTime: () => {
    const date = new Date()
    const time = date.getTime()
    return time
  }
}
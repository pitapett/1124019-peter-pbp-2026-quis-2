import { prismaClient } from "../utils/prisma.util";
import type { PostPostRequest, PutPostRequest } from "../types/post.type";
import { ZodUtil } from "../utils/zod.util";
import { PostValidation } from "../validations/post.validation";


export class PostService {

    static async fetchAll() {
        const result = await prismaClient.post.findMany({
            where: {
                deletedAt: null
            }
        })

        return result.map((post) => {
            return {
                id: post.id,
                username: post.username,
                title: post.title,
                content: post.content,
                createdAt: post.createdAt,
                updatedAt: post.updatedAt,
                deletedAt: post.deletedAt
            }
        })
    }

    static async fetchDetailWithComments(id: string) {
        const result = await prismaClient.post.findMany({
            where: {
                id: id
            },
            include: {
                comments: true
            }
        })

        return result.map((post) => {
            return {
                id: post.id,
                username: post.username,
                title: post.title,
                content: post.content,
                createdAt: post.createdAt,
                updatedAt: post.updatedAt,
                deletedAt: post.deletedAt,

                comments: post.comments.map((comment) => {
                    return {
                        id: comment.id,
                        username: comment.username,
                        content: comment.content,
                        createdAt: comment.createdAt,
                        updatedAt: comment.updatedAt,
                        deletedAt: comment.deletedAt
                    }
                })
            }
        })
    }

    static async create(data: PostPostRequest) {
        const validatedData = ZodUtil.validate(data, PostValidation.CREATEREQUEST)
        const post = await prismaClient.post.create({
            data: {
                username: validatedData.username,
                title: validatedData.title,
                content: validatedData.content
            }
        })

        return {
            id: post.id,
            username: post.username,
            title: post.title,
            content: post.content,
            createdAt: post.createdAt,
            updatedAt: post.updatedAt,
            deletedAt: post.deletedAt,
        }
    }

    static async delete(id: string) {
        const now = new Date().toISOString()
        const result = await prismaClient.post.update({
            where: {
                id: id
            },
            data: {
                deletedAt: now
            }
        })
        return true;
    }

    static async update(data: PutPostRequest, id: string) {
        const validatedData = ZodUtil.validate(data, PostValidation.PUTREQUEST)
        const post = await prismaClient.post.update({
            where: {
                id: id
            },
            data: {
                username: validatedData.username,
                title: validatedData.title,
                content: validatedData.content
            }
        })

        return {
            id: post.id,
            username: post.username,
            title: post.title,
            content: post.content,
            createdAt: post.createdAt,
            updatedAt: post.updatedAt,
            deletedAt: post.deletedAt,
        }
    }
}
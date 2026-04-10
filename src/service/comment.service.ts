
import { NotFoundException } from "../errors/notFound.error";
import type { PostCommentRequest, PutCommentRequest } from "../types/comment.type";
import { prismaClient } from "../utils/prisma.util";
import { ZodUtil } from "../utils/zod.util";
import { CommentValidation } from "../validations/comment.validation";

export class CommentService {
    static async fetchByPostId(postId: string) {
        const result = await prismaClient.postComment.findMany({
            where: {
                postId: postId
            }
        })

        return result.map((comment) => {
            return {
                id: comment.id,
                postId: comment.postId,
                username: comment.username,
                content: comment.content,
                createdAt: comment.createdAt,
                updatedAt: comment.updatedAt,
                deletedAt: comment.deletedAt
            }
        })

    }

    static async fetchByCommentId(id: string) {
        const result = await prismaClient.postComment.findMany({
            where: {
                id: id
            }
        })

        return result;
    }

    static async create(data: PostCommentRequest) {
        const validatedData = ZodUtil.validate(data, CommentValidation.CREATEREQUEST)
        const post = await prismaClient.post.findUnique({
            where: {
                id: data.postId
            }
        })

        if (post === null) {
            throw new NotFoundException("post not found")
        }

        const comment = await prismaClient.postComment.create({
            data: {
                postId: validatedData.postId,
                content: validatedData.content,
                username: validatedData.content
            }
        })

        return {
            id: comment.id,
            postId: comment.postId,
            username: comment.username,
            content: comment.content,
            createdAt: comment.createdAt,
            updatedAt: comment.updatedAt,
            deletedAt: comment.deletedAt
        }

    }

    static async delete(id: string) {
        const now = new Date().toISOString()
        const result = await prismaClient.postComment.update({
            where: {
                id: id
            },
            data: {
                deletedAt: now
            }
        })
        return true;
    }

    static async put(data: PutCommentRequest, id: string){

    }
}
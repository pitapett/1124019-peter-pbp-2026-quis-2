import z, { type ZodType } from "zod"
import type { PostCommentRequest, PutCommentRequest } from "../types/comment.type"

export class CommentValidation {
    static CREATEREQUEST: ZodType<PostCommentRequest> = z.object({
        username: z.string().min(1, "tidak boleh kosong").max(255, "max 255 characters"),
        postId: z.string().min(1, "tidak boleh kosong").max(255, "max 255 characters"),
        content: z.string().min(1, "tidak boleh kosong")
    })

    static PUTREQUEST: ZodType<PutCommentRequest> = z.object({
        username: z.string().min(1, "tidak boleh kosong").max(255, "max 255 characters"),
        postId: z.string().min(1, "tidak boleh kosong").max(255, "max 255 characters"),
        content: z.string().min(1, "tidak boleh kosong")
    })
}
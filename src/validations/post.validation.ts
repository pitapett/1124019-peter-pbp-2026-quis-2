import z, { type ZodType } from "zod"
import type { PostPostRequest, PutPostRequest } from "../types/post.type"

export class PostValidation {
    static CREATEREQUEST: ZodType<PostPostRequest> = z.object({
        username: z.string().min(1, "tidak boleh kosong").max(255, "max 255 characters"),
        title: z.string().min(1, "tidak boleh kosong").max(255, "max 255 characters"),
        content: z.string().min(1, "tidak boleh kosong")
    })

    static PUTREQUEST: ZodType<PutPostRequest> = z.object({
        username: z.string().min(1, "tidak boleh kosong").max(255, "max 255 characters"),
        title: z.string().min(1, "tidak boleh kosong").max(255, "max 255 characters"),
        content: z.string().min(1, "tidak boleh kosong")
    })
}
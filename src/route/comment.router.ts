import express from 'express';
import { Router, type Request, type Response } from "express";
import { CommentService } from '../service/comment.service';
import type { PostCommentRequest } from '../types/comment.type';

export class CommentRouter {
    private static router: Router

    static {
        this.router = express.Router()
        this.init()
    }

    static init() {
        this.router.get('/:postId', async (req: Request, res: Response) => {
            const { postId } = req.params
            const response = await CommentService.fetchByPostId(postId as string)
            return res.status(200).json({
                data: response
            })
        })

        this.router.get('/:id', async (req: Request, res: Response) => {
            const { id } = req.params
            const response = await CommentService.fetchByPostId(id as string)
            return res.status(200).json({
                data: response
            })
        })

        this.router.post('/', async (req: Request, res: Response) => {
            const data = req.body as PostCommentRequest
            const response = await CommentService.create(data)
            return res.status(200).json({
                data: response,
            })
        })

        this.router.delete('/:id', async (req: Request, res: Response) => {

            const { id } = req.params

            const response = await CommentService.delete(id as string)

            return true;
        })

        this.router.put('/:id', async (req: Request, res: Response) => {
            const data = req.body as PostCommentRequest
            const { id } = req.params

            const response = await CommentService.put
        })
    }

    static getRouter() {
        return this.router
    }
}
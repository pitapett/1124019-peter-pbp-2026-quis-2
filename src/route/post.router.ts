import express from 'express';
import { Router, type Request, type Response } from "express";
import { PostService } from '../service/post.service';
import type { PostPostRequest, PutPostRequest } from '../types/post.type';


export class PostRouter {
    private static router: Router

    static {
        this.router = express.Router()
        this.init()
    }

    static init() {
        this.router.get('/', async (req: Request, res: Response) => {


            const response = await PostService.fetchAll()

            return res.status(200).json({
                data: response
            })
        })

        this.router.post('/', async (req: Request, res: Response) => {
            const data = req.body as PostPostRequest
            const response = await PostService.create(data)
            return res.status(200).json({
                data: response,
            })
        })

        this.router.get('/:id', async (req: Request, res: Response) => {
            const { id } = req.params

            const response = await PostService.fetchDetailWithComments(id as string)

            return res.status(200).json({
                data: response
            })
        })

        this.router.put('/:id', async (req: Request, res: Response) => {
            const data = req.body as PutPostRequest
            const { id } = req.params

            const response = await PostService.update(data, id as string)

            return res.status(200).json({
                data: response
            })
        })

        this.router.delete('/:id', async (req: Request, res: Response) => {
            const { id } = req.params

            const response = await PostService.delete(id as string)

            return res.status(204).json({
                data: response
            })
        })

    }

    static getRouter(){
        return this.router
    }
}
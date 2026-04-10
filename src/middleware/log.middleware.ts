import type { NextFunction, Request, Response } from "express";

export const logRequestMiddleware =  (req: Request, res: Response, next: NextFunction) => {
    console.info(`Request masuk [Url : ${req.url}] [Method : ${req.method}] [Data : ${JSON.stringify(req.body)}]`);
    next();
}
import { HttpException } from "./http.error.js";

export class NoContent extends HttpException {
    constructor(message: string){
        super(404, message);
    }
}
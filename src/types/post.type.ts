export interface PostPostRequest {
    username: string
    title: string
    content: string
}

export interface PutPostRequest extends PostPostRequest { }
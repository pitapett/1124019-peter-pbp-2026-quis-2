export interface PostCommentRequest {
    postId: string
    username: string
    content: string
}

export interface PutCommentRequest {
    username: string
    content: string
}
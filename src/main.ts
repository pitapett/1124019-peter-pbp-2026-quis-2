import express from 'express';
import { PostRouter } from './route/post.router';
import { CommentRouter } from './route/comment.router';
import { logRequestMiddleware } from './middleware/log.middleware';
import { errorMiddleware } from './middleware/error.middleware';

const app = express();

// Util Middleware
app.use(express.json());
app.use(logRequestMiddleware)

app.use('/api/post', PostRouter.getRouter())
app.use('/api/post-comment', CommentRouter.getRouter())

app.use(errorMiddleware)

const port = process.env['PORT'];

app.listen(port, () => {
    console.log('Application Start');
})
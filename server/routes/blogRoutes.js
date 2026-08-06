import express from "express";
import { addBlog, addComment, deleteBlogById, generateContent, getAllBlogs, getBlogById, getBlogComments, togglePublish } from "../controllers/blogContoller.js";
import auth from "../middleware/auth.js";
import upload from "../middleware/multer.js";

const blogRouter = express.Router();

blogRouter.post("/add",upload.single('image'),auth,addBlog)
//it will add in request.file and mediakit will upload this on cloud and get optimized image url.

blogRouter.get('/all',getAllBlogs);
blogRouter.get('/:blogId',getBlogById);


// add and delete will be done only by user so added auth
blogRouter.post('/delete',auth,deleteBlogById);
blogRouter.post('/toggle-publish',auth,togglePublish);

blogRouter.post('/add-comment',addComment);
blogRouter.post('/comments',getBlogComments);

blogRouter.post('/generate',auth,generateContent);

export default blogRouter;
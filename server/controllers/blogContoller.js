//contol and add the list of new blog post
import fs from 'fs'
import imagekit from '../configs/imageKit.js';
import Blog from '../models/Blog.js';
import Comment from '../models/Comment.js';
import main from '../configs/openrouter.js';

export const addBlog = async (req, res)=>{

  try {

    const {title, subTitle,description, category, isPublished} = JSON.parse(req.body.blog) //it will come in string format so we use json method to parse this data.

    const imageFile = req.file;

    //Check if all fields are present
    if(!title || !description || !category || !imageFile){
      return res.json({success: false,message: "Missing required fields"})
    }
    // fs- file system
    // fileBuffer is a image convert in Buffer,
    // Buffer is a block of memory which hold raw binary data and computer understand binary data that's why we will convert file to buffer. 
    const fileBuffer = fs.readFileSync(imageFile.path)

    // Upload Image to ImageKit
    //await use to wait for the file upload process

    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder:"/blogs"
    })
    
    // optimization through imagekit URL transformation
    const optimizedImageUrl = imagekit.url({
      path: response.filePath,
      transformation:[

        {quality:'auto'}, //Auto compression file size less and quality will be good.
        {format:'webp'}, // Convert to modern format
        {width:'1280'}  // Width resizing

      ]
    });

    const image = optimizedImageUrl;

    await Blog.create({title, subTitle, description, category, image, isPublished})
    // now it will store the data in database

    //we will send response
    res.json({success: true, message: "Blog added successfully"})

  } catch(error){
    res.json({success: false, message: error.message})

  }
}

export const getAllBlogs = async (req,res) =>{
  try {
    const blogs =await Blog.find({isPublished: true})
    res.json({success: true, blogs })
  } catch (error) {
    res.json({success: false, message: error.message})
  }
}

export const getBlogById = async (req,res) =>{
  try {
    const { blogId } = req.params;
    const blog = await Blog.findById(blogId)
    if(!blog){
      return res.json({ success: false, message:"Blog not found" });
    }
    res.json({success: true, blog })
  } catch (error) {
     res.json({success: false, message: error.message})
  }
}

export const deleteBlogById = async (req,res) =>{
  try {
    const { id } = req.body;
    await Blog.findByIdAndDelete(id);

    //Delete all comments associated with the blog
    await Comment.deleteMany({blog: id});

    res.json({success: true, message: 'Blog deleted successfully' })
  } catch (error) {
     res.json({success: false, message: error.message})
  }
}


export const togglePublish = async (req, res) =>{
  try {
    const {id} = req.body;
    const blog = await Blog.findById(id);
    blog.isPublished= !blog.isPublished;
    await blog.save();
    res.json({success: true, message: 'Blog status updated' })

  } catch(error){
     res.json({success: false,message: error.message})
  }
}

export const addComment = async(req,res) =>{
  try{
    const {blog,name,content} = req.body;
    // create new data in database
    await Comment.create({blog,name,content});
    res.json({success: true,message: 'Comment added for review'})
  } catch (error){
    res.json({success: false,message: error.message})
  }
}

export const getBlogComments = async(req,res) =>{
  try{
    const {blogId} = req.body;
    const comments=await Comment.find({blog:blogId,isApproved:true}).sort({createdAt: -1});
    res.json({success: true, comments })
  } catch (error){
    res.json({success: false,message: error.message})
  }
}

// export const generateContent = async(req,res) =>{
//   try{
//     const {prompt} = req.body;
//     const content = await main(prompt+ ' Generate a blog content for this topic in simple text format')
//     res.json({success: true, content })
//   } catch (error){
//     res.json({success: false,message: error.message})
//   }
// }

export const generateContent = async (req, res) => {
  try {
    console.log("Request body:", req.body);

    const { prompt } = req.body;
    console.log("Prompt:", prompt);

    const finalPrompt = `
    Write a detailed blog post about "${prompt}".

  Requirements:
  - The topic is "${prompt}".
  - Write only about this topic.
  - Use markdown headings.
  - Do not ask for the topic again.
`;

    console.log("Final Prompt:", finalPrompt);

    const content = await main(finalPrompt);

    res.json({ success: true, content });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
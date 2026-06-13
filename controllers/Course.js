const Course=require("../models/Course");
const Tag=require("../models/tags");
const User=require("../models/User");
const { uploadImageToCloudinary } = require("../utils/imageUploader");
exports.createCourse=async(req,res)=>{
    try{
        const {courseName,courseDescription,whatYouWillLearn,price,tag}=req.body;
        const thumbnail=req.files.thumbnailImage;
        if(!courseName || !courseDescription || !whatYouWillLearn || !price || !tag){
            return res.status(400).json({
                success:false,
                message:"All fields are required",
            })
        }
      const userId=req.user.id;
      const instructorDetails=await User.findById(userId);
      if(!instructorDetails){
        return res.status(400).json({
            success:false,
            message:"User not found",
        })
      }
      const tagDetails=await Tag.findOne({name:tag});
      if(!tagDetails){
        return res.status(400).json({
            success:false,
            message:"Tag not found",
        })
      }
      const thumbnailImage=await uploadImageToCloudinary(thumbnail,process.env.FOLDER_NAME)
      const newCourse=await Course.create({
        courseName,
        courseDescription,
        whatYouWillLearn,
        price,
        tag,
        thumbnail:thumbnailImage.secure_url,
        instructor:instructorDetails._id,
      })
      await User.findByIdAndUpdate(instructorDetails._id,{$push:{courses:newCourse._id}},
        {new:true}
      );
      return res.status(200).json({
        success:true,
        message:"Course created successfully",
       data: newCourse,
      })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        })
    }
}
exports.showAllCourses=async(req,res)=>{
    try{
        const allCourses=await Course.find({},
        {
            courseName:true,price:true,thumbnail:true,
            instructor:true,
            ratingAndReviews:true,
            studentsEnrolled:true,
        }).populate("instructor");
        return res.status(200).json({
            success:true,
            message:"Courses fetched successfully",
            data:allCourses,
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        })
    }
}
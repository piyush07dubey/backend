const Section=require("../models/Section");
const Course=require("../models/Course");
exports.createSection=async(req,res)=>{
    try{
        const {sectionName,courseId}=req.body;
        if(!sectionName || !courseId){
            return res.status(400).json({
                success:false,
                message:"All fields are required",
            })
        }
        const section=await Section.create({sectionName,courseId});
        return res.status(200).json({
            success:true,
            message:"Section created successfully",
            section,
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
exports.deleteSection=async(req,res)=>{
    try{
        const {sectionId}=req.params;
        await Section.findByIdAndDelete(sectionId);
        return res.status(200).json({
            success:true,
            message:"Section deleted successfully",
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
exports.updateSection=async(req,res)=>{
    try{
        const {sectionId,sectionName}=req.body;
        if(!sectionId || !sectionName){
            return res.status(400).json({
                success:false,
                message:"All fields are required",
            })
        }
        const section=await Section.findByIdAndUpdate(sectionId,{sectionName},{new:true});
        return res.status(200).json({
            success:true,
            message:"Section updated successfully",
            section,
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
const SubSection=require("../models/SubSection");
const Section=require("../models/Section");
exports.createSubSection=async(req,res)=>{
    try{
        const {title,timeDuration,description,videoFile,sectionId}=req.body;
        const video=req.files.videoFile;
        if(!title || !timeDuration || !description || !video || !sectionId){
            return res.status(400).json({
                success:false,
                message:"All fields are required",
            })
        }
         const uploadDetails=await uploadVideoToCloudinary(video,process.env.FOLDER_NAME);
        const subSection=await SubSection.create({title,timeDuration,description,video,sectionId});
        return res.status(200).json({
            success:true,
            message:"SubSection created successfully",
            subSection,
        })
       
        const updateSection=await Section.findByIdAndUpdate(sectionId,{$push:{subSection:subSection._id}},{new:true});
        return res.status(200).json({
            success:true,
            message:"SubSection created successfully",
            subSection,
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        })
    }
};

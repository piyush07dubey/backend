const Tag=require("../models/tags");
exports.createTag=async(req,res)=>{
    try{
const{name,description}=req.body;
if(!name || !description){
    return res.status(400).json({
        success:false,
        message:"All fields are required",
    })
}
const tagDetails=await Tag.create({name,description});
return res.status(200).json({
    success:true,
    message:"Tag created successfully",
    tagDetails,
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
exports.showAlltags=async(req,res)=>{
    try{
        const allTags=await Tag.find({},{name:true,description:true});
        return res.status(200).json({
            success:true,
            message:"Tags fetched successfully",
            allTags,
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

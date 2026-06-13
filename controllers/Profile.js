const Profile=require("../models/Profile");
const User=require("../models/User");
exports.updateProfile=async(req,res)=>{
    try{
        const {dateOfBirth="",about="",gender,contactNumber}=req.body;
        const id=req.user.id;
        if(!contactNumber || !gender || !id){
            return res.status(400).json({
                success:false,
                message:"All fields are required",
            });
        }
        const userdetails=await User.findById(id);
        const profileId=userdetails.additionalDetails;
        const profileDetails= await Profile.findById(profileId)
        profileDetails.dateOfBirth=dateOfBirth;
        profileDetails.about=about;
        profileDetails.gender=gender;
        profilezdetails.contactNumber=contactNumber;
        await profileDetails.save();
        return res.status(200).json({
            success:true,
            message:"Profile updated successfully",
            profileDetails,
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
exports.deleteAccount=async(req,res)=>{
    try {
        const id=req.user.id;
        const userdetails=await User.findById(id);
        const profileId=userdetails.additionalDetails;
        const profileDetails= await Profile.findById(profileId)
        await Profile.findByIdAndDelete(profileId);
        await User.findByIdAndDelete(id);
        return res.status(200).json({
            success:true,
            message:"Account deleted successfully",
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        })
    }
}

const cloudinary=require('../config/cloudinary');


const uploadImage=async(file)=>{
    try{
        const result=await cloudinary.uploader.upload(file,{folder:'music',filename:Date.now()+'-'+file.originalname});
        return result.secure_url;
       
    }catch(error){
        console.error(error);
        throw new Error('Failed to upload image');
    }
};

module.exports={uploadImage}
import { v2 as cloudinary } from 'cloudinary'
import fs from "fs"
 const upload_image_cloudinary = async (filePath) => {
    cloudinary.config({
        cloud_name: process.env.Cloud_name,
        api_key: process.env.API_KEY,
        api_secret: process.env.API_SECRET_KEY,
    })
    try {

        if (!filePath) {
            return null
        }
        const result = await cloudinary.uploader.upload(filePath,{resource_type:'auto'});
        console.log('cloudinary Result::',result);
        fs.unlinkSync(filePath)
        return result.secure_url
    } catch (error) {
     console.log("cludinary error::",error)
    }

}

export default upload_image_cloudinary
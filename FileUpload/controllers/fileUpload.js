const File = require('../models/File');
const cloudinary = require('cloudinary').v2;

exports.localFileUpload = async (req, res) => {
    try {
         //fetch the file
        const file = req.files.file;
        console.log("file aa gyi",file) ;
        let path = __dirname + "/files/" + Date.now() + `.${file.name.split('.')[1]}`;
        console.log("PATH->", path);

        //move the file to the path
        file.mv(path, async (error) => {
            console.log(error);
        });
        res.json({
            success: true,
            message: " Local File uploaded successfully",
            
        });
    }
    catch (error) {
        console.log("not able to upload file");
    console.log(error);
    }
}

function isFileTypeSupported(type, supportedTypes) {
    return supportedTypes.includes(type); 
}

async function uploadFileToCloudinary(file,folder,quality) {
    const options = {folder};
    console.log("temp file path",file.tempFilePath);
    if (quality) {
        options.quality = quality;
    }

    options.resource_type = "auto";
   return await cloudinary.uploader.upload(file.tempFilePath, options);
        
}

// image upload 
exports.imageUpload = async (req, res) => {
    try{
        const { name, email ,tags } = req.body;
        console.log(name, email, tags);

        const file = req.files.imageFile;
        console.log(file);

        const supportedTypes = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.')[1].toLowerCase();
        console.log("File type:", fileType);

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "Unsupported file type. Please upload a jpg, jpeg, or png file."
            });
        }

        console.log("Uploading to SRK");
        const response = await uploadFileToCloudinary(file, "SRK");
        console.log(response)
        const fileData = await File.create({
            name,
            email,
            tags,
            imageUrl: response.secure_url,
        });

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: "Image uploaded successfully",
        });
    }
    catch (error) {
        console.error(error);
        res.status(400).json({
            success: false,
            message: "Failed to upload image",
            error: error.message
        });
        
    }
}

// video upload

exports.videoUpload = async (req, res) => {
    try {
        const { name, email, tags } = req.body;
        console.log(name, email, tags);

        const file = req.files.videoFile;

        // Check file size - limit to 50MB for example
        // const maxSize = 50 * 1024 * 1024; // 50MB in bytes
        // if (file.size > maxSize) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "Video size too large. Please upload a file less than 50MB"
        //     });
        // }

        const supportedTypes = ["mov", "mp4"];
        const fileType = file.name.split('.')[1].toLowerCase();
        console.log("File type:", fileType);

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "Unsupported file type. Please upload MOV or MP4 files only."
            });
        }

        console.log("Uploading to SRK");
        const response = await uploadFileToCloudinary(file, "SRK");
        console.log(response);

        const fileData = await File.create({
            name,
            email,
            tags,
            videoUrl: response.secure_url, // Changed from imageUrl to videoUrl
        });

        res.json({
            success: true,
            videoUrl: response.secure_url, // Changed from imageUrl to videoUrl
            message: "Video uploaded successfully"
        });
    }
    catch (error) {
        console.error(error);
        res.status(400).json({
            success: false,
            message: "Failed to upload video",
            error: error.message
        });
    }
}

exports.imageSizeReducer = async (req, res) => {
    try {
        const { name, email ,tags } = req.body;
        console.log(name, email, tags);

        const file = req.files.imageFile;
        console.log(file);

        const supportedTypes = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.')[1].toLowerCase();
        console.log("File type:", fileType);

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "Unsupported file type. Please upload a jpg, jpeg, or png file."
            });
        }

        console.log("Uploading to SRK");
        const response = await uploadFileToCloudinary(file, "SRK",30);
        console.log(response)
        const fileData = await File.create({
            name,
            email, 
            tags,
            imageUrl: response.secure_url,
        });

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: "Image uploaded successfully",
        });

    }
    catch (error) {
        console.error(error);
        res.status(400).json({
            success: false,
            message: "Failed to upload image",
            error: error.message
        });

    }
}
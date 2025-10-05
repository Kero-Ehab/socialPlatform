import multer, {diskStorage} from "multer";
import { nanoid } from "nanoid";
import path from "path"; 
import fs from "fs"


export const fileValidation = {
    images:["image/png", "image/jpeg"],
    files:["application/pdf"],
}






export const upload = (filetype, folder) =>{
    const storage = diskStorage({
        //destination: folder,
        destination:(req, file,cb) => {
            const folderPath = path.resolve(".", `${folder}/${req.user._id}`)
            console.log({folderPath});
            fs.mkdirSync(folderPath);
            

            //console.log({user:req.user})
            const folderName = `${folder}/${req.user._id}`
            cb(null, folderName)
        },
        filename: (req, file, cb)=>{
            console.log(file);
            //save file
            cb(null, nanoid() + "__" + file.originalname)
        },
    });

    const fileFilter = function(req, file, cb){
        console.log({file}) // mimetype
        //if(file.mimetype !== "image/png" )
        //if(!["image/png", "image/jpeg"].includes(file.mimetype))
        //if(!fileValidation.images.includes(file.mimetype))
        if(!filetype.includes(file.mimetype))    
            return cb(new Error(`Invalid ${file.mimetype} format! we only accept ${JSON.stringify(filetype)}`), false)
        cb(null, true);
    } 


    const multerUpload = multer({ storage, fileFilter });

    return multerUpload;
}
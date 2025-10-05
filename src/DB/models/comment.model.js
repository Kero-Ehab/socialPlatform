import {Schema ,model, Types } from 'mongoose'
import cloudinary from '../../utils/file uploading/cloudinary.config.js'


const commentSchema = new Schema ({
    post:{type: Types.ObjectId, ref:"Post", required: true},
    user:{type: Types.ObjectId, ref:"User", required: true},
    text: {type:String, required:function(){
        return this.image ? false : true
    }},
    image:{secure_url:String, public_id:String},
    isDeleted: {type: Boolean,  default: false},
    deletedBy: {type: Types.ObjectId,ref: "User",default:null},
    likes:[{type: Types.ObjectId, ref:"User"}],
    parentComment: {type:Types.ObjectId, ref:"Comment"}
},{timestamps: true, toJSON:{virtuals:true}, toObject:{virtuals:true}})



commentSchema.virtual("replies",{
    localField:"_id",
    foreignField:"parentComment",
    ref:"Comment",
})


commentSchema.post(
    "deleteOne",
    {query:false, document:true},
    async function (doc, next) {

        // delete images from cloudinary
        if(doc.image && doc.image.public_id){
            await cloudinary.uploader.destroy(doc.image.public_id);
        }

        // doc === comment document
        const parentComment = doc._id;
        // this.constructor ===== Comment model
        const replies = await this.constructor.find({parentComment})

        if(replies.length){
            for(const reply of replies ){
                await reply.deleteOne();
            }
        }

        return next();
    }
)







const Comment = model ("Comment", commentSchema)

export default Comment
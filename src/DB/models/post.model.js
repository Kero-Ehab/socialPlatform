
import {Schema, Types, model} from "mongoose";




// Schema

const postSchema = new Schema({
    text:{type:String, minlength:2, required: function(){
        return this.images.length ? false :true;
    } },//required TODO
    images:[{secure_url:String, public_id:String}],// required TODO
    user:{type: Types.ObjectId, ref:"User", required:true},
    likes:[{type: Types.ObjectId, ref:"User"}],
    isDeleted:{type: Boolean, default:false},
    deletedBy:{type: Types.ObjectId, ref:"User"},
    cloudFolder:{type: String, unique:true, required: function(){
        return this.images.length ? true : false
    },},
    //comments: [{type: Types.ObjectId, ref:"Comment"}]
},{
    timestamps: true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})

postSchema.virtual("comments",{
    ref:"Comment",//second collection
    foreignField:"post",//forgienKey
    localField:"_id",//primaryKey
    //justOne:true,
    

})

//model
const Post =  model ("Post", postSchema); 


export default Post;




/*

1️⃣ ref

دي اسم الموديل الكبير اللي عايز تجيب منه البيانات.

مثال: في بوست عايز تجيب تعليقاته → ref: "Comment".

2️⃣ localField

دا الحقل اللي موجود جوه الموديل الحالي (Post)

وبيمثل "المفتاح" اللي هتربط بيه.

في حالتنا: الـ Post دايمًا عنده _id، هو دا اللي هنربط عليه.

يبقى: localField: "_id".

3️⃣ foreignField

دا الحقل اللي موجود في الموديل التاني (Comment)، واللي بيشاور على البوست.

التعليق عنده post: ObjectId بيقول أنا تابع لأنهي بوست.

يبقى: foreignField: "post".

*/









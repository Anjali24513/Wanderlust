const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const passportLocalMongoose=require("passport-local-mongoose");
const passport=require("passport");
const wrapAsync=require("../utils/wrapAsync.js");

const userSchema=new Schema({
    email:{
        type:String,
        required:true,
    },    
});

//automatically defines the username, implements salting and hashing

userSchema.plugin(passportLocalMongoose.default);

module.exports = mongoose.model("User", userSchema);

console.log(typeof passportLocalMongoose);
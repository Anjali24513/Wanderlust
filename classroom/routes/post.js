const express=require("express");
const router=express.Router();

//Posts
//Index
router.get("/",(req,res)=>{
    res.send("Get for posts");
})

//Show

router.get("/:id",(req,res)=>{
    res.send("GET for show posts");
})

//Post

router.post("/",(req,res)=>{
    res.send("POST for posts!");
})

//Delete

router.delete("/",(req,res)=>{
    res.send("DELETE for posts");
})

module.exports=router;

const Listing=require("../models/listing");

//index
module.exports.index = async(req,res)=>{
    let {search,category} = req.query;
  let filter = {};
  if(search){
    filter.$or = [
   {location:{$regex:search,$options:"i"}},
   {country:{$regex:search,$options:"i"}}
    ];
  }
  if(category){
    filter.category = category;
  }
  const listings = await Listing.find(filter);
 
  res.render("listings/index",{listings});
  };

//Search
module.exports.searchListings = async (req, res) => {
    const { destination } = req.query;

    const listings = await Listing.find({
        $or: [
            {
                title: {
                    $regex: destination,
                    $options: "i",
                },
            },
            {
                location: {
                    $regex: destination,
                    $options: "i",
                },
            },
            {
                country: {
                    $regex: destination,
                    $options: "i",
                },
            },
        ],
    });

    res.render("listings/search.ejs", {
        listings,
        destination,
    });
};


//Add
module.exports.renderNewForm=(req,res)=>{
    res.render("listings/new.ejs");
};

//Show
module.exports.showListing=async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id)
    .populate({
        path:"reviews",
        populate:{
            path:"author",
        },
    })
    .populate("owner");
    if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs",{listing});
};

//Create
module.exports.createListing=async(req,res,next)=>{
        let url=req.file.path;
        let filename=req.file.filename;
        
        const newListing=new Listing(req.body.listing);
        newListing.owner=req.user._id;
        newListing.image={url,filename};
        await newListing.save();
        req.flash("success","New Listing Created!");
        res.redirect("/listings");
};


//Edit
module.exports.renderEditForm=async (req,res)=>{
    let {id}=req.params;
    const listing =await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        return res.redirect("/listings");
    }

    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/w_250");
    res.render("listings/edit.ejs",{listing,originalImageUrl}); 
};


//Update
module.exports.updateListing=async(req,res)=>{
        let {id}=req.params;
        let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});

        if(typeof req.file!=="undefined"){
            let url=req.file.path;
            let filename=req.file.filename;
            listing.image={url,filename};
            await listing.save();
        }
        req.flash("success","Listing Updated!");
        res.redirect(`/listings/${id}`);
    };

//Delete
module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","Listing Deleted!");
    res.redirect("/listings");
};    



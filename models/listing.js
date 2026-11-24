const mongoose=require("mongoose");
const Review=require("./review.js");
const User=require("./user.js");

let Schema=mongoose.Schema;

const listingSchema=new Schema(
    {
        title:{
            type:String,
            required:true
        },
        description:{
            type:String,
            // required:true
        },
        image: {
            url:String,
            filename:String
        },
        price:{
            type:Number,
            // required:true
        },
        location:{
            type:String
        },
        country:{
            type:String
        },
        reviews:[
            {
                type:Schema.Types.ObjectId,
                ref:"Review"
            }
        ],
        owner:{
            type:Schema.Types.ObjectId,
            ref:"User"
        },
        geometry:{
            type: {
                type: String,
                enum: ['Point'],
                required: true
                },
                coordinates: {
                type: [Number], // [longitude, latitude]
                required: true
                }
        },
            category: {
            type: String,
            enum: [
                "Trending",
                "Rooms",
                "Iconic cities",
                "Mountains",
                "Castles",
                "Amazing pools",
                "Camping",
                "Farms",
                "Arctic",
                "Domes",
                "Boats"
            ]
        }
    }
);

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id: {$in: listing.reviews}});
    }
})

const Listing=mongoose.model("Listing",listingSchema);

module.exports =Listing;
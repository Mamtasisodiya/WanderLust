const mongoose=require("mongoose");
const Listing=require("../models/listing.js");
const initData=require("./data.js");
const { init } = require("../models/review.js");

let MONGO_URL='mongodb://127.0.0.1:27017/wanderLust';
main().then(()=>{
    console.log("connection is success");
}).catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect(MONGO_URL);
}

let initDB=async ()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj,owner:"6acb5e674d4f6e4f0250b77c"}));
    await Listing.insertMany(initData.data);
    console.log("data was saved");
}

initDB();
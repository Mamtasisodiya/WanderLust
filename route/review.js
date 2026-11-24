const express = require("express");
const router = express.Router({mergeParams:true});

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review=require("../models/review.js");
const {validateReview, loggedIn,isReviewAuthor}=require("../middleware.js");
const reviewController=require("../controllers/reviews.js");


router.post("/",loggedIn, validateReview, wrapAsync(reviewController.createReview));


// review delete route
router.delete("/:reviewId",loggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview))

module.exports=router;

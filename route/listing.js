if(process.env.NODE_ENV != "producting"){
    require("dotenv").config();
}
const express = require("express");
const router = express.Router();

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {loggedIn,isOwner,validateListing}=require("../middleware.js");
const listingController=require("../controllers/listing.js");
const multer  = require('multer')
const {storage}=require("../cloudConfig.js");
const upload = multer({ storage });

router.route("/")
.get(wrapAsync(listingController.index))
.post(loggedIn,upload.single('listing[image]'),validateListing,wrapAsync(listingController.createListings));

router.get("/new",loggedIn,listingController.renderNewForm);
router.get("/search",listingController.filterDestination);

router.route("/:id")
.put(loggedIn,isOwner,upload.single('listing[image]'),validateListing,wrapAsync(listingController.updateListing))
.get(wrapAsync(listingController.showListing))
.delete(loggedIn,isOwner,wrapAsync(listingController.destroyListing));


router.get("/:id/edit",isOwner,wrapAsync(listingController.renderEditForm));

module.exports = router;
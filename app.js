
const express = require("express");
const app = express();

const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const ExpressError = require("./utils/ExpressError.js");
const session=require("express-session");
const MongoStore = require("connect-mongo").default;
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");

const listings = require("./route/listing.js");
const reviews = require("./route/review.js");
const user=require("./route/user.js");

const flash=require("connect-flash");


// app.get("/demouser",async(req,res)=>{
//     let fakeUser=new User({
//         email:"mamta@gmail.com",
//         username:"mamta"
//     });

//     let newUser=await User.register(fakeUser,"password");
//     res.send(newUser);
// })


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));



app.engine("ejs", ejsMate);

app.use(express.static(path.join(__dirname, "/public")));

// let MONGO_URL = "mongodb://127.0.0.1:27017/wanderLust";

let dbUrl=process.env.ATLASDB_URL;

main()
    .then(() => {
        console.log("connection is success");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(dbUrl);
}



const store=MongoStore.create({
    mongoUrl:dbUrl,
    crypto:{
        secret: process.env.SECRET,
    },
    touchAfter:24*3600
})

store.on("error",(err)=>{
    console.log("error in mongo session store",err);
})

const sessionOption={
    store,
    secret: process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true
    }
}
app.use(session(sessionOption));



app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(flash());

app.use((req,res,next)=>{
    console.log("isAuthenticated:", req.isAuthenticated());
    console.log("USER:", req.user);

    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser = req.user;
    next();
});



app.get("/", (req, res) => {
    res.send("HOME ROUTE WORKING");
});

app.use("/listings", listings);

app.use("/listings/:id/reviews", reviews);

app.use("/",user);

app.all("{*splat}", (req, res, next) => {
    next(new ExpressError(404, "page not found"));
});

app.use((err, req, res, next) => {
    let { statusCode = 500, message = "something went wrong" } = err;

    res.status(statusCode).render("error.ejs", { message });
});

app.listen(8080, () => {
    console.log("app is listen");
});
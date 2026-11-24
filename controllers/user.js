const User=require("../models/user.js");
module.exports.renderSignup=(req,res)=>{
    res.render("users/signup.ejs");
};

module.exports.signup=async(req,res)=>{
    try{
        let {username,email,password}=req.body;
        let newUser=new User({username,email});
        let registerUser=await User.register(newUser,password);
        req.login(registerUser,(err)=>{
            if(err){
                return next(err);
                 }
                req.flash("success","welcome To wanderlust");
                req.session.save((err) => {
        if (err) return next(err);
        res.redirect("/listings");
    });
           
        })
        
    }catch(e) {
    console.log("SIGNUP ERROR:", e.message);

    req.flash("error", e.message);

    req.session.save((err) => {
        if (err) return next(err);
        res.redirect("/signup");
    });
}
   
};

module.exports.renderLogin=(req,res)=>{
    res.render("users/login.ejs");
};

module.exports.login=async(req,res)=>{
            req.flash("success", "Welcome back to WanderLust!");

req.session.save((err) => {
    if (err) return next(err);
    res.redirect(res.locals.redirectUrl || "/listings");
});
};

module.exports.logout=(req,res,next)=>{
        req.logout((err)=>{
            if(err){
                return next(err);
            }
            req.flash("success","logged You out");
            req.session.save((err) => {
        if (err) return next(err);
        res.redirect("/listings");
    });
        })
    };
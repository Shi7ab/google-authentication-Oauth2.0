require("dotenv").config()
const express = require("express")
const  GoogleStrategy = require('passport-google-oauth20').Strategy;
const passport = require("passport")


passport.use(new GoogleStrategy({
    clientID:process.env.GOOGLE_CLIENT_ID,
    clientSecret:process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "http://localhost:5000/auth/google/calback"
},
  function(accessToken, refreshToken, profile, cb) {
    User.findOrCreate({ googleId: profile.id }, function (err, user) {
      return cb(err, user);
    });
  }
))



const app = express()

app.get("/",(req,res)=>{
    res.send('<a href="/auth/google">google authenticate</a>')
})

app.get("/auth/google",
    passport.authenticate("google",{scope: ["profile","email"] })
)

app.get("/auth/google/calback",
   passport.authenticate("google",{scope: ["profile","email"] }),
   (req,res)=>{
    res.redirect("/")
   }   
)



const PORT = 5000
app.listen(PORT,()=>{
    console.log("app working on: http://localhost:"+PORT)
})
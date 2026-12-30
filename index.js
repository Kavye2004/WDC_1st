const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const app = express();
const {OAuth2Client} = require('google-auth-library');
const client = new OAuth2Client();
const User = require("./models/user.js");

const client_id = process.env.GOOGLE_CLIENT_ID;
if (!client_id) {
    throw new Error("Google Client ID missing");
}

main()
    .then((res) => {
        console.log("connection successful");
    })
    .catch((e) => { console.log(e); });
async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/WDC");
}

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("working");

});
app.get("/login",(req,res)=>{
    res.render("index.ejs");
})
app.post("/google",async (req,res)=>{
    // console.log(req.body);
    let { Token } = req.body;
    // console.log(Token);
    // console.log(client_id);
    // res.json({// sending back the data to frontend
    //     received: true,
    //     message: "Google credentials received.",
    //     // redirect, status bhej sakte hain .... 
    //     redirect:'/google',
    //     status: "success"
    // });
    const ticket = await client.verifyIdToken({
        idToken: Token,
        audience: client_id,  // Specify the WEB_CLIENT_ID of the app that accesses the backend
    // Or, if multiple clients access the backend:
    //[WEB_CLIENT_ID_1, WEB_CLIENT_ID_2, WEB_CLIENT_ID_3]
    });
    const payload = ticket.getPayload();
    // This ID is unique to each Google Account, making it suitable for use as a primary key
    // during account lookup. Email is not a good choice because it can be changed by the user.
    // const userid = payload['sub'];
    // If the request specified a Google Workspace domain:
    // const domain = payload['hd'];
    // console.log(ticket, payload, userid);
    const user = User({
        name: payload.name,
        email: payload.email,
        picture: payload.picture,
    });
    await user.save();
    return res.status(200).json({
        success: true,
        message: 'Login successful',
        redirect: `/google?name=${encodeURIComponent(payload.name)}&email=${encodeURIComponent(payload.email)}&pic=${encodeURIComponent(payload.picture)}`
    });
    
    // res.redirect("/");
    // res.render("google.ejs")
    /* 
    You cannot send two responses for one HTTP request => res.render mein hi sab bhejdo 
    */
});
app.get("/google",(req,res)=>{
    res.render("google.ejs",{ name: req.query.name, email: req.query.email, picture: req.query.pic});
});
app.listen(8080, () => {
    console.log("Server is listening on port 8080");
});
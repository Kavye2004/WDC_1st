const express = require("express")
const path = require("path")
const mongoose = require("mongoose")
const app = express()

main()
    .then((res) => {
        console.log("connection successful");
    })
    .catch((e) => { console.log(e); });
async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/Whatsapp")
}

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    console.log(" working");
    res.render("index.ejs");
});

app.listen(8080, () => {
    console.log("Server is listening on port 8080");
});
const express = require("express");
const app = express();

app.set("view engine", "ejs");

const data = [
    { name: "demo", s1: 23, s2: 90, s3: 78 },
    { name: "demo", s1: 23, s2: 90, s3: 78 },
    { name: "demo", s1: 23, s2: 90, s3: 78 },
    { name: "demo", s1: 23, s2: 90, s3: 78 }
];

app.get("/", (req, res) => {
    res.render("result", { data: data });
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});
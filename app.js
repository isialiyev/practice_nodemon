const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Server is running ...");
});

app.get("/users", (req, res) => {
    res.json([{ id: 1, name: "John" }]);
});

app.listen(3000, () => {
    console.log("Server running on the http://localhost:3000");
});
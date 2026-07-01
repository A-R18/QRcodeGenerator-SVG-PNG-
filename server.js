const express = require("express");
const app = express();
const path = require("path");
const port = process.env.port || 8000;
app.use(express.static(path.join(__dirname, ("app"))));

const qrRoutes = require("./app/route/qr-Route.js"); // adjust path

app.use("/", qrRoutes); // mount router
app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});


app.get("/generate-qr", (req, res) => {
    res.sendFile(path.join(__dirname, "app", "/markUpz/qr.html"));
});


const express = require("express");
const router = express.Router();
const QRCode = require("qrcode");

router.get("/create-qr", async (req, res) => {
    const text = req.query.text;
    console.log(text);
    try {
        console.log("hits");
        const options = {
            type: "png",
            width: 300,   // bigger = sharper
            margin: 1,   // quiet zone
            errorCorrectionLevel: "H", // L | M | Q | H (H = best)
            color: {
                dark: "#111111",
                light: "#ffffff"
            }
        };


        const qrBuffer = await QRCode.toBuffer(text, options); // generate PNG buffer
        // generate PNG buffer
        res.type("image/png")
        res.send(qrBuffer);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error generating QR");
    }
});

router.get("/create-svg-qr", async (req, res) => {
    const text = req.query.text;
    const svgOptions = {
        type: "svg",
        margin: 1,   // quiet zone
        errorCorrectionLevel: "H", // L | M | Q | H (H = best)
        color: {
            dark: "#111111",
            light: "#ffffff"
        }
    }
    const qrInSVG = await QRCode.toString(text, svgOptions);
    res.type("image/svg+xml")
    res.send(qrInSVG);
});


module.exports = router;
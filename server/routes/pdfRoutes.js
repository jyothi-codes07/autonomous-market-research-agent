const express = require("express");
const path = require("path");
const generatePDF = require("../pdf/generatePDF");

const router = express.Router();

router.get("/download", (req, res) => {

    // Generate latest PDF
    generatePDF();

    // Wait briefly for file creation
    setTimeout(() => {

        const pdfPath = path.join(__dirname, "../output/report.pdf");

        res.download(pdfPath);

    }, 1000);

});

module.exports = router;
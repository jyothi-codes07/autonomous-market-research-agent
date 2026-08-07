const express = require("express");
const cors = require("cors");

const pdfRoutes = require("./routes/pdfRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// PDF Route
app.use("/api/pdf", pdfRoutes);

// Health Check
app.get("/", (req, res) => {
    res.send("Server is Running...");
}); cors

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
import express from "express";

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.get("/api/v1/health", (req, res) => {
    res.send({status: "ok", service: "turntable-api"});
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});
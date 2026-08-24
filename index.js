const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.raw({ type: "*/*" }));
app.use(cors({
    origin: "*",
}));

app.all("/{*route}", (req, res) => {
    console.log("Request:", req.method, req.url);
    console.log("Query:", req.query);
    console.log("Headers:", req.headers);
    console.log("Body:", req.body?.toString());
    res.status(200).send("ok");
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
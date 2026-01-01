const express = require("express");
const userRoute = require("./routes/usres.route");
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(userRoute);

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.use((req, res, next) => {
    res.status(404).json({
        message: "Not Found"
    });
});

app.listen(port, () => {
    console.log(`Example app listening on http://localhost:${port}`);
});
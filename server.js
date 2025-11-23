import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// VERIFY API
app.post("/verify", (req, res) => {
    try {
        const { purchase_code } = req.body;

        if (!purchase_code) {
            return res.status(400).json({
                status: "error",
                message: "purchase_code missing"
            });
        }

        const correctPass = "13072001";

        if (purchase_code !== correctPass) {
            return res.json({
                status: "error",
                message: "Invalid purchase code"
            });
        }

        return res.json({
            status: "success",
            message: "License valid",
            sql: ""
        });

    } catch (e) {
        console.error(e);
        return res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
});

// default route
app.get("/", (req, res) => {
    res.send("Server OK");
});

// RUN
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server started on port", PORT));

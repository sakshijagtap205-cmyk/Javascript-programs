const express = require("express");
require("./db");

const User = require("./user");
const app = express();

app.use(express.json());

// Insert Data
app.post("/add", async (req, res) => {
    const user = await User.create(req.body);
    res.send(user);
});

// Display Data
app.get("/users", async (req, res) => {
    const users = await User.find();
    res.send(users);
});

// Update Data
app.put("/update/:id", async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.send(user);
});

// Delete Data
app.delete("/delete/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.send("User Deleted Successfully");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
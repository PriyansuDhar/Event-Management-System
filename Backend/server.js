require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const auth = require("./middleware/auth")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://priyansudhar34730_db_user:XUhKxD5E6YOF0hpu@cluster0.z4wlop0.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err))

app.use("/api/auth", require("./routes/auth"))
app.use("/api/membership", require("./routes/membership"))


app.get("/", (req, res) => {
  res.send("API Running")
})

app.get("/api/protected", auth, (req, res) => {
  res.json({
    msg: "You are authorized",
    user: req.user
  })
})

app.listen(5000, () => console.log("Server running on port 5000"))

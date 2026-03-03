const express = require("express")

const app = express()
const port = 5000

app.get("/", (req, res) => {
    res.send("This is Ai mail gen prj")
})

app.listen(port, () => {
    console.log("Server was runnnig on ", port);    
})


